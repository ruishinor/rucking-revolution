import { expect, test } from '@playwright/test';

// ProductStatus coherence: when the catalogue contains no purchasable
// Product (the current state - the lead Gumroad book and the placeholder
// are both unpublished), /library and /learn/library must not render
// purchase/checkout/download trust claims that would be false.

const forbiddenPhrases = [
  'Browse and purchase',
  'Download instantly',
  'SECURE CHECKOUT',
  'Safe payment via Gumroad or PayPal',
  'INSTANT DOWNLOAD',
];

for (const route of ['/library', '/learn/library']) {
  test(`${route} shows no purchase/checkout/download claims while the catalogue has no purchasable Products`, async ({ page }) => {
    await page.goto(route, { waitUntil: 'load' });

    const bodyText = await page.locator('main').innerText();
    for (const phrase of forbiddenPhrases) {
      expect(bodyText, `"${phrase}" must not appear on ${route}`).not.toContain(phrase);
    }

    // The meta description must also drop the purchase claim.
    const metaDescription = await page.locator('meta[name="description"]').getAttribute('content');
    expect(metaDescription).not.toContain('and purchase');

    // No Product Offer should be present in structured data either.
    const jsonLd = await page.locator('script[type="application/ld+json"]').first().innerText();
    expect(jsonLd).not.toContain('"offers"');
  });
}
