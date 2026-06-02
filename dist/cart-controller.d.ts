import { CartService } from './services/cart.service.js';
import { CartRenderer } from './renderers/cart.renderer.js';
import type { Product } from './types.js';
export declare class CartController {
    private readonly cartService;
    private readonly cartRenderer;
    private readonly products;
    private readonly cartList;
    constructor(cartService: CartService, cartRenderer: CartRenderer, products: Product[]);
    init(): void;
    renderCart(): void;
}
//# sourceMappingURL=cart-controller.d.ts.map