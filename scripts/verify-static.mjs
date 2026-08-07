import { readFile, access, readdir, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { JSDOM } from 'jsdom';

const distRoot = path.resolve('dist/client');
const workoutRuntimeReference = '/scripts/wow-generator-v9.js';
const workoutRuntimeSourcePath = 'public/scripts/wow-generator-v9.js';
const allowedInlineScriptTypes = new Set(['application/ld+json', 'application/json']);
const bannedPatterns = [
  { name: 'legacy button class', pattern: /\bbtn-military\b/ },
  { name: 'legacy card class', pattern: /\bcard-military\b/ },
  { name: 'banned phrase', pattern: /FIELD MANUAL/ },
  { name: 'banned phrase', pattern: /operational readiness/i },
];

function isSkippableUrl(url) {
  return (
    !url ||
    url.startsWith('#') ||
    url.startsWith('http://') ||
    url.startsWith('https://') ||
    url.startsWith('mailto:') ||
    url.startsWith('tel:') ||
    url.startsWith('data:')
  );
}

function normalizeAssetPath(url) {
  const [clean] = url.split(/[?#]/, 1);
  if (!clean) {
    return null;
  }

  if (clean.startsWith('/')) {
    return clean.slice(1);
  }

  return clean;
}

function resolveAssetPath(rawUrl, fromRelativePath) {
  const normalized = normalizeAssetPath(rawUrl);
  if (!normalized) {
    return null;
  }

  if (rawUrl.startsWith('/')) {
    return normalized;
  }

  const resolved = path.posix.normalize(
    path.posix.join(path.posix.dirname(fromRelativePath.replace(/\\/g, '/')), normalized),
  );
  if (resolved.startsWith('..')) {
    throw new Error(`Asset path escapes dist root: ${rawUrl} from ${fromRelativePath}`);
  }
  return resolved;
}

async function listFiles(root) {
  const entries = await readdir(root, { withFileTypes: true });
  const output = [];

  for (const entry of entries) {
    const absolutePath = path.join(root, entry.name);
    if (entry.isDirectory()) {
      output.push(...await listFiles(absolutePath));
    } else {
      output.push(absolutePath);
    }
  }

  return output;
}

async function ensureAssetExists(assetPath) {
  const absolutePath = path.join(distRoot, assetPath);
  await access(absolutePath);
}

function extractCssUrls(source) {
  const matches = [];
  const pattern = /url\(([^)]+)\)/g;

  for (const match of source.matchAll(pattern)) {
    const raw = match[1].trim().replace(/^['"]|['"]$/g, '');
    if (!isSkippableUrl(raw)) {
      matches.push(raw);
    }
  }

  return matches;
}

async function verifyCssReferences(cssAssetPaths) {
  for (const cssAssetPath of cssAssetPaths) {
    const absolutePath = path.join(distRoot, cssAssetPath);
    const source = await readFile(absolutePath, 'utf8');
    for (const rawUrl of extractCssUrls(source)) {
      const assetPath = resolveAssetPath(rawUrl, cssAssetPath);
      if (!assetPath) {
        continue;
      }
      await ensureAssetExists(assetPath);
    }
  }
}

function matchesVercelIgnoreRule(relativePath, rawRule) {
  let rule = rawRule.trim();
  if (!rule || rule.startsWith('#')) {
    return false;
  }

  if (rule.startsWith('!')) {
    rule = rule.slice(1);
  }
  if (rule.startsWith('/')) {
    rule = rule.slice(1);
  }
  if (rule.endsWith('/')) {
    rule = rule.slice(0, -1);
  }

  if (!rule) {
    return false;
  }

  const matchesGlob = (candidate) => {
    const expression = candidate
      .replace(/[.+^${}()|[\]\\]/g, '\\$&')
      .replace(/\*\*/g, '\0')
      .replace(/\*/g, '[^/]*')
      .replace(/\?/g, '[^/]')
      .replace(/\0/g, '.*');
    return new RegExp(`^${expression}$`).test(relativePath);
  };

  const candidates = [rule, `${rule}/**`];
  if (!rule.includes('/')) {
    candidates.push(`**/${rule}`, `**/${rule}/**`);
  }

  return candidates.some(matchesGlob);
}

function isExcludedByVercelIgnore(relativePath, source) {
  let excluded = false;

  for (const rawRule of source.split(/\r?\n/)) {
    if (!matchesVercelIgnoreRule(relativePath, rawRule)) {
      continue;
    }
    excluded = !rawRule.trim().startsWith('!');
  }

  return excluded;
}

function sha256(source) {
  return createHash('sha256').update(source).digest('hex');
}

async function verifyWorkoutGeneratorRuntime() {
  const componentSource = await readFile(path.resolve('src/components/WorkoutGenerator.astro'), 'utf8');
  if (!componentSource.includes(`src="${workoutRuntimeReference}"`)) {
    throw new Error(`Workout generator no longer references ${workoutRuntimeReference}`);
  }

  await access(path.resolve(workoutRuntimeSourcePath));

  const vercelIgnoreSource = await readFile(path.resolve('.vercelignore'), 'utf8');
  if (isExcludedByVercelIgnore(workoutRuntimeSourcePath, vercelIgnoreSource)) {
    throw new Error(`Vercel source packaging excludes required runtime: ${workoutRuntimeSourcePath}`);
  }

  const workoutHtmlPath = path.join(distRoot, 'train', 'workouts', 'index.html');
  const workoutHtml = new JSDOM(await readFile(workoutHtmlPath, 'utf8'));
  const runtimeScript = workoutHtml.window.document.querySelector(`script[src="${workoutRuntimeReference}"]`);
  if (!runtimeScript) {
    throw new Error(`Built workout page does not reference ${workoutRuntimeReference}`);
  }

  const builtAssetPath = path.join(distRoot, workoutRuntimeReference.slice(1));
  const [sourceAsset, builtAsset] = await Promise.all([
    readFile(path.resolve(workoutRuntimeSourcePath)),
    readFile(builtAssetPath),
  ]);

  if (sha256(sourceAsset) !== sha256(builtAsset)) {
    throw new Error(`Built workout runtime differs from ${workoutRuntimeSourcePath}`);
  }

  console.log(`Workout runtime verified: ${workoutRuntimeReference}`);
}

function collectAttributeUrls(document, selectors) {
  const urls = [];

  for (const selector of selectors) {
    document.querySelectorAll(selector.query).forEach((element) => {
      const value = element.getAttribute(selector.attribute);
      if (!value) {
        return;
      }

      if (selector.attribute === 'srcset') {
        value.split(',').forEach((part) => {
          const candidate = part.trim().split(/\s+/, 1)[0];
          if (!isSkippableUrl(candidate)) {
            urls.push(candidate);
          }
        });
        return;
      }

      if (!isSkippableUrl(value)) {
        urls.push(value);
      }
    });
  }

  return urls;
}

async function verifyHtmlDocument(htmlPath, cssAssetPaths) {
  const relativePath = path.relative(distRoot, htmlPath).replace(/\\/g, '/');
  const source = await readFile(htmlPath, 'utf8');

  for (const banned of bannedPatterns) {
    if (banned.pattern.test(source)) {
      throw new Error(`Banned production language or class found in ${relativePath}: ${banned.name}`);
    }
  }

  const dom = new JSDOM(source);
  const { document } = dom.window;

  const styleTags = [...document.querySelectorAll('style')];
  if (styleTags.length > 0) {
    throw new Error(`Inline <style> tag found in ${relativePath}`);
  }

  const inlineStyledElement = document.querySelector('[style]');
  if (inlineStyledElement) {
    throw new Error(`Inline style attribute found in ${relativePath}`);
  }

  for (const script of document.querySelectorAll('script')) {
    if (script.hasAttribute('src')) {
      continue;
    }

    const type = (script.getAttribute('type') || 'text/javascript').toLowerCase();
    if (!allowedInlineScriptTypes.has(type) && script.textContent?.trim()) {
      throw new Error(`Executable inline script found in ${relativePath}`);
    }
  }

  const assetUrls = collectAttributeUrls(document, [
    { query: 'script[src]', attribute: 'src' },
    { query: 'link[href]', attribute: 'href' },
    { query: 'img[src]', attribute: 'src' },
    { query: 'img[srcset]', attribute: 'srcset' },
    { query: 'source[src]', attribute: 'src' },
    { query: 'source[srcset]', attribute: 'srcset' },
    { query: 'video[poster]', attribute: 'poster' },
    { query: 'use[href]', attribute: 'href' },
    { query: 'use[xlink\\:href]', attribute: 'xlink:href' },
  ]);

  for (const rawUrl of assetUrls) {
    const assetPath = resolveAssetPath(rawUrl, relativePath);
    if (!assetPath) {
      continue;
    }

    await ensureAssetExists(assetPath);
    if (assetPath.endsWith('.css')) {
      cssAssetPaths.add(assetPath);
    }
  }
}

async function run() {
  const rootStats = await stat(distRoot).catch(() => null);
  if (!rootStats?.isDirectory()) {
    throw new Error(`Built client directory not found: ${distRoot}`);
  }

  const files = await listFiles(distRoot);
  const htmlFiles = files.filter((file) => file.endsWith('.html'));
  const cssAssetPaths = new Set();

  for (const htmlFile of htmlFiles) {
    await verifyHtmlDocument(htmlFile, cssAssetPaths);
  }

  await verifyCssReferences(cssAssetPaths);
  await verifyWorkoutGeneratorRuntime();
  console.log(`Static verification passed for ${htmlFiles.length} HTML files.`);
}

run().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
