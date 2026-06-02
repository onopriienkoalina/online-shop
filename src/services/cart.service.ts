import type { CartItem, Product } from '../types.js';
import { CartStorage } from './storage.service.js';

export class CartService {
  private cart: CartItem[] = [];

  constructor(private readonly cartStorage: CartStorage) {
    this.cart = this.cartStorage.loadCart();
  }

  public addToCart(productId: string): void {
    const existingItem = this.cart.find((item) => item.productId === productId);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.cart.push({
        productId,
        quantity: 1,
      });
    }
    this.cartStorage.saveCart(this.cart);
  }

  public plusQuantity(productId: string): void {
    this.addToCart(productId);
  }

  public minusQuantity(productId: string): void {
    const existingItem = this.cart.find((item) => item.productId === productId);
    if (!existingItem) {
      return;
    }
    if (existingItem.quantity === 1) {
      return;
    }
    existingItem.quantity -= 1;
    this.cartStorage.saveCart(this.cart);
  }

  public removeFromCart(productId: string): void {
    this.cart = this.cart.filter((item) => item.productId !== productId);
    this.cartStorage.saveCart(this.cart);
  }

  getTotal(products: Product[]): number {
    return this.cart.reduce((total, cartItem) => {
      const product = products.find(
        (product) => product.id === cartItem.productId
      );

      if (!product) {
        return total;
      }
      return total + product.price * cartItem.quantity;
    }, 0);
  }

  public getCart(): CartItem[] {
    return this.cart;
  }
}
