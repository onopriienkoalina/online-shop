import { CartService } from './services/cart.service.js';
import { CartRenderer } from './renderers/cart.renderer.js';
export class CartController {
    constructor(cartService, cartRenderer, products) {
        this.cartService = cartService;
        this.cartRenderer = cartRenderer;
        this.products = products;
        const cartList = document.querySelector('.cart-modal__list');
        if (!cartList) {
            throw new Error('Cart list not found');
        }
        this.cartList = cartList;
    }
    init() {
        this.cartList.addEventListener('click', (event) => {
            const target = event.target;
            const cartItem = target.closest('.cart-modal__item');
            if (!cartItem) {
                return;
            }
            const productId = cartItem.dataset.productId;
            if (!productId) {
                return;
            }
            if (target.closest('[data-cart-minus]')) {
                this.cartService.minusQuantity(productId);
            }
            if (target.closest('[data-cart-plus]')) {
                this.cartService.plusQuantity(productId);
            }
            if (target.closest('[data-cart-remove]')) {
                this.cartService.removeFromCart(productId);
            }
            this.renderCart();
        });
        this.renderCart();
    }
    renderCart() {
        const total = this.cartService.getTotal(this.products);
        this.cartRenderer.renderCartItems(this.cartService.getCart(), this.products, total);
    }
}
//# sourceMappingURL=cart-controller.js.map