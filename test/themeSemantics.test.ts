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

  it('defines a readable accent-text role without changing the primary surface role', () => {
    const tokens = readFileSync(join(root, 'styles', 'tokens.css'), 'utf8');
    const globalStyles = readFileSync(join(root, 'styles', 'global.css'), 'utf8');
    const contrastChecker = readFileSync(resolve(process.cwd(), 'scripts', 'check-contrast.js'), 'utf8');

    expect(count(tokens, '--rr-color-accent-text:')).toBe(3);
    expect(globalStyles).toContain('--color-accent-text: var(--rr-color-accent-text);');
    expect(globalStyles).toContain('color: var(--rr-color-accent-text);');
    expect(contrastChecker).toContain("{ name: 'background/accent-text', bg: 'rr-color-background', fg: 'rr-color-accent-text', min: 4.5 }");
    expect(contrastChecker).toContain("{ name: 'surface/accent-text', bg: 'rr-color-surface', fg: 'rr-color-accent-text', min: 4.5 }");
    expect(contrastChecker).toContain("{ name: 'panel/accent-text', bg: 'rr-color-panel', fg: 'rr-color-accent-text', min: 4.5 }");
    expect(contrastChecker).toContain("{ name: 'primary/white', bg: 'rr-color-primary', fg: 'rr-color-white', min: 4.5 }");
  });

  it('keeps fixed neutral utilities confined to classified intentional or protected consumers', () => {
    const allowed = new Map<string, { count: number; reason: string }>([
      ['components/CookieConsent.astro', { count: 4, reason: 'Translucent white overlays are intentionally paired with the fixed dark consent dialog.' }],
      ['components/Header.astro', { count: 2, reason: 'Legacy unreferenced header component; unrelated cleanup is explicitly out of scope.' }],
      ['components/Layout.astro', { count: 2, reason: 'Translucent white mobile-menu hover treatment belongs to the fixed dark header shell.' }],
      ['components/ProductCard.astro', { count: 14, reason: 'Protected Product QA implementation; Product theme remediation belongs to UX-004/UX-006.' }],
      ['pages/backstage/index.astro', { count: 11, reason: 'Backstage is parked and explicitly outside UX-001R.' }],
      ['pages/backstage/newsletter.astro', { count: 5, reason: 'Backstage is parked and explicitly outside UX-001R.' }],
      ['pages/index.astro', { count: 1, reason: 'Fixed-white stamp belongs to the unpublished Product teaser and is not rendered while Product is unpublished.' }],
      ['pages/lead/ruck-clubs/social-media/index.astro', { count: 2, reason: 'White button is intentionally paired with the fixed brand-red CTA band; red-band hierarchy is a later module.' }],
      ['pages/learn/after-action-reviews/index.astro', { count: 1, reason: 'White action button is intentionally paired with the fixed red AAR CTA surface.' }],
      ['pages/library/[slug].astro', { count: 25, reason: 'Unpublished Product detail route is protected for UX-004/UX-006 and has no generated public path.' }],
      ['pages/red-rucker/[episode].astro', { count: 30, reason: 'Red Rucker episode styling/publication is protected for UX-005/UX-007.' }],
      ['pages/red-rucker/index.astro', { count: 30, reason: 'Red Rucker landing theme remediation belongs to UX-005.' }],
      ['pages/style-guide.astro', { count: 3, reason: 'Non-production gated style guide is outside public UX-001R remediation.' }],
    ]);
    const pattern = /(?:text-gray-\d+|bg-gray-\d+(?:\/\d+)?|border-gray-\d+|text-black|bg-white(?:\/\d+)?)/g;
    const actual = new Map<string, number>();

    for (const absolute of walk(root).filter((file) => file.endsWith('.astro'))) {
      const source = readFileSync(absolute, 'utf8');
      const matches = source.match(pattern) ?? [];
      if (matches.length > 0) {
        actual.set(relative(root, absolute).replaceAll('\\', '/'), matches.length);
      }
    }

    expect([...actual.keys()].sort()).toEqual([...allowed.keys()].sort());
    for (const [file, countValue] of actual) {
      expect(countValue, `${file}: ${allowed.get(file)?.reason ?? 'unclassified fixed-neutral consumer'}`).toBe(allowed.get(file)?.count);
    }
  });

  it('keeps primary-family text utilities confined to protected, gated, or non-text consumers', () => {
    const allowed = new Map<string, { count: number; reason: string }>([
      ['components/ProductCard.astro', { count: 3, reason: 'Protected Product component; UX-004/UX-006 owns its theme work.' }],
      ['pages/backstage/index.astro', { count: 3, reason: 'Backstage is parked and out of scope.' }],
      ['pages/backstage/newsletter.astro', { count: 1, reason: 'Backstage is parked and out of scope.' }],
      ['pages/events/[slug].astro', { count: 1, reason: 'Feature-disabled Events content is not rendered; publication boundary work belongs to UX-007.' }],
      ['pages/events/index.astro', { count: 1, reason: 'Feature-disabled Events content is not rendered; publication boundary work belongs to UX-007.' }],
      ['pages/index.astro', { count: 4, reason: 'These remaining consumers are inside unpublished Product or disabled Red Rucker teaser blocks.' }],
      ['pages/lead/crew-tactics/index.astro', { count: 5, reason: 'Crew Tactics content redirects while its feature flag is disabled.' }],
      ['pages/library/[slug].astro', { count: 5, reason: 'Unpublished Product detail route is protected for UX-004/UX-006.' }],
      ['pages/red-rucker/[episode].astro', { count: 3, reason: 'Protected for UX-005/UX-007.' }],
      ['pages/red-rucker/index.astro', { count: 4, reason: 'Protected for UX-005/UX-007.' }],
      ['pages/routes/[slug].astro', { count: 2, reason: 'Feature-disabled Routes content is not rendered; publication boundary work belongs to UX-007.' }],
      ['pages/routes/index.astro', { count: 1, reason: 'Feature-disabled Routes content is not rendered; publication boundary work belongs to UX-007.' }],
      ['pages/start-here/index.astro', { count: 3, reason: 'Primary is used on SVG icons, a non-text role that already clears the 3:1 Dark threshold.' }],
      ['pages/style-guide.astro', { count: 6, reason: 'Non-production gated style guide is outside public UX-001R remediation.' }],
    ]);
    const pattern = /(?:(?:group-hover|group-focus|hover|focus|active):)*text-primary(?:-dark|\/\d+)?(?=$|[\s\"'`])/g;
    const actual = new Map<string, number>();

    for (const absolute of walk(root).filter((file) => file.endsWith('.astro'))) {
      const source = readFileSync(absolute, 'utf8');
      const matches = source.match(pattern) ?? [];
      if (matches.length > 0) {
        actual.set(relative(root, absolute).replaceAll('\\', '/'), matches.length);
      }
    }

    expect([...actual.keys()].sort()).toEqual([...allowed.keys()].sort());
    for (const [file, countValue] of actual) {
      expect(countValue, `${file}: ${allowed.get(file)?.reason ?? 'unclassified primary-family text consumer'}`).toBe(allowed.get(file)?.count);
    }
  });

  it('keeps fixed red text utilities paired with classified semantic/status surfaces', () => {
    const allowed = new Map<string, { count: number; reason: string }>([
      ['pages/lead/crew-tactics/index.astro', { count: 2, reason: 'Feature-disabled Crew Tactics semantic caution card.' }],
      ['pages/lead/ruck-clubs/crew-culture/index.astro', { count: 8, reason: 'Red foregrounds are paired with fixed red-50 warning cards.' }],
      ['pages/lead/ruck-clubs/leadership-principles/index.astro', { count: 8, reason: 'Red foregrounds are paired with fixed red-50 warning cards.' }],
      ['pages/lead/ruck-clubs/start-a-club/index.astro', { count: 8, reason: 'Red foregrounds are paired with fixed red-50 warning cards.' }],
      ['pages/learn/after-action-reviews/index.astro', { count: 3, reason: 'Red foregrounds are paired with the fixed red AAR CTA and its white button.' }],
      ['pages/learn/after-action-reviews/submit/index.astro', { count: 3, reason: 'Red foregrounds are confined to the fixed error panel and submit action.' }],
      ['pages/train/workouts/[slug].astro', { count: 1, reason: 'Advanced difficulty text is paired with a fixed red-100 badge.' }],
      ['pages/train/workouts/all/index.astro', { count: 1, reason: 'Advanced difficulty text is paired with a fixed red-100 badge.' }],
    ]);
    const pattern = /(?:(?:group-hover|group-focus|hover|focus|active):)*text-red-\d+/g;
    const actual = new Map<string, number>();

    for (const absolute of walk(root).filter((file) => file.endsWith('.astro'))) {
      const source = readFileSync(absolute, 'utf8');
      const matches = source.match(pattern) ?? [];
      if (matches.length > 0) {
        actual.set(relative(root, absolute).replaceAll('\\', '/'), matches.length);
      }
    }

    expect([...actual.keys()].sort()).toEqual([...allowed.keys()].sort());
    for (const [file, countValue] of actual) {
      expect(countValue, `${file}: ${allowed.get(file)?.reason ?? 'unclassified fixed-red text consumer'}`).toBe(allowed.get(file)?.count);
    }
  });

});
