const https = require('https');
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const books = [
  { id: 'fixing-your-feet', isbn: '189029250X' },
  { id: 'born-to-run', isbn: '0307279189' },
  { id: 'the-comrades-way', isbn: '0624065803' },
  { id: 'endure', isbn: '0062499861' },
  { id: 'grit', isbn: '1501111106' }
];

const outputDir = path.join(__dirname, '..', 'public', 'images', 'external');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const downloadImage = (url, outputPath) => {
  return new Promise((resolve, reject) => {
    const request = https.get(url, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        return downloadImage(res.headers.location, outputPath).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`Failed to download ${url}: ${res.statusCode}`));
      }
      const tempPath = `${outputPath}.tmp`;
      const fileStream = fs.createWriteStream(tempPath);
      res.pipe(fileStream);
      fileStream.on('finish', () => {
        fileStream.close(() => {
          fs.renameSync(tempPath, outputPath);
          resolve();
        });
      });
      fileStream.on('error', (err) => {
        if (fs.existsSync(tempPath)) fs.unlinkSync(tempPath);
        reject(err);
      });
    });
    request.on('error', reject);
  });
};

const optimizeImage = async (inputPath) => {
  const tempPath = `${inputPath}.tmp`;
  try {
    await sharp(inputPath)
      .resize(200, 300, { fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 70, progressive: true })
      .toFile(tempPath);
    fs.unlinkSync(inputPath);
    fs.renameSync(tempPath, inputPath);
    const stats = fs.statSync(inputPath);
    console.log(`Optimized ${path.basename(inputPath)}: ${(stats.size / 1024).toFixed(2)} KB`);
  } catch (err) {
    if (fs.existsSync(tempPath)) fs.unlinkSync(tempPath);
    throw err;
  }
};

(async () => {
  for (const book of books) {
    const url = `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`;
    const outputPath = path.join(outputDir, `${book.id}-cover.jpg`);
    
    try {
      if (!fs.existsSync(outputPath)) {
        console.log(`Downloading ${book.id} from ${url}...`);
        await downloadImage(url, outputPath);
      } else {
        console.log(`Skipping download, ${book.id}-cover.jpg already exists`);
      }
      await optimizeImage(outputPath);
    } catch (err) {
      console.error(`Error processing ${book.id}:`, err.message);
    }
  }
  console.log('Done fetching and optimizing covers.');
})();
