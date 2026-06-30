import { expect, test, type Locator, type Page } from '@playwright/test';

const themes = ['light', 'dark', 'classic'] as const;

async function getVisibleThemeButton(page: Page, theme: (typeof themes)[number]): Promise<Locator> {
  let button = page.locator(`[data-theme-option="${theme}"]:visible`).first();
  if (await button.count()) {
    return button;
  }

  const mobileMenuButton = page.locator('#mobile-menu-button');
  if (await mobileMenuButton.count()) {
    await mobileMenuButton.click();
    button = page.locator(`[data-theme-option="${theme}"]:visible`).first();
  }

  return button;
}

test('theme switcher persists across reloads and captures screenshots', async ({ page }, testInfo) => {
  await page.goto('/', { waitUntil: 'networkidle' });

  for (const theme of themes) {
    const button = await getVisibleThemeButton(page, theme);
    await button.click();
    await expect.poll(async () => page.locator('html').getAttribute('data-theme')).toBe(theme);
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await page.screenshot({
      path: testInfo.outputPath(`home-${testInfo.project.name}-${theme}.png`),
      fullPage: true,
    });
  }

  await page.reload({ waitUntil: 'networkidle' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'classic');
  await expect.poll(async () => page.evaluate(() => window.localStorage.getItem('theme'))).toBe('classic');
});

test('cookie preferences and privacy tools work end to end', async ({ page }, testInfo) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  await expect(page.locator('#cookie-consent')).toBeVisible();
  await page.getByRole('button', { name: 'Customize' }).click();
  await page.locator('#cookie-analytics').check();
  await page.getByRole('button', { name: 'Save preferences' }).click();
  await expect.poll(async () => page.evaluate(() => window.localStorage.getItem('cookie_preferences'))).toContain('"analytics":true');
  await page.evaluate(() => window.localStorage.setItem('unexpected_key', 'top-secret'));

  await page.goto('/privacy', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Generate export' }).click();
  await expect(page.locator('#privacy-export-preview')).toContainText('cookie_preferences');
  await expect(page.locator('#privacy-export-preview')).not.toContainText('unexpected_key');
  await expect(page.locator('#privacy-export-preview')).not.toContainText('top-secret');

  await page.locator('#privacy-erasure-confirm').evaluate((element) => {
    element.scrollIntoView({ block: 'center', inline: 'nearest' });
  });

  if (testInfo.project.name.includes('mobile')) {
    await page.locator('#privacy-erasure-confirm').check({ force: true });
    await page.locator('#privacy-erasure-button').click({ force: true });
  } else {
    await page.locator('#privacy-erasure-confirm').focus();
    await page.keyboard.press('Space');
    await expect(page.locator('#privacy-erasure-confirm')).toBeChecked();
    await page.locator('#privacy-erasure-button').focus();
    await page.keyboard.press('Enter');
  }

  await expect(page.locator('#privacy-erasure-preview')).toContainText('cookie_preferences');
  await expect.poll(async () => page.evaluate(() => window.localStorage.getItem('cookie_preferences'))).toBeNull();
});
