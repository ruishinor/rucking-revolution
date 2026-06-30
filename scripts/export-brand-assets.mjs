import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const input = path.join(root, 'public', 'images', 'products', 'your-first-ruck-cover.svg');
const outputDir = path.join(root, 'public', 'brand-build', 'final');
const jpegOutput = path.join(outputDir, 'your-first-ruck-kdp-cover.jpg');
const tiffOutput = path.join(outputDir, 'your-first-ruck-kdp-cover.tiff');

async function exportAssets() {
  await fs.mkdir(outputDir, { recursive: true });

  const image = sharp(input, { density: 300 }).resize(1600, 2560, { fit: 'fill' });

  await image
    .clone()
    .jpeg({ quality: 96, mozjpeg: true })
    .toFile(jpegOutput);

  await image
    .clone()
    .tiff({ compression: 'lzw', quality: 96 })
    .toFile(tiffOutput);

  console.log('Exported cover assets:');
  console.log(`- ${path.relative(root, jpegOutput)}`);
  console.log(`- ${path.relative(root, tiffOutput)}`);
}

exportAssets().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
