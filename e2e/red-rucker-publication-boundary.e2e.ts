import { expect, test } from '@playwright/test';

// UX-007: while PUBLIC_SHOW_COMICS is disabled, unpublished episodes must not
// be publicly consumable or discoverable, disabled Learn cards must not act
// as normal entry points, and availability copy must not imply live content.

test('direct episode route is not consumable while comics are disabled', async ({ page }) => {
  const response = await page.goto('/red-rucker/1', { waitUntil: 'load' });
  expect(response?.status()).toBe(404);
});

test('homepage Red Rucker preview does not claim live availability while disabled', async ({ page }) => {
  await page.goto('/', { waitUntil: 'load' });

  await expect(page.getByText('NEW UPDATES REGULARLY')).toHaveCount(0);
  await expect(page.getByText(/^\d+ ISSUES$/)).toHaveCount(0);
});

test('Red Rucker landing does not claim live episode availability while disabled', async ({ page }) => {
  await page.goto('/red-rucker', { waitUntil: 'load' });

  await expect(page.getByText('Episodes Available')).toHaveCount(0);
  await expect(page.getByText('New episodes regularly')).toHaveCount(0);
});

test('Learn hub hides disabled Routes, Events, and Field Notes cards', async ({ page }) => {
  await page.goto('/learn', { waitUntil: 'load' });

  const supportingResources = page.locator('section', { hasText: 'SUPPORTING RESOURCES' });
  await expect(supportingResources.getByRole('link', { name: /^ROUTES/ })).toHaveCount(0);
  await expect(supportingResources.getByRole('link', { name: /^EVENTS/ })).toHaveCount(0);
  await expect(supportingResources.getByRole('link', { name: /^FIELD NOTES/ })).toHaveCount(0);
  await expect(supportingResources.getByRole('link', { name: /^WHY RUCKING/ })).toBeVisible();
});
