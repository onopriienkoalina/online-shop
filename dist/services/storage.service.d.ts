import type { CartItem } from '../types.js';
export declare class CartStorage {
    private readonly storageKey;
    loadCart(): CartItem[];
    saveCart(cart: CartItem[]): void;
}
//# sourceMappingURL=storage.service.d.ts.map