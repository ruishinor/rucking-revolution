const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const projectRoot = path.join(__dirname, '..');
const iconsDir = path.join(projectRoot, 'public', 'images', 'icons');
const gearIconsDir = path.join(iconsDir, 'gear');
const outputImage = path.join(projectRoot, 'public', 'images', 'svg-icons-overview.png');

// List of icons to render
const iconFiles = [
  { name: 'icon-all-products.svg', path: path.join(iconsDir, 'icon-all-products.svg'), category: 'Library' },
  { name: 'icon-books.svg', path: path.join(iconsDir, 'icon-books.svg'), category: 'Library' },
  { name: 'icon-guides.svg', path: path.join(iconsDir, 'icon-guides.svg'), category: 'Library' },
  { name: 'icon-training.svg', path: path.join(iconsDir, 'icon-training.svg'), category: 'Library' },
  { name: 'icon-workout.svg', path: path.join(iconsDir, 'icon-workout.svg'), category: 'Library' },
  { name: 'icon-other.svg', path: path.join(iconsDir, 'icon-other.svg'), category: 'Library' },
  { name: 'icon-lock.svg', path: path.join(iconsDir, 'icon-lock.svg'), category: 'Checkout' },
  { name: 'icon-download.svg', path: path.join(iconsDir, 'icon-download.svg'), category: 'Checkout' },
  { name: 'icon-star.svg', path: path.join(iconsDir, 'icon-star.svg'), category: 'Checkout' },
  { name: 'icon-scales.svg', path: path.join(iconsDir, 'icon-scales.svg'), category: 'Values' },
  { name: 'icon-users.svg', path: path.join(iconsDir, 'icon-users.svg'), category: 'Values' },
  { name: 'icon-bulb.svg', path: path.join(iconsDir, 'icon-bulb.svg'), category: 'Values' },
  { name: 'gear-carrier.svg', path: path.join(gearIconsDir, 'gear-carrier.svg'), category: 'Gear' },
  { name: 'gear-backpack.svg', path: path.join(gearIconsDir, 'gear-backpack.svg'), category: 'Gear' },
  { name: 'gear-apparel.svg', path: path.join(gearIconsDir, 'gear-apparel.svg'), category: 'Gear' },
  { name: 'gear-vest.svg', path: path.join(gearIconsDir, 'gear-vest.svg'), category: 'Gear' },
  { name: 'gear-socks.svg', path: path.join(gearIconsDir, 'gear-socks.svg'), category: 'Gear' },
  { name: 'gear-boots.svg', path: path.join(gearIconsDir, 'gear-boots.svg'), category: 'Gear' },
  { name: 'gear-kit.svg', path: path.join(gearIconsDir, 'gear-kit.svg'), category: 'Gear' }
];

async function generateOverview() {
  const cellWidth = 200;
  const cellHeight = 200;
  const cols = 5;
  const rows = Math.ceil(iconFiles.length / cols);
  
  const headerHeight = 120;
  const footerHeight = 60;
  const width = cols * cellWidth;
  const height = headerHeight + (rows * cellHeight) + footerHeight;

  let svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <style>
      .bg { fill: #fbf9f5; }
      .header-bg { fill: #11161a; }
      .title { fill: #ffffff; font-family: 'Archivo Narrow', 'Arial Narrow', sans-serif; font-size: 24px; font-weight: bold; letter-spacing: 1px; }
      .subtitle { fill: #a0aab2; font-family: 'IBM Plex Sans', sans-serif; font-size: 14px; }
      .cell-border { stroke: #d6dbdd; stroke-width: 1; fill: none; }
      .icon-label { fill: #1a1a1a; font-family: 'IBM Plex Sans', sans-serif; font-size: 12px; font-weight: 600; text-anchor: middle; }
      .icon-cat { fill: #8a1e1e; font-family: 'IBM Plex Sans', sans-serif; font-size: 10px; font-weight: bold; text-anchor: middle; letter-spacing: 1px; }
      .footer-bg { fill: #11161a; }
      .footer-text { fill: #ffffff; font-family: 'IBM Plex Sans', sans-serif; font-size: 12px; text-anchor: middle; }
      .rr-icon, .rr-gear-icon { stroke: #8a1e1e !important; }
    </style>

    <!-- Background -->
    <rect width="${width}" height="${height}" class="bg" />

    <!-- Header -->
    <rect width="${width}" height="${headerHeight}" class="header-bg" />
    <text x="${width / 2}" y="50" text-anchor="middle" class="title">RUCKING REVOLUTION</text>
    <text x="${width / 2}" y="85" text-anchor="middle" class="subtitle">SVG Vector Icons Overview &amp; Filenames</text>

    <!-- Grid and Icons -->
  `;

  for (let i = 0; i < iconFiles.length; i++) {
    const icon = iconFiles[i];
    const col = i % cols;
    const row = Math.floor(i / cols);

    const x = col * cellWidth;
    const y = headerHeight + (row * cellHeight);

    // Read individual SVG content
    let rawSvg = fs.readFileSync(icon.path, 'utf8');
    
    // Clean outer tags if needed, or wrap in group. 
    // Simply wrapping the SVG in a positioned group works beautifully
    const iconSize = 80;
    const iconX = x + (cellWidth - iconSize) / 2;
    const iconY = y + 30;

    // Inject position and dimensions into the nested SVG, but do not redefine the class attribute
    const nestedIcon = rawSvg
      .replace('<svg', `<svg x="${iconX}" y="${iconY}" width="${iconSize}" height="${iconSize}"`)
      .replace(/stroke="currentColor"/g, 'stroke="#8a1e1e"')
      .replace(/fill="none"/g, 'fill="none"');

    svgContent += `
      <!-- Cell boundary (for visual organization) -->
      <rect x="${x}" y="${y}" width="${cellWidth}" height="${cellHeight}" class="cell-border" />

      <!-- Nested Icon SVG -->
      ${nestedIcon}

      <!-- Labels -->
      <text x="${x + cellWidth / 2}" y="${y + 145}" class="icon-label">${icon.name}</text>
      <text x="${x + cellWidth / 2}" y="${y + 165}" class="icon-cat">${icon.category.toUpperCase()}</text>
    `;
  }

  // Footer
  svgContent += `
    <!-- Footer -->
    <rect x="0" y="${height - footerHeight}" width="${width}" height="${footerHeight}" class="footer-bg" />
    <text x="${width / 2}" y="${height - footerHeight + 35}" class="footer-text">Clean Vector Icons — Optimized for Performance &amp; Theme Adaptation</text>
  </svg>`;

  // Render SVG to PNG using sharp
  await sharp(Buffer.from(svgContent))
    .png()
    .toFile(outputImage);

  console.log(`Successfully generated icon overview image: ${outputImage}`);
}

generateOverview().catch(err => {
  console.error('Error generating icon overview:', err);
  process.exit(1);
});
