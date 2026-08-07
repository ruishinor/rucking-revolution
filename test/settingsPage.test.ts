/// <reference types="vitest" />
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { site } from '../src/data/site';
import { PRIVACY_SUPPORT_EMAIL } from '../src/lib/privacy';

function readProjectFile(relativePath: string) {
  return readFileSync(path.resolve(process.cwd(), relativePath), 'utf8');
}

describe('settings consolidation and support routing', () => {
  test('support email is redirected to info@ruckingrevolution.org globally', () => {
    expect(PRIVACY_SUPPORT_EMAIL).toBe('info@ruckingrevolution.org');
    expect(site.footer.columns.find(c => c.title === 'Connect')?.links.find(l => l.name === 'Email Us')?.link).toBe('mailto:info@ruckingrevolution.org');
  });

  test('navigation points to settings tabs', () => {
    const aboutLink = site.footer.columns.find(c => c.title === 'About')?.links.find(l => l.name === 'Our Story')?.link;
    expect(aboutLink).toBe('/settings?tab=about');

    const faqLink = site.footer.columns.find(c => c.title === 'About')?.links.find(l => l.name === 'FAQ')?.link;
    expect(faqLink).toBe('/settings?tab=faq');

    const privacyLink = site.footer.columns.find(c => c.title === 'Legal')?.links.find(l => l.name === 'Privacy Policy')?.link;
    expect(privacyLink).toBe('/settings?tab=privacy');

    const termsLink = site.footer.columns.find(c => c.title === 'Legal')?.links.find(l => l.name === 'Terms of Service')?.link;
    expect(termsLink).toBe('/settings?tab=terms');
  });

  test('Settings uses a same-origin controller under the unchanged strict CSP', () => {
    const settingsSource = readProjectFile('src/pages/settings/index.astro');
    const controllerSource = readProjectFile('public/scripts/settings-tabs.js');
    const vercelConfig = readProjectFile('vercel.json');

    expect(settingsSource).toContain(
      '<script is:inline type="module" src="/scripts/settings-tabs.js"></script>',
    );
    expect(settingsSource).not.toContain('function initTabSwitcher()');
    expect(controllerSource).toContain('function initTabSwitcher()');
    expect(controllerSource).toContain("window.history.replaceState(null, '', newUrl.toString())");
    expect(vercelConfig).toContain("script-src 'self' https://challenges.cloudflare.com");
    expect(vercelConfig).not.toContain("'unsafe-inline'");
  });

  test.each([
    ['faq', '/settings?tab=faq'],
    ['privacy', '/settings?tab=privacy'],
    ['terms', '/settings?tab=terms'],
  ])('legacy /%s route retains its Settings destination', (route, destination) => {
    const source = readProjectFile(`src/pages/${route}/index.astro`);
    expect(source).toContain(`Astro.redirect('${destination}')`);
  });
});
