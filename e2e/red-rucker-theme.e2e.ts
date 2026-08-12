import { expect, test, type Locator, type Page } from '@playwright/test';

const themes = ['light', 'dark', 'classic'] as const;

async function resolveColorToken(page: Page, token: string) {
  return page.evaluate((tokenName) => {
    const probe = document.createElement('span');
    probe.style.color = `var(${tokenName})`;
    document.body.appendChild(probe);
    const resolved = getComputedStyle(probe).color;
    probe.remove();
    return resolved;
  }, token);
}

async function expectColorRole(
  page: Page,
  locator: Locator,
  property: 'backgroundColor' | 'color',
  token: string,
) {
  const expected = await resolveColorToken(page, token);
  await expect.poll(() => locator.evaluate((element, key) => getComputedStyle(element)[key], property)).toBe(expected);
}

for (const theme of themes) {
  test(`Red Rucker landing uses semantic ${theme} theme roles`, async ({ page }) => {
    await page.addInitScript((selectedTheme) => window.localStorage.setItem('theme', selectedTheme), theme);
    await page.goto('/red-rucker', { waitUntil: 'load' });

    await expect(page.locator('html')).toHaveAttribute('data-theme', theme);

    const canvas = page.locator('main > .bg-surface');
    const comingSoonPanel = page.locator('.bg-panel').filter({ hasText: 'Red Rucker — Coming Soon' });
    const comingSoonHeading = comingSoonPanel.getByRole('heading', { name: 'Red Rucker — Coming Soon' });
    const comingSoonCopy = comingSoonPanel.getByText("We're temporarily hiding individual episodes. Check back soon.");

    await expect(canvas).toBeVisible();
    await expect(comingSoonPanel).toBeVisible();
    await expectColorRole(page, canvas, 'backgroundColor', '--rr-color-surface');
    await expectColorRole(page, comingSoonPanel, 'backgroundColor', '--rr-color-panel');
    await expectColorRole(page, comingSoonHeading, 'color', '--rr-color-foreground');
    await expectColorRole(page, comingSoonCopy, 'color', '--rr-color-muted-foreground');
  });
}
