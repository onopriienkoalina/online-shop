export class CartRenderer {
    constructor() {
        const cartList = document.querySelector('.cart-modal__list');
        const cartTotal = document.querySelector('.cart-modal__total-price');
        if (!cartList || !cartTotal) {
            throw new Error('Cart lst not found');
        }
        this.cartList = cartList;
        this.cartTotal = cartTotal;
    }
    renderCartItems(cartItems, products, total) {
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
    createCart(cartItem, products) {
        const product = products.find((product) => product.id === cartItem.productId);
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
//# sourceMappingURL=cart.renderer.js.map