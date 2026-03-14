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

async function main() {
  const svgBuffer = fs.readFileSync(SVG_PATH);

  for (const [filename, size] of sizes) {
    const outPath = path.join(PUBLIC_DIR, filename);
    await sharp(svgBuffer).resize(size, size).png().toFile(outPath);
    console.log(`Generated ${filename} (${size}x${size})`);
  }

  const ico16 = await sharp(svgBuffer).resize(16, 16).png().toBuffer();
  const ico32 = await sharp(svgBuffer).resize(32, 32).png().toBuffer();
  const icoPath = path.join(PUBLIC_DIR, "favicon.ico");
  fs.writeFileSync(icoPath, ico32);
  console.log("Generated favicon.ico (32x32 PNG fallback)");

  console.log("Done — all favicon assets generated.");
}

main().catch((err) => {
  console.error("Favicon generation failed:", err);
  process.exit(1);
});
