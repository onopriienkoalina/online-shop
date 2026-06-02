export class CartModal {
    constructor() {
        const cartButtons = document.querySelectorAll('[data-cart-open]');
        const closeCartButtons = document.querySelectorAll('.cart-modal__close');
        const cartModal = document.querySelector('.cart-modal');
        if (cartButtons.length === 0 || !cartModal) {
            throw new Error('Cart elements not found');
        }
        this.cartButtons = cartButtons;
        this.closeCartButtons = closeCartButtons;
        this.cartModal = cartModal;
    }
    init() {
        this.cartButtons.forEach((button) => {
            button.addEventListener('click', (event) => {
                event.preventDefault();
                event.stopPropagation();
                this.openCart();
            });
        });
        this.closeCartButtons.forEach((button) => {
            button.addEventListener('click', () => {
                this.closeCart();
            });
        });
    }
    openCart() {
        this.cartModal.classList.add('is-open');
        document.body.classList.add('modal-open');
    }
    closeCart() {
        this.cartModal.classList.remove('is-open');
        document.body.classList.remove('modal-open');
    }
}
//# sourceMappingURL=cart-modal.js.map