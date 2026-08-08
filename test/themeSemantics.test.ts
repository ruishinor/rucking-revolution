import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const root = resolve(process.cwd(), 'src');

function walk(directory: string): string[] {
  return readdirSync(directory).flatMap((entry) => {
    const absolute = join(directory, entry);
    return statSync(absolute).isDirectory() ? walk(absolute) : [absolute];
  });
}

function count(value: string, token: string) {
  return value.split(token).length - 1;
}

describe('theme semantic API', () => {
  it('keeps legacy secondary utilities confined to explicitly deferred protected consumers', () => {
    const expectedLegacyClasses = new Map<string, { background: number; text: number }>([
      ['components/ProductCard.astro', { background: 1, text: 2 }],
      ['pages/index.astro', { background: 1, text: 2 }],
      ['pages/backstage/newsletter.astro', { background: 0, text: 5 }],
    ]);

    const actualLegacyClasses = new Map<string, { background: number; text: number }>();

    for (const absolute of walk(root).filter((file) => file.endsWith('.astro'))) {
      const source = readFileSync(absolute, 'utf8');
      const background = count(source, 'bg-secondary');
      const text = count(source, 'text-secondary');

      if (background > 0 || text > 0) {
        actualLegacyClasses.set(relative(root, absolute).replaceAll('\\', '/'), { background, text });
      }
    }

    expect(actualLegacyClasses).toEqual(expectedLegacyClasses);
  });

  it('keeps secondary as a compatibility alias to the semantic emphasis surface', () => {
    const tokens = readFileSync(join(root, 'styles', 'tokens.css'), 'utf8');
    const globalStyles = readFileSync(join(root, 'styles', 'global.css'), 'utf8');

    expect(count(tokens, '--rr-color-emphasis-surface:')).toBe(3);
    expect(count(tokens, '--rr-color-emphasis-foreground:')).toBe(3);
    expect(count(tokens, '--rr-color-emphasis-muted:')).toBe(3);
    expect(count(tokens, '--rr-color-secondary: var(--rr-color-emphasis-surface);')).toBe(3);

    expect(globalStyles).toContain('--color-emphasis-surface: var(--rr-color-emphasis-surface);');
    expect(globalStyles).toContain('--color-emphasis-foreground: var(--rr-color-emphasis-foreground);');
    expect(globalStyles).toContain('--color-emphasis-muted: var(--rr-color-emphasis-muted);');
    expect(globalStyles).toContain('--color-secondary: var(--rr-color-secondary);');
  });

  it('keeps semantic emphasis contrast pairs in the automated contrast checker', () => {
    const contrastChecker = readFileSync(resolve(process.cwd(), 'scripts', 'check-contrast.js'), 'utf8');

    expect(contrastChecker).toContain("{ name: 'emphasis-surface/emphasis-foreground', bg: 'rr-color-emphasis-surface', fg: 'rr-color-emphasis-foreground', min: 4.5 }");
    expect(contrastChecker).toContain("{ name: 'emphasis-surface/emphasis-muted', bg: 'rr-color-emphasis-surface', fg: 'rr-color-emphasis-muted', min: 4.5 }");
  });

  it('does not route semantic section headings through the legacy secondary alias', () => {
    const globalStyles = readFileSync(join(root, 'styles', 'global.css'), 'utf8').replace(/\r\n/g, '\n');
    expect(globalStyles).toContain('.rr-section-heading {\n    color: var(--rr-color-foreground);\n  }');
  });
});
