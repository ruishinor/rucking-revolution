import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import path from 'node:path';

type TabName = 'about' | 'faq' | 'privacy' | 'terms' | 'typography';

const tabNames: TabName[] = ['about', 'faq', 'privacy', 'terms', 'typography'];
const vercelConfig = JSON.parse(
  readFileSync(path.resolve(process.cwd(), 'vercel.json'), 'utf8'),
);
const enforcedCsp = vercelConfig.headers
  .flatMap((entry: { headers?: Array<{ key: string; value: string }> }) => entry.headers ?? [])
  .find((header: { key: string }) => header.key === 'Content-Security-Policy')?.value;

if (!enforcedCsp) {
  throw new Error('Enforced Content-Security-Policy header is missing from vercel.json');
}

const enforcedScriptSrc = enforcedCsp
  .split(';')
  .map((directive: string) => directive.trim())
  .find((directive: string) => directive.startsWith('script-src '));

if (!enforcedScriptSrc) {
  throw new Error('Enforced script-src directive is missing from vercel.json');
}

declare global {
  interface Window {
    __ux003ScriptCspViolations: Array<{ blockedURI: string; effectiveDirective: string }>;
  }
}

async function enforceDeployedCsp(page: Page) {
  await page.addInitScript(() => {
    window.__ux003ScriptCspViolations = [];
    document.addEventListener('securitypolicyviolation', (event) => {
      if (event.effectiveDirective.startsWith('script-src')) {
        window.__ux003ScriptCspViolations.push({
          blockedURI: event.blockedURI,
          effectiveDirective: event.effectiveDirective,
        });
      }
    });
  });

  await page.route('**/*', async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (request.resourceType() !== 'document' || !/^\/settings\/?$/.test(url.pathname)) {
      await route.continue();
      return;
    }

    const response = await route.fetch();
    await route.fulfill({
      response,
      headers: {
        ...response.headers(),
        // Astro dev injects CSS that production emits as same-origin files. Enforce the
        // exact deployed script directive here so UX-003 is tested without dev-only
        // style-src violations obscuring rendered panel visibility.
        'content-security-policy': enforcedScriptSrc,
      },
    });
  });
}

async function expectTabState(page: Page, selected: TabName) {
  const selectedTab = page.locator(`#tab-${selected}`);
  const selectedPanel = page.locator(`#${selected}-tab`);

  await expect(selectedTab).toHaveAttribute('role', 'tab');
  await expect(selectedTab).toHaveAttribute('aria-selected', 'true');
  await expect(selectedTab).toHaveAttribute('aria-controls', `${selected}-tab`);
  await expect(selectedPanel).toHaveAttribute('role', 'tabpanel');
  await expect(selectedPanel).toHaveAttribute('aria-labelledby', `tab-${selected}`);
  await expect(selectedPanel).toBeVisible();

  for (const tabName of tabNames.filter((name) => name !== selected)) {
    await expect(page.locator(`#tab-${tabName}`)).toHaveAttribute('aria-selected', 'false');
    await expect(page.locator(`#${tabName}-tab`)).toBeHidden();
  }
}

async function expectNoRelevantCspViolation(page: Page) {
  await expect
    .poll(() => page.evaluate(() => window.__ux003ScriptCspViolations))
    .toEqual([]);
}

async function getVisibleThemeButton(page: Page, theme: string) {
  let button = page.locator(`[data-theme-option="${theme}"]:visible`).first();
  if (await button.count()) {
    return button;
  }

  await page.locator('#mobile-menu-button').click();
  button = page.locator(`[data-theme-option="${theme}"]:visible`).first();
  return button;
}

for (const state of [
  { route: '/settings', selected: 'about' as const },
  { route: '/settings?tab=faq', selected: 'faq' as const },
  { route: '/settings?tab=privacy', selected: 'privacy' as const },
  { route: '/settings?tab=terms', selected: 'terms' as const },
]) {
  test(`${state.route} selects only the requested Settings panel under CSP`, async ({ page }) => {
    await enforceDeployedCsp(page);
    const runtimeResponse = page.waitForResponse(
      (response) => new URL(response.url()).pathname === '/scripts/settings-tabs.js',
    );

    const documentResponse = await page.goto(state.route, { waitUntil: 'networkidle' });
    expect(documentResponse?.headers()['content-security-policy']).toBe(enforcedScriptSrc);
    expect((await runtimeResponse).status()).toBe(200);
    await expectTabState(page, state.selected);
    await expectNoRelevantCspViolation(page);
  });
}

test('pointer and native keyboard activation preserve URL, selection, and focus', async ({ page }) => {
  await enforceDeployedCsp(page);
  await page.goto('/settings', { waitUntil: 'networkidle' });

  await page.locator('#tab-faq').click();
  await expect(page).toHaveURL(/\/settings\?tab=faq$/);
  await expectTabState(page, 'faq');

  await page.locator('#tab-privacy').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#tab-privacy')).toBeFocused();
  await expect(page).toHaveURL(/\/settings\?tab=privacy$/);
  await expectTabState(page, 'privacy');

  await page.locator('#tab-terms').focus();
  await page.keyboard.press('Space');
  await expect(page.locator('#tab-terms')).toBeFocused();
  await expect(page).toHaveURL(/\/settings\?tab=terms$/);
  await expectTabState(page, 'terms');
  await expectNoRelevantCspViolation(page);
});

test('replace-state history, Back/Forward, and refresh retain the active Settings state', async ({ page }) => {
  await enforceDeployedCsp(page);
  await page.goto('/train', { waitUntil: 'networkidle' });
  await page.goto('/settings?tab=faq', { waitUntil: 'networkidle' });
  await page.locator('#tab-privacy').click();
  await expectTabState(page, 'privacy');

  await page.goBack({ waitUntil: 'networkidle' });
  await expect(page).toHaveURL(/\/train\/?$/);

  await page.goForward({ waitUntil: 'networkidle' });
  await expect(page).toHaveURL(/\/settings\?tab=privacy$/);
  await expectTabState(page, 'privacy');

  await page.reload({ waitUntil: 'networkidle' });
  await expectTabState(page, 'privacy');
  await expectNoRelevantCspViolation(page);
});

for (const redirect of [
  { route: '/faq', destination: '/settings?tab=faq', selected: 'faq' as const },
  { route: '/privacy', destination: '/settings?tab=privacy', selected: 'privacy' as const },
  { route: '/terms', destination: '/settings?tab=terms', selected: 'terms' as const },
]) {
  test(`${redirect.route} redirects to its working Settings state`, async ({ page, request }) => {
    const redirectResponse = await request.get(redirect.route, { maxRedirects: 0 });
    expect(redirectResponse.status()).toBe(302);
    expect(redirectResponse.headers().location).toBe(redirect.destination);

    await enforceDeployedCsp(page);
    await page.goto(redirect.route, { waitUntil: 'networkidle' });
    await expect(page).toHaveURL(new RegExp(`${redirect.destination.replace('?', '\\?')}$`));
    await expectTabState(page, redirect.selected);
    await expectNoRelevantCspViolation(page);
  });
}

test('FAQ search, privacy/cookie controls, and all themes still initialize under CSP', async ({ page }, testInfo) => {
  await enforceDeployedCsp(page);
  await page.goto('/settings?tab=faq', { waitUntil: 'networkidle' });

  const sections = page.locator('.faq-section');
  await expect(sections).toHaveCount(3);
  await page.locator('#faq-search').fill('comfortable');
  await expect(page.locator('#search-results-count')).toContainText('Found 1 section');
  await expect(sections.filter({ visible: true })).toHaveCount(1);
  await page.locator('#faq-search').fill('');
  await expect(page.locator('#search-results-count')).toBeHidden();
  await expect(sections.filter({ visible: true })).toHaveCount(3);

  await page.locator('#tab-privacy').click();
  await page.evaluate(() => {
    localStorage.setItem('cookie_preferences', JSON.stringify({ analytics: true }));
    localStorage.setItem('unexpected_key', 'not-exported');
  });
  await page.locator('#privacy-export-button').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#privacy-export-preview')).toContainText('cookie_preferences');
  await expect(page.locator('#privacy-export-preview')).not.toContainText('unexpected_key');

  if (testInfo.project.name.includes('mobile')) {
    await page.locator('#privacy-erasure-confirm').check({ force: true });
  } else {
    await page.locator('#privacy-erasure-confirm').focus();
    await page.keyboard.press('Space');
    await expect(page.locator('#privacy-erasure-confirm')).toBeChecked();
  }
  await page.locator('#privacy-erasure-button').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#privacy-erasure-preview')).toContainText('legalBasis');
  await expect.poll(() => page.evaluate(() => localStorage.getItem('cookie_preferences'))).toBeNull();

  await page.locator('[data-cookie-preferences-trigger]').first().focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#cookie-preferences-panel')).toBeVisible();
  await page.getByRole('button', { name: 'Save preferences' }).click({ force: true });
  await expect(page.locator('#cookie-consent')).toBeHidden();

  for (const theme of ['light', 'dark', 'classic']) {
    const button = await getVisibleThemeButton(page, theme);
    await button.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await expectTabState(page, 'privacy');
  }

  await expectNoRelevantCspViolation(page);
});
