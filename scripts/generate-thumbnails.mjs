#!/usr/bin/env node
/**
 * Write card crops at public/sites/<slug>/thumb.webp from each desktop capture.
 * Cards are 3:4; we cover-crop from the top at 480×640 WebP.
 *
 * Usage: node scripts/generate-thumbnails.mjs [--force]
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SITES = path.join(ROOT, "public", "sites");
const FORCE = process.argv.includes("--force");
const WIDTH = 480;
const HEIGHT = 640;

async function sourceFor(dir) {
  for (const name of ["desktop.webp", "desktop.png", "desktop.jpg", "desktop.jpeg"]) {
    const candidate = path.join(dir, name);
    if (fs.existsSync(candidate)) return candidate;
  }
  return null;
}

async function main() {
  if (!fs.existsSync(SITES)) {
    console.error("No public/sites directory");
    process.exit(1);
  }

  const slugs = fs
    .readdirSync(SITES, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);

  let wrote = 0;
  let skipped = 0;
  let missing = 0;

  for (const slug of slugs) {
    const dir = path.join(SITES, slug);
    const out = path.join(dir, "thumb.webp");
    if (!FORCE && fs.existsSync(out)) {
      skipped += 1;
      continue;
    }
    const src = await sourceFor(dir);
    if (!src) {
      missing += 1;
      continue;
    }
    await sharp(src)
      .rotate()
      .resize(WIDTH, HEIGHT, { fit: "cover", position: "top" })
      .webp({ quality: 72, effort: 4 })
      .toFile(out);
    wrote += 1;
    if (wrote % 40 === 0) console.log(`… ${wrote} thumbs`);
  }

  console.log(JSON.stringify({ wrote, skipped, missing, total: slugs.length }));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
