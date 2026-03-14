import { Router, type IRouter, type Request, type Response, type NextFunction } from "express";
import { rateLimit } from "express-rate-limit";
import { z } from "zod/v4";
import multer from "multer";
import sharp from "sharp";
import { randomUUID } from "crypto";
import { db } from "@workspace/db";
import { galleryPhotosTable } from "@workspace/db/schema";
import { eq, asc, desc } from "drizzle-orm";
import { objectStorageClient } from "../lib/objectStorage.js";
import { requireAdminToken } from "../middlewares/adminAuth.js";

const router: IRouter = Router();

const MAGIC_BYTES: { prefix: number[]; suffix?: number[]; offsetSuffix?: number }[] = [
  { prefix: [0xff, 0xd8, 0xff] },
  { prefix: [0x89, 0x50, 0x4e, 0x47] },
  { prefix: [0x47, 0x49, 0x46, 0x38] },
  { prefix: [0x52, 0x49, 0x46, 0x46], suffix: [0x57, 0x45, 0x42, 0x50], offsetSuffix: 8 },
];

function hasValidMagicBytes(buffer: Buffer): boolean {
  return MAGIC_BYTES.some((sig) => {
    const prefixMatch = sig.prefix.every((b, i) => buffer[i] === b);
    if (!prefixMatch) return false;
    if (sig.suffix && sig.offsetSuffix !== undefined) {
      return sig.suffix.every((b, i) => buffer[sig.offsetSuffix! + i] === b);
    }
    return true;
  });
}

const galleryFieldSchema = z.object({
  title: z.string().trim().min(1).max(150),
  location: z.string().trim().min(1).max(100),
  category: z.string().trim().max(50).optional(),
  damageDescription: z.string().trim().max(500).optional(),
  repairDescription: z.string().trim().max(500).optional(),
  completionTime: z.string().trim().max(500).optional(),
});

const adminMutationLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  validate: false,
  keyGenerator: (req) =>
    (req.headers["x-forwarded-for"] as string | undefined)?.split(",")[0]?.trim() ??
    req.ip ??
    "unknown",
  message: {
    error: "RATE_LIMIT_EXCEEDED",
    message: "Too many admin requests. Please wait 15 minutes.",
  },
});

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 15 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  },
});

function getBucketAndDir() {
  const bucketId = process.env.DEFAULT_OBJECT_STORAGE_BUCKET_ID;
  const privateDir = process.env.PRIVATE_OBJECT_DIR;
  if (!bucketId || !privateDir) {
    throw new Error("Object storage not configured");
  }
  const parts = privateDir.replace(/^\//, "").split("/");
  const bucketName = parts[0]!;
  const dirPrefix = parts.slice(1).join("/");
  return { bucketName, dirPrefix };
}

async function processAndUpload(buffer: Buffer, label: string): Promise<string> {
  const webpBuffer = await sharp(buffer)
    .resize({ width: 1400, withoutEnlargement: true })
    .webp({ quality: 85 })
    .toBuffer();

  const { bucketName, dirPrefix } = getBucketAndDir();
  const objectName = dirPrefix
    ? `${dirPrefix}/gallery/${label}-${randomUUID()}.webp`
    : `gallery/${label}-${randomUUID()}.webp`;
  const bucket = objectStorageClient.bucket(bucketName);
  const file = bucket.file(objectName);

  await file.save(webpBuffer, {
    contentType: "image/webp",
    resumable: false,
  });

  return `/${bucketName}/${objectName}`;
}

function buildServingUrl(objectPath: string): string {
  const privateDir = process.env.PRIVATE_OBJECT_DIR || "";
  const normalizedDir = privateDir.endsWith("/") ? privateDir : privateDir + "/";
  const normalizedPath = objectPath.startsWith("/") ? objectPath : "/" + objectPath;
  const relativePath = normalizedPath.startsWith(normalizedDir)
    ? normalizedPath.slice(normalizedDir.length)
    : normalizedPath.replace(/^\/[^/]+\//, "");
  return `/api/storage/objects/${relativePath}`;
}

function handleMulterError(err: unknown, _req: Request, res: Response, next: NextFunction) {
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      res.status(413).json({ error: "FILE_TOO_LARGE", message: "File size exceeds 15MB limit." });
      return;
    }
    res.status(400).json({ error: "UPLOAD_ERROR", message: err.message });
    return;
  }
  if (err instanceof Error && err.message === "Only image files are allowed") {
    res.status(400).json({ error: "INVALID_FILE_TYPE", message: err.message });
    return;
  }
  next(err);
}

router.post(
  "/gallery",
  adminMutationLimiter,
  requireAdminToken,
  upload.fields([
    { name: "beforeImage", maxCount: 1 },
    { name: "afterImage", maxCount: 1 },
  ]),
  handleMulterError,
  async (req: Request, res: Response) => {
    try {
      const files = req.files as { [fieldname: string]: Express.Multer.File[] } | undefined;
      const beforeFile = files?.["beforeImage"]?.[0];
      const afterFile = files?.["afterImage"]?.[0];

      if (!beforeFile || !afterFile) {
        res.status(400).json({ error: "VALIDATION_ERROR", message: "Both beforeImage and afterImage are required." });
        return;
      }

      if (!hasValidMagicBytes(beforeFile.buffer) || !hasValidMagicBytes(afterFile.buffer)) {
        res.status(400).json({ error: "INVALID_FILE_TYPE", message: "Uploaded file is not a valid image (JPEG, PNG, WebP, or GIF required)." });
        return;
      }

      const parsed = galleryFieldSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          error: "VALIDATION_ERROR",
          message: "Invalid field data.",
          details: parsed.error.issues.map((i) => ({
            field: i.path.join("."),
            message: i.message,
          })),
        });
        return;
      }

      const { title, location, category: rawCategory, damageDescription, repairDescription, completionTime } = parsed.data;

      const VALID_CATEGORIES = ["hole", "crack", "ceiling", "water-damage"];
      const category = rawCategory && VALID_CATEGORIES.includes(rawCategory) ? rawCategory : null;

      const [beforePath, afterPath] = await Promise.all([
        processAndUpload(beforeFile.buffer, "before"),
        processAndUpload(afterFile.buffer, "after"),
      ]);

      const [inserted] = await db
        .insert(galleryPhotosTable)
        .values({
          title,
          location,
          beforeObjectPath: beforePath,
          afterObjectPath: afterPath,
          category,
          damageDescription: damageDescription || null,
          repairDescription: repairDescription || null,
          completionTime: completionTime || null,
        })
        .returning();

      console.log(`[Gallery] New photo pair #${inserted!.id}: "${title}"`);

      res.status(201).json({
        success: true,
        item: {
          ...inserted,
          beforeUrl: buildServingUrl(beforePath),
          afterUrl: buildServingUrl(afterPath),
        },
      });
    } catch (err) {
      console.error("[Gallery] Upload failed:", err);
      res.status(500).json({ error: "INTERNAL_ERROR", message: "Failed to upload images." });
    }
  }
);

router.get("/gallery", async (req: Request, res: Response) => {
  try {
    const heroOnly = req.query.hero === "true";

    let query = db
      .select()
      .from(galleryPhotosTable)
      .orderBy(asc(galleryPhotosTable.sortOrder), desc(galleryPhotosTable.createdAt));

    const rows = heroOnly
      ? await db
          .select()
          .from(galleryPhotosTable)
          .where(eq(galleryPhotosTable.isHero, true))
          .orderBy(desc(galleryPhotosTable.createdAt))
          .limit(1)
      : await query;

    const items = rows.map((row) => ({
      ...row,
      beforeUrl: buildServingUrl(row.beforeObjectPath),
      afterUrl: buildServingUrl(row.afterObjectPath),
    }));

    res.json({ items });
  } catch (err) {
    console.error("[Gallery] List failed:", err);
    res.status(500).json({ error: "INTERNAL_ERROR", message: "Failed to list gallery items." });
  }
});

router.post("/gallery/:id/hero", adminMutationLimiter, requireAdminToken, async (req: Request, res: Response) => {
  try {
    const id = parseInt(String(req.params.id), 10);
    if (isNaN(id)) {
      res.status(400).json({ error: "VALIDATION_ERROR", message: "Invalid ID." });
      return;
    }

    const result = await db.transaction(async (tx) => {
      const [exists] = await tx
        .select({ id: galleryPhotosTable.id })
        .from(galleryPhotosTable)
        .where(eq(galleryPhotosTable.id, id))
        .limit(1);
      if (!exists) return null;
      await tx.update(galleryPhotosTable).set({ isHero: false });
      const [updated] = await tx
        .update(galleryPhotosTable)
        .set({ isHero: true })
        .where(eq(galleryPhotosTable.id, id))
        .returning();
      return updated;
    });

    if (!result) {
      res.status(404).json({ error: "NOT_FOUND", message: "Gallery item not found." });
      return;
    }

    const updated = result;

    console.log(`[Gallery] Set hero: #${id} "${updated.title}"`);
    res.json({ success: true, item: updated });
  } catch (err) {
    console.error("[Gallery] Set hero failed:", err);
    res.status(500).json({ error: "INTERNAL_ERROR", message: "Failed to set hero." });
  }
});

router.delete("/gallery/:id", adminMutationLimiter, requireAdminToken, async (req: Request, res: Response) => {
  try {
    const id = parseInt(String(req.params.id), 10);
    if (isNaN(id)) {
      res.status(400).json({ error: "VALIDATION_ERROR", message: "Invalid ID." });
      return;
    }

    const [deleted] = await db
      .delete(galleryPhotosTable)
      .where(eq(galleryPhotosTable.id, id))
      .returning();

    if (!deleted) {
      res.status(404).json({ error: "NOT_FOUND", message: "Gallery item not found." });
      return;
    }

    try {
      const { bucketName: bBucket, dirPrefix: _ } = getBucketAndDir();
      for (const path of [deleted.beforeObjectPath, deleted.afterObjectPath]) {
        const parts = path.replace(/^\//, "").split("/");
        const bucketName = parts[0]!;
        const objectName = parts.slice(1).join("/");
        await objectStorageClient.bucket(bucketName).file(objectName).delete().catch(() => {});
      }
    } catch {
    }

    console.log(`[Gallery] Deleted #${id} "${deleted.title}"`);
    res.json({ success: true });
  } catch (err) {
    console.error("[Gallery] Delete failed:", err);
    res.status(500).json({ error: "INTERNAL_ERROR", message: "Failed to delete gallery item." });
  }
});

export default router;
