import type { CartItem, Product } from '../types.js';
export declare class CartRenderer {
    private readonly cartList;
    private readonly cartTotal;
    constructor();
    renderCartItems(cartItems: CartItem[], products: Product[], total: number): void;
    createCart(cartItem: CartItem, products: Product[]): string;
}
//# sourceMappingURL=cart.renderer.d.ts.map