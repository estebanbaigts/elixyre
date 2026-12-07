// Génère, à partir de app/icon.svg, le favicon.ico (16, 32, 48 px) et l’icône iPhone (180 px).
// Usage : npm run icons
import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const svg = await readFile('app/icon.svg', 'utf8');

// favicon.ico : des PNG rangés dans un conteneur ICO (accepté par tous les navigateurs actuels).
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => sharp(Buffer.from(svg), { density: (72 * s) / 32 }).resize(s, s).png().toBuffer()));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, i) => {
  const e = 6 + 16 * i;
  header.writeUInt8(s, e);
  header.writeUInt8(s, e + 1);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(pngs[i]!.length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += pngs[i]!.length;
});
await writeFile('app/favicon.ico', Buffer.concat([header, ...pngs]));

// Icône iPhone : carré plein, iOS arrondit lui-même les angles.
const square = svg.replace('rx="7.5" ', '');
await sharp(Buffer.from(square), { density: (72 * 180) / 32 }).resize(180, 180).png().toFile('app/apple-icon.png');

console.log('app/favicon.ico (16, 32, 48 px) et app/apple-icon.png (180 px) générés.');
