/// <reference types="vitest" />
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const root = resolve(process.cwd(), 'src');

function walk(directory: string): string[] {
  return readdirSync(directory).flatMap((entry) => {
    const absolute = join(directory, entry);
    return statSync(absolute).isDirectory() ? walk(absolute) : [absolute];
  });
}

describe('ShareButtons wrap scope (UX-006)', () => {
  test('component defaults to non-wrapping and only wraps when explicitly opted in', () => {
    const source = readFileSync(join(root, 'components', 'ShareButtons.astro'), 'utf8');
    expect(source).toContain("wrap = false");
    expect(source).not.toMatch(/class="flex flex-wrap items-center gap-3 rr-share-buttons"/);
  });

  test('only the Product detail route opts into wrap; every other consumer keeps prior behavior', () => {
    const consumers: string[] = [];
    for (const absolute of walk(root).filter((file) => file.endsWith('.astro'))) {
      const source = readFileSync(absolute, 'utf8');
      if (/<ShareButtons\b/.test(source)) {
        consumers.push(relative(root, absolute).replaceAll('\\', '/'));
      }
    }

    expect(consumers.length).toBeGreaterThan(1);

    const wrapping: string[] = [];
    for (const file of consumers) {
      const source = readFileSync(join(root, file), 'utf8');
      const usage = source.match(/<ShareButtons\b[^>]*\/?>/)?.[0] ?? '';
      if (/\bwrap\b/.test(usage)) {
        wrapping.push(file);
      }
    }

    expect(wrapping).toEqual(['pages/library/[slug].astro']);
  });
});
