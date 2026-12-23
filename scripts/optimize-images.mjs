// Otimiza as imagens do site: redimensiona e converte JPG -> WebP.
// Uso: node scripts/optimize-images.mjs
import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const dir = "src/assets";
const MAX_WIDTH = 1400;

const files = (await readdir(dir)).filter((f) => f.endsWith(".jpg"));

for (const file of files) {
  const src = path.join(dir, file);
  const out = path.join(dir, file.replace(/\.jpg$/, ".webp"));
  const meta = await sharp(src).metadata();
  await sharp(src)
    .resize({ width: Math.min(meta.width ?? MAX_WIDTH, MAX_WIDTH), withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(out);
  const before = (await stat(src)).size;
  const after = (await stat(out)).size;
  console.log(
    `${file}: ${(before / 1024).toFixed(0)}KB -> ${path.basename(out)}: ${(after / 1024).toFixed(0)}KB`,
  );
}
