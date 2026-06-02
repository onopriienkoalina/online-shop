import type { Product } from './types.js';
import { ProductRenderer } from './renderers/product.renderer.js';
import { ProductFilterService } from './services/product-filter.service.js';
import { CartService } from './services/cart.service.js';
import { CartModal } from './cart-modal.js';
import { CartController } from './cart-controller.js';
export declare class App {
    private readonly productRenderer;
    private readonly productFilterService;
    private readonly cartService;
    private readonly cartModal;
    private readonly cartController;
    private allProducts;
    private searchText;
    private selectedTopic;
    private rangePrice;
    private readonly searchInput;
    private readonly sortButtons;
    private readonly rangePriceInput;
    private readonly rangePriceValue;
    private readonly productList;
    private showAllProducts;
    private readonly allFoxesButton;
    constructor(productRenderer: ProductRenderer, products: Product[], productFilterService: ProductFilterService, cartService: CartService, cartModal: CartModal, cartController: CartController);
    init(): void;
    private addEventListeners;
    private updateRangeProgress;
    private updateRangeValue;
    private updateProducts;
}
//# sourceMappingURL=app.d.ts.map