import type { CartItem, Product } from '../types.js';
import { CartStorage } from './storage.service.js';
export declare class CartService {
    private readonly cartStorage;
    private cart;
    constructor(cartStorage: CartStorage);
    addToCart(productId: string): void;
    plusQuantity(productId: string): void;
    minusQuantity(productId: string): void;
    removeFromCart(productId: string): void;
    getTotal(products: Product[]): number;
    getCart(): CartItem[];
}
//# sourceMappingURL=cart.service.d.ts.map