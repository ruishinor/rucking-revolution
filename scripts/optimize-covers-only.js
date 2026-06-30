const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const outputDir = path.join(__dirname, '..', 'public', 'images', 'external');
const files = fs.readdirSync(outputDir).filter(f => f.endsWith('.jpg'));

(async () => {
  for (const file of files) {
    const inputPath = path.join(outputDir, file);
    try {
      const tempPath = path.join(outputDir, `temp-${file}`);
      await sharp(inputPath)
        .resize(200, 300, { fit: 'inside', withoutEnlargement: true })
        .jpeg({ quality: 70, progressive: true })
        .toFile(tempPath);
      fs.renameSync(tempPath, inputPath);
      const stats = fs.statSync(inputPath);
      console.log(`Optimized ${file}: ${(stats.size / 1024).toFixed(2)} KB`);
    } catch (err) {
      console.error(`Error optimizing ${file}:`, err.message);
    }
  }
  console.log('Done optimizing all covers.');
})();
