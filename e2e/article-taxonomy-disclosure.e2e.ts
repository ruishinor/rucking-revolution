import { expect, test } from '@playwright/test';

// UX-011: mobile visitors should reach article content after a bounded set
// of topic pills, not the full taxonomy, on every generated page of the
// article index - including pagination pages.

test('article index shows 6 topics plus an All Topics disclosure', async ({ page }) => {
  await page.goto('/learn/articles', { waitUntil: 'load' });

  const filterBar = page.locator('.mb-6.flex.flex-wrap.gap-2').first();
  // Pills that are direct children of the filter bar are the always-visible
  // ones; pills nested inside <details> are the ones behind the disclosure.
  const directPills = filterBar.locator(':scope > a[href^="/learn/articles/tag/"]');
  await expect(directPills).toHaveCount(6);

  const disclosure = filterBar.locator('details');
  await expect(disclosure).toHaveCount(1);
  const hiddenPills = disclosure.locator('a[href^="/learn/articles/tag/"]');
  await expect(hiddenPills.first()).toBeHidden();

  await disclosure.locator('summary').click();
  const revealedCount = await hiddenPills.count();
  expect(revealedCount).toBeGreaterThan(0);
  await expect(hiddenPills.first()).toBeVisible();
});

test('article pagination page 2 also shows exactly 6 topics plus a working disclosure', async ({ page }) => {
  const response = await page.goto('/learn/articles/2', { waitUntil: 'load' });
  expect(response?.ok()).toBe(true);

  // Current dataset (11 articles, page size 6, 23 unique topics) guarantees
  // page 2 exists and the topic count exceeds 6, so these must hold exactly
  // - a passing test here cannot be satisfied by zero controls/no disclosure.
  const filterBar = page.locator('.mb-6.flex.flex-wrap.gap-2').first();
  const directPills = filterBar.locator(':scope > a[href^="/learn/articles/tag/"]');
  await expect(directPills).toHaveCount(6);

  const disclosure = filterBar.locator('details');
  await expect(disclosure).toHaveCount(1);

  const hiddenPills = disclosure.locator('a[href^="/learn/articles/tag/"]');
  const hiddenCount = await hiddenPills.count();
  expect(hiddenCount).toBeGreaterThan(0);
  await expect(hiddenPills.first()).toBeHidden();

  await disclosure.locator('summary').click();
  await expect(hiddenPills.first()).toBeVisible();
});
