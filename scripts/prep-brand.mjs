/**
 * Turns the flat-background brand concepts into transparent, tightly-cropped
 * PNGs the site can place on any surface, and writes the favicon.
 *
 * Run after replacing anything in assets/brand/:  node scripts/prep-brand.mjs
 */
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const SRC = 'assets/brand';
const OUT = 'public/brand';

// The concepts sit on a flat cream. Anything within this distance of the
// corner pixel becomes transparent; the ramp above it keeps edges smooth.
const HARD = 26;
const SOFT = 70;

async function key(input, output) {
  const image = sharp(input).ensureAlpha();
  const { data, info } = await image.raw().toBuffer({ resolveWithObject: true });
  const [br, bg, bb] = [data[0], data[1], data[2]];

  for (let i = 0; i < data.length; i += 4) {
    const d = Math.hypot(data[i] - br, data[i + 1] - bg, data[i + 2] - bb);
    if (d <= HARD) data[i + 3] = 0;
    else if (d < SOFT) data[i + 3] = Math.round((255 * (d - HARD)) / (SOFT - HARD));
  }

  await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
    .trim({ threshold: 1 })
    .png()
    .toFile(output);

  const { width, height } = await sharp(output).metadata();
  console.log(`${output}  ${width}×${height}`);
}

mkdirSync(OUT, { recursive: true });

await key(`${SRC}/artbeatify-primary-wordmark-concept.png`, `${OUT}/wordmark.png`);
// The header and footer load this one: same pixels across, a fraction of the weight.
await sharp(`${OUT}/wordmark.png`).webp({ nearLossless: true, quality: 60, effort: 6 }).toFile(`${OUT}/wordmark.webp`);
await key(`${SRC}/artbeatify-ab-monogram-concept.png`, `${OUT}/monogram.png`);

// Favicon: the monogram, padded back to a square so it is not clipped in a tab.
await sharp(`${OUT}/monogram.png`)
  .resize(432, 432, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .extend({ top: 40, bottom: 40, left: 40, right: 40, background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile('app/icon.png');

console.log('app/icon.png  512×512');
