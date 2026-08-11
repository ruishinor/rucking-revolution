const fs = require('node:fs');
const path = require('node:path');

const TOKENS_PATH = path.resolve(process.cwd(), 'src/styles/tokens.css');

function parseThemeBlocks(source) {
  const themes = {};
  const blockPattern = /(:root,\s*html\[data-theme="classic"\]|html\[data-theme="light"\]|html\[data-theme="dark"\])\s*\{([\s\S]*?)\n\}/g;

  for (const match of source.matchAll(blockPattern)) {
    const selector = match[1];
    const body = match[2];
    const theme =
      selector.includes('"light"') ? 'light' :
      selector.includes('"dark"') ? 'dark' :
      'classic';

    const tokens = {};
    for (const line of body.split('\n')) {
      const tokenMatch = line.match(/--([a-z0-9-]+):\s*([^;]+);/i);
      if (tokenMatch) {
        tokens[tokenMatch[1]] = tokenMatch[2].trim();
      }
    }
    themes[theme] = tokens;
  }

  return themes;
}

function parseColor(value) {
  const trimmed = value.trim();
  if (trimmed.startsWith('#')) {
    const cleaned = trimmed.replace('#', '');
    const full = cleaned.length === 3 ? cleaned.split('').map((part) => part + part).join('') : cleaned;
    return {
      r: parseInt(full.slice(0, 2), 16) / 255,
      g: parseInt(full.slice(2, 4), 16) / 255,
      b: parseInt(full.slice(4, 6), 16) / 255,
      a: 1,
    };
  }

  const rgbaMatch = trimmed.match(/^rgba?\(([^)]+)\)$/i);
  if (rgbaMatch) {
    const parts = rgbaMatch[1].split(',').map((part) => part.trim());
    return {
      r: Number(parts[0]) / 255,
      g: Number(parts[1]) / 255,
      b: Number(parts[2]) / 255,
      a: parts[3] !== undefined ? Number(parts[3]) : 1,
    };
  }

  throw new Error(`Unsupported color format: ${value}`);
}

function flattenForeground(backgroundValue, foregroundValue) {
  const background = parseColor(backgroundValue);
  const foreground = parseColor(foregroundValue);
  const alpha = foreground.a;

  return {
    r: (foreground.r * alpha) + (background.r * (1 - alpha)),
    g: (foreground.g * alpha) + (background.g * (1 - alpha)),
    b: (foreground.b * alpha) + (background.b * (1 - alpha)),
  };
}

function linearize(channel) {
  return channel <= 0.03928 ? channel / 12.92 : Math.pow((channel + 0.055) / 1.055, 2.4);
}

function luminance(color) {
  return (0.2126 * linearize(color.r)) + (0.7152 * linearize(color.g)) + (0.0722 * linearize(color.b));
}

function contrastRatio(backgroundValue, foregroundValue) {
  const background = parseColor(backgroundValue);
  const foreground = flattenForeground(backgroundValue, foregroundValue);
  const first = luminance(background);
  const second = luminance(foreground);
  const [lighter, darker] = first >= second ? [first, second] : [second, first];
  return (lighter + 0.05) / (darker + 0.05);
}

function readColor(themeTokens, tokenName) {
  const value = themeTokens[tokenName];
  if (!value) {
    throw new Error(`Missing color token ${tokenName}.`);
  }
  return value;
}

function run() {
  const source = fs.readFileSync(TOKENS_PATH, 'utf8');
  const themes = parseThemeBlocks(source);
  const requiredThemes = ['classic', 'light', 'dark'];

  for (const theme of requiredThemes) {
    if (!themes[theme]) {
      throw new Error(`Missing theme block for ${theme}.`);
    }
  }

  const tokenPairs = [
    { name: 'background/foreground', bg: 'rr-color-background', fg: 'rr-color-foreground', min: 4.5 },
    { name: 'surface/foreground', bg: 'rr-color-surface', fg: 'rr-color-foreground', min: 4.5 },
    { name: 'panel/foreground', bg: 'rr-color-panel', fg: 'rr-color-foreground', min: 4.5 },
    { name: 'background/accent-text', bg: 'rr-color-background', fg: 'rr-color-accent-text', min: 4.5 },
    { name: 'surface/accent-text', bg: 'rr-color-surface', fg: 'rr-color-accent-text', min: 4.5 },
    { name: 'panel/accent-text', bg: 'rr-color-panel', fg: 'rr-color-accent-text', min: 4.5 },
    { name: 'emphasis-surface/emphasis-foreground', bg: 'rr-color-emphasis-surface', fg: 'rr-color-emphasis-foreground', min: 4.5 },
    { name: 'emphasis-surface/emphasis-muted', bg: 'rr-color-emphasis-surface', fg: 'rr-color-emphasis-muted', min: 4.5 },
    { name: 'background/heading-hover', bg: 'rr-color-background', fg: 'rr-color-heading-hover', min: 4.5 },
    { name: 'surface/heading-hover', bg: 'rr-color-surface', fg: 'rr-color-heading-hover', min: 4.5 },
    { name: 'header/header-foreground', bg: 'rr-color-header-bg', fg: 'rr-color-header-foreground', min: 4.5 },
    { name: 'header/header-muted', bg: 'rr-color-header-bg', fg: 'rr-color-header-muted', min: 4.5 },
    { name: 'dialog/dialog-foreground', bg: 'rr-color-dialog-bg', fg: 'rr-color-dialog-foreground', min: 4.5 },
    { name: 'primary/white', bg: 'rr-color-primary', fg: 'rr-color-white', min: 4.5 },
    { name: 'primary-dark/white', bg: 'rr-color-primary-dark', fg: 'rr-color-white', min: 4.5 },
    { name: 'accent/white', bg: 'rr-color-accent', fg: 'rr-color-white', min: 4.5 },
  ];

  let failures = 0;

  for (const theme of requiredThemes) {
    console.log(`Theme: ${theme}`);
    for (const pair of tokenPairs) {
      const themeTokens = themes[theme];
      const background = readColor(themeTokens, pair.bg);
      const foreground = readColor(themeTokens, pair.fg);

      const ratio = contrastRatio(background, foreground);
      const ok = ratio >= pair.min;
      console.log(`  ${pair.name}: ${ratio.toFixed(2)} ${ok ? 'PASS' : `FAIL (needs >= ${pair.min})`}`);
      if (!ok) {
        failures += 1;
      }
    }
  }

  if (failures > 0) {
    console.error(`Contrast check failed for ${failures} pair(s).`);
    process.exit(2);
  }

  console.log('Contrast checks passed.');
}

run();
