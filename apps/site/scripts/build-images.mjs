// از عکس‌های مادر در assets/ اندازه‌های آماده‌ی وب را در public/images می‌سازد.
import { mkdir, readdir, rm, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.join(import.meta.dirname, '..');
const source = path.join(root, 'assets');
const target = path.join(root, 'public/images');

// اندازه‌های src/lib/image/loader.ts باید همین‌جا ساخته شوند
const widths = [96, 160, 240, 320, 480, 640];
const quality = { garments: 80, hardware: 86, lookbook: 76, gallery: 78, brand: 80 };

await rm(target, { recursive: true, force: true });

let files = 0;
let bytes = 0;
for (const [folder, q] of Object.entries(quality)) {
  await mkdir(path.join(target, folder), { recursive: true });
  for (const file of await readdir(path.join(source, folder))) {
    const { name } = path.parse(file);
    await Promise.all(
      widths.map(async (width) => {
        const out = path.join(target, folder, `${name}-${width}.webp`);
        await sharp(path.join(source, folder, file))
          .resize({ width, withoutEnlargement: true })
          .webp({ quality: q, alphaQuality: 90, effort: 5 })
          .toFile(out);
        files += 1;
        bytes += (await stat(out)).size;
      }),
    );
  }
}
console.log(`${files} تصویر، ${(bytes / 1024 / 1024).toFixed(1)} مگابایت`);
