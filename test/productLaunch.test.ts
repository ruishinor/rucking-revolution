/// <reference types="vitest" />
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { products } from '../src/data/products';

describe('Gumroad product launch data', () => {
  test('publishes Ruck Your Way Out as the only live checkout product', () => {
    const liveProducts = products.filter((product) => product.published !== false);
    const launchProduct = products.find((product) => product.id === 'ruck-your-way-out');

    expect(launchProduct?.published).toBe(true);
    expect(launchProduct?.priceUSD).toBe(2.99);
    expect(launchProduct?.purchaseLink).toBe('https://ruckingrevolution.gumroad.com/l/ruck-your-way-out');
    expect(liveProducts.map((product) => product.id)).toEqual(['ruck-your-way-out']);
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
