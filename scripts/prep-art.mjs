/**
 * Painting sources are 1–3 MB PNGs, which is why a gallery of 36 crawls.
 * Re-encode everything in public/art to WebP and drop the PNGs.
 *
 * Run after adding paintings:  node scripts/prep-art.mjs
 */
import sharp from 'sharp';
import { readdirSync, statSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = 'public/art';
const MAX_EDGE = 1800;

let before = 0;
let after = 0;

for (const dir of readdirSync(ROOT)) {
  const folder = join(ROOT, dir);
  if (!statSync(folder).isDirectory()) continue;

  for (const file of readdirSync(folder)) {
    if (!file.endsWith('.png')) continue;
    const src = join(folder, file);
    const out = src.replace(/\.png$/, '.webp');

    before += statSync(src).size;
    await sharp(src)
      .resize(MAX_EDGE, MAX_EDGE, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(out);
    after += statSync(out).size;
    unlinkSync(src);
  }
}

const mb = (n) => (n / 1024 / 1024).toFixed(1) + ' MB';
console.log(`${mb(before)} → ${mb(after)}`);
