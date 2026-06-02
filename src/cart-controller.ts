import { CartService } from './services/cart.service.js';
import { CartRenderer } from './renderers/cart.renderer.js';
import type { Product } from './types.js';

export class CartController {
  private readonly cartList: HTMLUListElement;

  constructor(
    private readonly cartService: CartService,
    private readonly cartRenderer: CartRenderer,
    private readonly products: Product[]
  ) {
    const cartList =
      document.querySelector<HTMLUListElement>('.cart-modal__list');

    if (!cartList) {
      throw new Error('Cart list not found');
    }

    this.cartList = cartList;
  }

  public init(): void {
    this.cartList.addEventListener('click', (event) => {
      const target = event.target as HTMLElement;
      const cartItem = target.closest<HTMLLIElement>('.cart-modal__item');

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

  public renderCart(): void {
    const total = this.cartService.getTotal(this.products);

    this.cartRenderer.renderCartItems(
      this.cartService.getCart(),
      this.products,
      total
    );
  }
}
