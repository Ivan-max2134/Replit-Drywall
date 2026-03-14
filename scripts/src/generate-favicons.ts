import sharp from "sharp";
import path from "path";
import fs from "fs";

const PUBLIC_DIR = path.resolve(import.meta.dirname, "../../artifacts/immaculate-drywall/public");
const SVG_PATH = path.join(PUBLIC_DIR, "favicon.svg");

const sizes: [string, number][] = [
  ["favicon-32x32.png", 32],
  ["apple-touch-icon.png", 180],
  ["icon-192.png", 192],
  ["icon-512.png", 512],
];

function buildIco(pngBuffers: { size: number; data: Buffer }[]): Buffer {
  const count = pngBuffers.length;
  const headerSize = 6;
  const dirEntrySize = 16;
  const dirSize = dirEntrySize * count;
  let dataOffset = headerSize + dirSize;

  const header = Buffer.alloc(headerSize);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(count, 4);

  const dirEntries: Buffer[] = [];
  const offsets: number[] = [];

  for (const { size, data } of pngBuffers) {
    const entry = Buffer.alloc(dirEntrySize);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(dataOffset, 12);
    dirEntries.push(entry);
    offsets.push(dataOffset);
    dataOffset += data.length;
  }

  return Buffer.concat([header, ...dirEntries, ...pngBuffers.map((p) => p.data)]);
}

async function main() {
  const svgBuffer = fs.readFileSync(SVG_PATH);

  for (const [filename, size] of sizes) {
    const outPath = path.join(PUBLIC_DIR, filename);
    await sharp(svgBuffer).resize(size, size).png().toFile(outPath);
    console.log(`Generated ${filename} (${size}x${size})`);
  }

  const ico16 = await sharp(svgBuffer).resize(16, 16).png().toBuffer();
  const ico32 = await sharp(svgBuffer).resize(32, 32).png().toBuffer();
  const icoBuffer = buildIco([
    { size: 16, data: ico16 },
    { size: 32, data: ico32 },
  ]);
  const icoPath = path.join(PUBLIC_DIR, "favicon.ico");
  fs.writeFileSync(icoPath, icoBuffer);
  console.log("Generated favicon.ico (16x16 + 32x32 ICO)");

  console.log("Done — all favicon assets generated.");
}

main().catch((err) => {
  console.error("Favicon generation failed:", err);
  process.exit(1);
});
