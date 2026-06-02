import type { CartItem, Product } from '../types.js';

export class CartRenderer {
  private readonly cartList: HTMLUListElement;
  private readonly cartTotal: HTMLSpanElement;

  constructor() {
    const cartList =
      document.querySelector<HTMLUListElement>('.cart-modal__list');
    const cartTotal = document.querySelector<HTMLSpanElement>(
      '.cart-modal__total-price'
    );

    if (!cartList || !cartTotal) {
      throw new Error('Cart lst not found');
    }

    this.cartList = cartList;
    this.cartTotal = cartTotal;
  }
  public renderCartItems(
    cartItems: CartItem[],
    products: Product[],
    total: number
  ): void {
    if (cartItems.length === 0) {
      this.cartList.innerHTML = '<p>Your cart is empty</p>';
      this.cartTotal.textContent = '$0.00';
      return;
    }
    this.cartList.innerHTML = cartItems
      .map((cartItem) => this.createCart(cartItem, products))
      .join('');

    this.cartTotal.textContent = `$${total.toFixed(2)}`;
  }
  public createCart(cartItem: CartItem, products: Product[]): string {
    const product = products.find(
      (product) => product.id === cartItem.productId
    );

    if (!product) {
      return '';
    }
    return `
        <li class="cart-modal__item" data-product-id="${product.id}">
        <div class="cart-modal__info">
        <img src="${product.image}" alt="${product.name}" class="cart-modal__image">
        <div class="cart-modal__info-text">      
          <h3 class="cart-modal__item-title">${product.name}</h3>
          <p class="cart-modal__item-price">$${product.price.toFixed(2)}</p>
        </div>
        </div>
        <div class="modal__buttons-container">
        <div class="cart-modal__quantity">
          <button type="button" class="cart-modal__quantity-btn" data-cart-minus ${cartItem.quantity === 1 ? 'disabled' : ''}>-</button>
          <span class="cart-modal__quantity-value">${cartItem.quantity}</span>
          <button type="button" class="cart-modal__quantity-btn cart-modal__quantity-btn--plus" data-cart-plus>+</button>
        </div>
        <button type="button" class="cart-modal__remove" data-cart-remove>Remove<img src="./img/close-circle.svg" alt="remove item" class="cart-modal__remove-image"></img></button>
      </div>
      </li>
        `;
  }
}
