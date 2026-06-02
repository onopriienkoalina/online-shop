export class CartModal {
  private readonly cartButtons: NodeListOf<HTMLElement>;
  private readonly closeCartButtons: NodeListOf<HTMLElement>;
  private readonly cartModal: HTMLDivElement;

  constructor() {
    const cartButtons =
      document.querySelectorAll<HTMLElement>('[data-cart-open]');
    const closeCartButtons =
      document.querySelectorAll<HTMLElement>('.cart-modal__close');
    const cartModal = document.querySelector<HTMLDivElement>('.cart-modal');
    if (cartButtons.length === 0 || !cartModal) {
      throw new Error('Cart elements not found');
    }

    this.cartButtons = cartButtons;
    this.closeCartButtons = closeCartButtons;
    this.cartModal = cartModal;
  }

  public init(): void {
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

  public openCart(): void {
    this.cartModal.classList.add('is-open');
    document.body.classList.add('modal-open');
  }
  
  public closeCart(): void {
    this.cartModal.classList.remove('is-open');
    document.body.classList.remove('modal-open');
  }
}
