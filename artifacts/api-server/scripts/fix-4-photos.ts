import fs from "fs";
import path from "path";
import { randomUUID } from "crypto";
import sharp from "sharp";
import { Storage } from "@google-cloud/storage";
import { db, pool } from "@workspace/db";
import { galleryPhotosTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";

const REPLIT_SIDECAR_ENDPOINT = "http://127.0.0.1:1106";

const objectStorageClient = new Storage({
  credentials: {
    audience: "replit",
    subject_token_type: "access_token",
    token_url: `${REPLIT_SIDECAR_ENDPOINT}/token`,
    type: "external_account",
    credential_source: {
      url: `${REPLIT_SIDECAR_ENDPOINT}/credential`,
      format: { type: "json", subject_token_field_name: "access_token" },
    },
    universe_domain: "googleapis.com",
  },
  projectId: "",
});

const fixes: Array<{ title: string; file: string; rotation: 90 | 180 }> = [
  { title: "Commercial Drywall Patch Repair", file: "IMG_1674_1773480221814.jpeg", rotation: 180 },
  { title: "Basement Taping & Mudding", file: "IMG_1656_1773480221813.jpeg", rotation: 180 },
  { title: "Hallway Drywall Installation", file: "IMG_1619_1773480221813.jpeg", rotation: 90 },
  { title: "Open Room Drywall Finish", file: "IMG_1616_1773480221813.jpeg", rotation: 90 },
];

function getBucketAndDir() {
  const privateDir = process.env.PRIVATE_OBJECT_DIR;
  if (!privateDir) throw new Error("PRIVATE_OBJECT_DIR not set");
  const parts = privateDir.replace(/^\//, "").split("/");
  return { bucketName: parts[0]!, dirPrefix: parts.slice(1).join("/") };
}

async function main() {
  console.log("Fixing 4 gallery photos with explicit rotation and new storage paths...\n");

  let success = 0;

  for (const fix of fixes) {
    const filePath = path.resolve("/home/runner/workspace/attached_assets", fix.file);
    if (!fs.existsSync(filePath)) {
      console.error(`SKIP: ${fix.file} not found`);
      continue;
    }

    const buffer = fs.readFileSync(filePath);

    const webpBuffer = await sharp(buffer)
      .rotate(fix.rotation)
      .resize({ width: 1400, withoutEnlargement: true })
      .webp({ quality: 85 })
      .toBuffer();

    const { bucketName, dirPrefix } = getBucketAndDir();
    const objectName = dirPrefix
      ? `${dirPrefix}/gallery/after-${randomUUID()}.webp`
      : `gallery/after-${randomUUID()}.webp`;

    const bucket = objectStorageClient.bucket(bucketName);
    const file = bucket.file(objectName);
    await file.save(webpBuffer, { contentType: "image/webp", resumable: false });

    const newPath = `/${bucketName}/${objectName}`;

    const result = await db
      .update(galleryPhotosTable)
      .set({ beforeObjectPath: newPath, afterObjectPath: newPath })
      .where(eq(galleryPhotosTable.title, fix.title));

    console.log(`Fixed: ${fix.title}`);
    console.log(`  Rotation: ${fix.rotation}°`);
    console.log(`  New path: ${newPath}\n`);
    success++;
  }

  console.log(`Done! ${success}/4 fixed.`);
  await pool.end();
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
