import { Router, type IRouter, type Request, type Response, type NextFunction } from "express";
import multer from "multer";
import sharp from "sharp";
import { randomUUID } from "crypto";
import { db } from "@workspace/db";
import { galleryPhotosTable } from "@workspace/db/schema";
import { eq, asc, desc } from "drizzle-orm";
import { objectStorageClient } from "../lib/objectStorage.js";
import { requireApiKey } from "../middlewares/apiKey.js";

const router: IRouter = Router();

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
  requireApiKey,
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

      const title = (req.body?.title as string)?.trim();
      const location = (req.body?.location as string)?.trim();

      if (!title || !location) {
        res.status(400).json({ error: "VALIDATION_ERROR", message: "Title and location are required." });
        return;
      }

      const VALID_CATEGORIES = ["hole", "crack", "ceiling", "water-damage"];
      const rawCategory = (req.body?.category as string)?.trim() || null;
      const category = rawCategory && VALID_CATEGORIES.includes(rawCategory) ? rawCategory : null;
      const damageDescription = (req.body?.damageDescription as string)?.trim() || null;
      const repairDescription = (req.body?.repairDescription as string)?.trim() || null;
      const completionTime = (req.body?.completionTime as string)?.trim() || null;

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
          damageDescription,
          repairDescription,
          completionTime,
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

router.post("/gallery/:id/hero", requireApiKey, async (req: Request, res: Response) => {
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

router.delete("/gallery/:id", requireApiKey, async (req: Request, res: Response) => {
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
