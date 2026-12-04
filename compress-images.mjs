import sharp from 'sharp';
import path from 'node:path';
import fs from 'node:fs/promises';

const inputDir = 'public/images';
const outputDir = 'public/images-optimized';

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else if (/\.(jpe?g|png)$/i.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

const files = await walk(inputDir);
await fs.mkdir(outputDir, { recursive: true });

for (const file of files) {
  const relative = path.relative(inputDir, file);
  const outPath = path.join(outputDir, relative.replace(/\.(jpe?g|png)$/i, '.webp'));
  await fs.mkdir(path.dirname(outPath), { recursive: true });

  await sharp(file)
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(outPath);

  console.log('✓', outPath);
}