import type { Product, Topic } from './types.js';
import { ProductRenderer } from './renderers/product.renderer.js';
import { ProductFilterService } from './services/product-filter.service.js';
import { CartService } from './services/cart.service.js';
import { CartModal } from './cart-modal.js';
import { CartController } from './cart-controller.js';

export class App {
  private allProducts: Product[] = [];
  private searchText: string = '';
  private selectedTopic: Topic = 'all';
  private rangePrice: number = 200;

  private readonly searchInput: HTMLInputElement;
  private readonly sortButtons: NodeListOf<HTMLButtonElement>;
  private readonly rangePriceInput: HTMLInputElement;
  private readonly rangePriceValue: HTMLSpanElement;
  private readonly productList: HTMLUListElement;
  private showAllProducts = false;
  private readonly allFoxesButton: HTMLButtonElement;

  constructor(
    private readonly productRenderer: ProductRenderer,
    products: Product[],
    private readonly productFilterService: ProductFilterService,
    private readonly cartService: CartService,
    private readonly cartModal: CartModal,
    private readonly cartController: CartController
  ) {
    const searchInput =
      document.querySelector<HTMLInputElement>('.search__input');
    const sort = document.querySelector<HTMLDivElement>('.filter__sort');
    const sortButtons =
      document.querySelectorAll<HTMLButtonElement>('.filter__button');
    const rangePriceInput =
      document.querySelector<HTMLInputElement>('.range__input');
    const rangePriceValue =
      document.querySelector<HTMLSpanElement>('.range__value');
    const productList =
      document.querySelector<HTMLUListElement>('.product__list');
    const allFoxesButton =
      document.querySelector<HTMLButtonElement>('.all__button');
    if (
      !searchInput ||
      !sort ||
      sortButtons.length === 0 ||
      !rangePriceInput ||
      !rangePriceValue ||
      !productList ||
      !allFoxesButton
    ) {
      throw new Error('app elements not found');
    }

    this.searchInput = searchInput;
    this.sortButtons = sortButtons;
    this.rangePriceInput = rangePriceInput;
    this.rangePriceValue = rangePriceValue;
    this.productList = productList;
    this.allFoxesButton = allFoxesButton;
    this.allProducts = products;
  }

  public init(): void {
    this.addEventListeners();
    this.updateRangeValue();
    this.updateProducts();
    this.cartController.renderCart();
  }

  private addEventListeners(): void {
    this.searchInput.addEventListener('input', () => {
      this.searchText = this.searchInput.value;
      this.updateProducts();
    });

    this.sortButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const topic = button.dataset.topic as Topic | undefined;

        if (!topic) {
          return;
        }

        this.selectedTopic = topic;
        this.updateProducts();
      });
    });

    this.rangePriceInput.addEventListener('input', () => {
      this.updateRangeValue();
      this.updateProducts();
    });

    this.productList.addEventListener('click', (event) => {
      const target = event.target as HTMLElement;

      const addButton = target.closest<HTMLButtonElement>('.product__item-add');

      if (!addButton) {
        return;
      }

      const productId = addButton.dataset.productId;

      if (!productId) {
        return;
      }
      this.cartService.addToCart(productId);
      this.cartController.renderCart();
      this.cartModal.openCart();
    });
    this.allFoxesButton.addEventListener('click', () => {
      this.showAllProducts = true;
      this.updateProducts();
    });
  }

  private updateRangeProgress(): void {
    const min = Number(this.rangePriceInput.min);
    const max = Number(this.rangePriceInput.max);
    const value = Number(this.rangePriceInput.value);

    const progress = ((value - min) / (max - min)) * 100;

    this.rangePriceInput.style.setProperty('--progress', `${progress}%`);
  }

  private updateRangeValue(): void {
    this.rangePrice = Number(this.rangePriceInput.value);
    this.rangePriceValue.textContent = `Value: $${this.rangePrice}`;
    this.updateRangeProgress();
  }

  private updateProducts() {
    const filteredProducts = this.productFilterService.filterFoxes(
      this.allProducts,
      this.searchText,
      this.selectedTopic,
      this.rangePrice
    );

    const isMobile = window.matchMedia('(max-width: 600px)').matches;
    const productsToRender =
      isMobile && !this.showAllProducts
        ? filteredProducts.slice(0, 4)
        : filteredProducts;

    this.productRenderer.renderFoxes(productsToRender);
  }
}
