// Convierte a .webp las fotos de la galería (components/Tableau.tsx).
//
// Lee los .png/.jpg de public/images/tableau/ y genera al lado un .webp con
// el mismo nombre. No borra los originales: hazlo tras revisar el resultado,
// para que no se publiquen fotos de varios MB.
//
// Uso:  node scripts/convert-tableau.mjs

import sharp from "sharp";
import { readdir } from "node:fs/promises";
import path from "node:path";

const DIR = path.resolve("public/images/tableau");
const MAX = 1600; // lado largo máximo
const QUALITY = 80;

const files = (await readdir(DIR)).filter((f) => /\.(png|jpe?g)$/i.test(f));

for (const file of files) {
  const out = `${path.parse(file).name}.webp`;
  const { width, height, size } = await sharp(path.join(DIR, file))
    .rotate() // aplica la orientación EXIF
    .resize({ width: MAX, height: MAX, fit: "inside", withoutEnlargement: true })
    .webp({ quality: QUALITY })
    .toFile(path.join(DIR, out));
  console.log(`✓ ${out}  ${width}x${height}  ${Math.round(size / 1024)} KB`);
}
