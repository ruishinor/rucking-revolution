/// <reference types="vitest" />
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { products } from '../src/data/products';

describe('Product review publication boundary', () => {
  test('keeps Ruck Your Way Out non-public while retaining its QA configuration', () => {
    const liveProducts = products.filter((product) => product.published !== false);
    const launchProduct = products.find((product) => product.id === 'ruck-your-way-out');

    expect(launchProduct).toBeDefined();
    expect(launchProduct?.published).toBe(false);
    expect(launchProduct?.priceUSD).toBe(2.99);
    expect(launchProduct?.purchaseLink).toBe('https://ruckingrevolution.gumroad.com/l/ruck-your-way-out');
    expect(launchProduct?.previewImages.map((image) => image.src)).toEqual([
      '/images/products/ruck-your-way-out-fieldnote.svg',
      '/images/products/ruck-your-way-out-companions.svg',
      '/images/products/ruck-your-way-out-weight.svg',
    ]);
    for (const image of launchProduct?.previewImages ?? []) {
      expect(existsSync(join(process.cwd(), 'public', image.src))).toBe(true);
    }
    expect(liveProducts.map((product) => product.id)).not.toContain('ruck-your-way-out');
  });

  test('published products do not use placeholder purchase links or missing local files', () => {
    const publicRoot = join(process.cwd(), 'public');
    const liveProducts = products.filter((product) => product.published !== false);

    for (const product of liveProducts) {
      expect(product.purchaseLink).not.toBe('#');
      for (const file of product.files) {
        if (file.src.startsWith('/')) {
          expect(existsSync(join(publicRoot, file.src))).toBe(true);
        }
      }
    }
  });
});
