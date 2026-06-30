import { rm, stat } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export const outputRoots = [
  path.resolve('dist'),
  path.resolve('dist/client'),
  path.resolve('.vercel/output/static'),
];
export const removeFromDist = [
  'brand-build',
  'assets/sample-webcomic-01.png',
  'assets/sample-webcomic-02.png',
  'assets/sample-webcomic-03.png',
];

async function removeIfPresent(relativePath) {
  await Promise.all(outputRoots.map(async (root) => {
    const target = path.resolve(root, relativePath);
    if (!target.startsWith(root + path.sep)) {
      throw new Error(`Refusing to remove path outside ${root}: ${relativePath}`);
    }

    try {
      await stat(target);
    } catch {
      return;
    }

    await rm(target, { recursive: true, force: true });
    console.log(`[harden-dist] removed ${path.relative(process.cwd(), target)}`);
  }));
}

export async function hardenDist() {
  await Promise.all(removeFromDist.map(removeIfPresent));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await hardenDist();
}
