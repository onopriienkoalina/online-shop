import type { Product, Topic } from '../types.js';

export class ProductFilterService {
  public filterFoxes(
    products: Product[],
    searchText: string,
    topic: Topic,
    maxPrice: number
  ): Product[] {
    const normalizedText = searchText.trim().toLowerCase();

    const filteredFoxes = products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(normalizedText);

      const matchesTopic = topic === 'all' || product.species === topic;

      const matchesPrice = product.price <= maxPrice;

      return matchesSearch && matchesTopic && matchesPrice;
    });

    return filteredFoxes;
  }
}
