// Builds app/favicon.ico from app/icon.png. ICO with a single 32x32 PNG entry —
// PNG-in-ICO is fine for every browser we care about. Run: node scripts/make-favicon.mjs
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';

const size = 32;
const png = await sharp('app/icon.png').resize(size, size).flatten({ background: '#fff' }).ensureAlpha().png().toBuffer();

const header = Buffer.alloc(6 + 16);
header.writeUInt16LE(0, 0);       // reserved
header.writeUInt16LE(1, 2);       // type: icon
header.writeUInt16LE(1, 4);       // count
header.writeUInt8(size, 6);       // width
header.writeUInt8(size, 7);       // height
header.writeUInt8(0, 8);          // palette
header.writeUInt8(0, 9);          // reserved
header.writeUInt16LE(1, 10);      // planes
header.writeUInt16LE(32, 12);     // bpp
header.writeUInt32LE(png.length, 14);
header.writeUInt32LE(22, 18);     // offset

writeFileSync('app/favicon.ico', Buffer.concat([header, png]));
console.log('app/favicon.ico', 22 + png.length, 'bytes');
