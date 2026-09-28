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

  test('produces no Offer at all: a disabled-ordering UI cannot make a genuine PreOrder claim', () => {
    const offer = buildProductOffer(syntheticComingSoonProduct, 29, 'EUR');
    expect(offer).toBeUndefined();
  });

  test('a purchasable product still gets an InStock Offer with its real checkout URL', () => {
    const purchasable: Product = { ...syntheticComingSoonProduct, status: 'available' };
    const offer = buildProductOffer(purchasable, 29, 'EUR');
    expect(offer).toBeDefined();
    expect(offer?.availability).toBe('https://schema.org/InStock');
    expect(offer?.url).toBe(purchasable.purchaseLink);
  });

  test('a public legacy product with no status stays visible but fails closed for purchasing', () => {
    const legacyWithoutStatus: Product = { ...syntheticComingSoonProduct };
    delete legacyWithoutStatus.status;

    expect(isProductPublic(legacyWithoutStatus)).toBe(true);
    expect(isProductPurchasable(legacyWithoutStatus)).toBe(false);
    expect(buildProductOffer(legacyWithoutStatus, 29, 'EUR')).toBeUndefined();
    expect(buildNewsletterProductCtaTargets([legacyWithoutStatus])[0].eligible).toBe(false);
  });

  test('a runtime Product with no explicit publication decision fails closed everywhere', () => {
    const { published: _published, ...withoutPublished } = {
      ...syntheticComingSoonProduct,
      status: 'available' as const,
    };
    const runtimeWithoutPublished = withoutPublished as unknown as Product;

    expect(isProductPublic(runtimeWithoutPublished)).toBe(false);
    expect(isProductPurchasable(runtimeWithoutPublished)).toBe(false);
    expect(buildProductOffer(runtimeWithoutPublished, 29, 'EUR')).toBeUndefined();
    expect(isPublishedProduct(runtimeWithoutPublished)).toBe(false);
    expect(buildNewsletterProductCtaTargets([runtimeWithoutPublished])[0].eligible).toBe(false);

    const candidates = buildNewsletterCandidates({
      articles,
      workouts,
      products: [runtimeWithoutPublished],
      aarEntries,
      events,
      fieldNotes,
    });
    expect(candidates.some((c) => c.id === `product:${runtimeWithoutPublished.id}`)).toBe(false);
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

  test('a non-public coming-soon product is neither visible nor purchasable, and gets no Offer', () => {
    const hidden: Product = { ...syntheticComingSoonProduct, published: false };
    expect(isProductPublic(hidden)).toBe(false);
    expect(isProductPurchasable(hidden)).toBe(false);
    expect(buildProductOffer(hidden, 29, 'EUR')).toBeUndefined();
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
    expect(buildProductOffer(leadBook!, leadBook!.priceEUR, 'EUR')).toBeUndefined();
  });
});
