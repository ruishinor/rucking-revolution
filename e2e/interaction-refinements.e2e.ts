import { expect, test } from '@playwright/test';

// UX-015: smaller interaction-state refinements.

test('mobile menu accessible name tracks expanded state', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/', { waitUntil: 'load' });

  const button = page.locator('#mobile-menu-button');
  const label = page.locator('#mobile-menu-button-label');

  await expect(label).toHaveText('Open main menu');
  await expect(button).toHaveAttribute('aria-expanded', 'false');

  await button.click();
  await expect(label).toHaveText('Close main menu');
  await expect(button).toHaveAttribute('aria-expanded', 'true');

  await button.click();
  await expect(label).toHaveText('Open main menu');
  await expect(button).toHaveAttribute('aria-expanded', 'false');
});

test('footer and social links meet the 24px target-size minimum', async ({ page }) => {
  await page.goto('/', { waitUntil: 'load' });

  const footer = page.locator('footer.bg-emphasis-surface');
  const links = footer.locator('a, button');
  const count = await links.count();
  expect(count).toBeGreaterThan(0);

  for (let i = 0; i < count; i += 1) {
    const box = await links.nth(i).boundingBox();
    expect(box, `link ${i} has a bounding box`).not.toBeNull();
    if (box) {
      expect(box.height, `link ${i} height`).toBeGreaterThanOrEqual(24);
    }
  }
});

test('active tag link exposes aria-current on the tag route', async ({ page }) => {
  await page.goto('/learn/articles', { waitUntil: 'load' });
  const firstTagLink = page.locator('a[href^="/learn/articles/tag/"]').first();
  const href = await firstTagLink.getAttribute('href');
  expect(href).toBeTruthy();

  await page.goto(href!, { waitUntil: 'load' });
  const activeTag = page.locator('main a[aria-current="page"]');
  await expect(activeTag).toHaveCount(1);
});
