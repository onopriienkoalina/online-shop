import type { Product } from '../types.js';

export class ProductService {
  public async getAllFoxes(): Promise<Product[]> {
    const response = await fetch('../src/data/products.json');

    if (!response.ok) {
      throw new Error('Foxes not found');
    }

    const products: Product[] = await response.json();

    return products;
  }
}
