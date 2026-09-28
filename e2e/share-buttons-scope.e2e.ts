import { expect, test } from '@playwright/test';

// UX-006: only the Product detail route opts into a wrapping Share row.
// Every other Share consumer (articles, workouts, events, ...) must keep
// its prior non-wrapping layout.

test('article Share row does not wrap (unrelated consumer keeps prior behavior)', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/learn/articles/why-shared-adversity-builds-teams', { waitUntil: 'load' });

  const shareRow = page.locator('.rr-share-buttons').first();
  await expect(shareRow).toBeVisible();
  await expect(shareRow).toHaveCSS('flex-wrap', 'nowrap');
});
