/// <reference types="vitest" />

import { describe, expect, test } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { tests } from '../src/data/tests';

describe('testing experience data contract', () => {
  test('test ids and slugs are unique and non-empty', () => {
    const ids = tests.map((candidate) => candidate.id);
    const slugs = tests.map((candidate) => candidate.slug);

    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(slugs).size).toBe(slugs.length);

    for (const candidate of tests) {
      expect(candidate.id.trim().length).toBeGreaterThan(0);
      expect(candidate.slug.trim().length).toBeGreaterThan(0);
    }
  });

  test('every test has the structural metadata required for discovery and comparison', () => {
    for (const candidate of tests) {
      expect(candidate.collections?.length).toBeGreaterThan(0);
      expect(candidate.capabilities?.length).toBeGreaterThan(0);
      expect(candidate.administration).toBeTruthy();
      expect(candidate.featuredMetric?.value?.trim().length).toBeGreaterThan(0);
      expect(candidate.scoringMode).toBeTruthy();
      expect(candidate.nativeUnits).toBeTruthy();
      expect(candidate.searchTerms?.length).toBeGreaterThan(0);
    }
  });

  test('titles and optional display metadata are structurally valid without enforcing wording', () => {
    for (const candidate of tests) {
      expect(candidate.title.trim().length).toBeGreaterThan(0);

      if (candidate.title.includes('\n')) {
        const lines = candidate.title.split('\n');

        expect(lines.length).toBeGreaterThan(1);
        expect(lines.every((line) => line.trim().length > 0)).toBe(true);
      }

      if (candidate.displayTitle !== undefined) {
        expect(candidate.displayTitle.trim().length).toBeGreaterThan(0);
      }

      if (candidate.displayTitleLines !== undefined) {
        expect(candidate.displayTitleLines.length).toBeGreaterThan(0);
        expect(
          candidate.displayTitleLines.every((line) => line.trim().length > 0),
        ).toBe(true);
      }
    }
  });

  test('non-self-testable entries are not represented as fully reproducible', () => {
    for (const candidate of tests.filter(
      (item) => item.administration?.selfTestable === false,
    )) {
      expect(['partial-only', 'not-self-testable']).toContain(
        candidate.administration?.reproducibility,
      );
    }
  });

  test('current external tests expose source metadata without enforcing editorial copy', () => {
    for (const candidate of tests.filter((item) => item.status === 'current')) {
      expect(candidate.sourceStatus?.trim().length).toBeGreaterThan(0);
      expect(candidate.officialSources?.length).toBeGreaterThan(0);
    }
  });

  test('current source records have valid authority, URL and verification-date shape', () => {
    for (const candidate of tests.filter((item) => item.status === 'current')) {
      for (const source of candidate.officialSources ?? []) {
        expect(['official', 'secondary']).toContain(source.authority);
        expect(source.url).toMatch(/^https:\/\//);
        expect(source.verifiedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      }
    }
  });

  test('selection processes are not overstated as fully self-testable', () => {
    for (const candidate of tests.filter((item) =>
      item.testType?.includes('selection'),
    )) {
      expect(candidate.administration).toBeTruthy();

      if (candidate.administration?.selfTestable === false) {
        expect(['partial-only', 'not-self-testable']).toContain(
          candidate.administration.reproducibility,
        );
      }
    }
  });

  test('testing pages retain structural explore, compare and responsive-behaviour hooks', () => {
    const index = fs.readFileSync(
      path.resolve('src/pages/train/testing/index.astro'),
      'utf8',
    );
    const compare = fs.readFileSync(
      path.resolve('src/pages/train/testing/compare.astro'),
      'utf8',
    );
    const detail = fs.readFileSync(
      path.resolve('src/pages/train/testing/[slug].astro'),
      'utf8',
    );
    const shareButtons = fs.readFileSync(
      path.resolve('src/components/ShareButtons.astro'),
      'utf8',
    );

    expect(index).toContain('/train/testing/compare');
    expect(index).toContain('data-test-card');

    expect(compare).toContain('tests-data');

    expect(detail).toContain('md:grid-cols-2');
    expect(detail).toContain('data-standard-card');
    expect(detail).toContain('displayTitleLines');
    expect(detail).toContain("matchMedia('(min-width: 768px)')");

    expect(shareButtons).toContain('flex-wrap');
  });
});

/*
Maintenance note — content edits vs. regression protection

Before:
- This test file asserted exact editorial content such as specific titles,
  displayTitleLines values, and visible section wording.
- Small copy changes in src/data/tests.ts could therefore fail the test suite
  even when routing, rendering, filtering, comparison, safety semantics, and
  data structure were still correct.
- That created an unnecessary multi-file editing requirement for ordinary
  content maintenance.

After:
- The suite validates structural and behavioral contracts instead:
  unique identity, required discovery/comparison metadata, valid title/display
  shapes, source metadata shape, selection/reproducibility safety semantics,
  and stable UI hooks required by Explore/Compare/responsive behavior.
- It deliberately does not enforce exact titles, labels, descriptions,
  headings, milestones, routines, adaptation text, or other editorial copy.

Implications:
- Normal wording/content changes in tests.ts should be single-file edits and
  should not require changes to this test file.
- Intentional line breaks in titles remain supported; tests only verify that
  resulting lines are non-empty, not what the wording must be.
- Regression tests still protect behavior and claims that can materially break
  the product or misrepresent a test.
- If a future copy string becomes functionally significant (for example an
  external protocol token, machine-readable identifier, or required legal/
  safety statement), add a narrowly scoped assertion for that requirement
  rather than coupling the suite broadly to presentation copy.
*/

