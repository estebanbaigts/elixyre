// Génère les variantes AVIF et WebP de chaque image déclarée dans content/images.ts.
// Usage : npm run images            toutes les images
//         npm run images -- nom …   seulement celles-ci
import { mkdir, stat } from 'node:fs/promises';
import sharp from 'sharp';
import { images } from '../content/images.ts';

const SRC = 'assets/images';
const OUT = 'public/images';

await mkdir(OUT, { recursive: true });

const only = process.argv.slice(2);

for (const [name, spec] of Object.entries(images)) {
  if (only.length && !only.includes(name)) continue;
  const input = `${SRC}/${name}.jpg`;
  for (const w of spec.widths) {
    const base = sharp(input).resize({ width: w, withoutEnlargement: true });
    await base.clone().avif({ quality: 58, effort: 6 }).toFile(`${OUT}/${name}-${w}.avif`);
    await base.clone().webp({ quality: 80, effort: 6 }).toFile(`${OUT}/${name}-${w}.webp`);
    const [a, b] = await Promise.all([stat(`${OUT}/${name}-${w}.avif`), stat(`${OUT}/${name}-${w}.webp`)]);
    console.log(`${name}-${w}  avif ${(a.size / 1024).toFixed(0)} Ko  webp ${(b.size / 1024).toFixed(0)} Ko`);
  }
}
