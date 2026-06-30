/// <reference types="vitest" />
import { site } from '../src/data/site';
import { PRIVACY_SUPPORT_EMAIL } from '../src/lib/privacy';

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
});
