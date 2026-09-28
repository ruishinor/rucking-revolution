/// <reference types="vitest" />
import {
  products,
  isProductPublic,
  isProductPurchasable,
  buildProductOffer,
  type Product,
} from '../src/data/products';
import {
  buildNewsletterCandidates,
  buildNewsletterProductCtaTargets,
  isPublishedProduct,
} from '../src/lib/newsletterAssembler';
import { articles } from '../src/data/articles';
import { aarEntries } from '../src/data/aar';
import { events } from '../src/data/events';
import { fieldNotes } from '../src/data/fieldnotes';
import { workouts } from '../src/data/workouts';

// Synthetic fixture: a PUBLIC product whose status is 'coming-soon'. No such
// product exists in the real catalogue today (the repo's own "coming-soon"
// placeholder is itself unpublished) - this proves the boundary holds for
// whenever a real one is added later, without publishing anything new here.
const syntheticComingSoonProduct: Product = {
  id: 'synthetic-coming-soon-fixture',
  sku: 'TEST-SYNTHETIC-001',
  title: 'Synthetic Coming Soon Fixture',
  description: 'Test fixture only; not a real product.',
  category: 'guides',
  status: 'coming-soon',
  priceEUR: 29,
  files: [],
  purchaseLink: 'https://example.com/checkout/synthetic-coming-soon-fixture',
  previewImages: [],
  whatYouLearn: [],
  published: true,
};

describe('ProductStatus coherence: public coming-soon boundary', () => {
  test('is publicly visible but not purchasable', () => {
    expect(isProductPublic(syntheticComingSoonProduct)).toBe(true);
    expect(isProductPurchasable(syntheticComingSoonProduct)).toBe(false);
  });

  test('JSON-LD offer is PreOrder and never exposes the checkout URL', () => {
    const offer = buildProductOffer(syntheticComingSoonProduct, 29, 'EUR');
    expect(offer.availability).toBe('https://schema.org/PreOrder');
    expect(offer.availability).not.toBe('https://schema.org/InStock');
    expect(offer.url).toBeUndefined();
  });

  test('a purchasable product still gets InStock and its real checkout URL', () => {
    const purchasable: Product = { ...syntheticComingSoonProduct, status: 'available' };
    const offer = buildProductOffer(purchasable, 29, 'EUR');
    expect(offer.availability).toBe('https://schema.org/InStock');
    expect(offer.url).toBe(purchasable.purchaseLink);
  });

  test('is not eligible for a newsletter purchase CTA', () => {
    const targets = buildNewsletterProductCtaTargets([syntheticComingSoonProduct]);
    expect(targets[0].eligible).toBe(false);
  });

  test('may still appear as an ordinary newsletter candidate/story (visibility, not purchase)', () => {
    expect(isPublishedProduct(syntheticComingSoonProduct)).toBe(true);
    const candidates = buildNewsletterCandidates({
      articles,
      workouts,
      products: [syntheticComingSoonProduct],
      aarEntries,
      events,
      fieldNotes,
    });
    expect(candidates.some((c) => c.id === `product:${syntheticComingSoonProduct.id}`)).toBe(true);
  });

  test('a non-public coming-soon product is neither visible nor purchasable', () => {
    const hidden: Product = { ...syntheticComingSoonProduct, published: false };
    expect(isProductPublic(hidden)).toBe(false);
    expect(isProductPurchasable(hidden)).toBe(false);
  });

  test('the real unpublished lead Gumroad product is preserved exactly', () => {
    const leadBook = products.find((p) => p.id === 'ruck-your-way-out');
    expect(leadBook).toBeDefined();
    expect(leadBook?.published).toBe(false);
    expect(leadBook?.status).toBe('available');
    expect(leadBook?.purchaseLink).toBe('https://ruckingrevolution.gumroad.com/l/ruck-your-way-out');
    // Unpublished: not visible, and therefore not purchasable either,
    // independent of its 'available' status metadata.
    expect(isProductPublic(leadBook!)).toBe(false);
    expect(isProductPurchasable(leadBook!)).toBe(false);
  });
});
