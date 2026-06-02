import type { CartItem } from '../types.js';

export class CartStorage {
  private readonly storageKey = 'items';

  public loadCart(): CartItem[] {
    const cartFromStorage = localStorage.getItem(this.storageKey);
    if (!cartFromStorage) {
      return [];
    }
    try {
      return JSON.parse(cartFromStorage) as CartItem[];
    } catch {
      localStorage.removeItem(this.storageKey);
      return [];
    }
  }

  public saveCart(cart: CartItem[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(cart));
  }
}
