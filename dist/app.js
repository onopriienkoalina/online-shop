import { ProductRenderer } from './renderers/product.renderer.js';
import { ProductFilterService } from './services/product-filter.service.js';
import { CartService } from './services/cart.service.js';
import { CartModal } from './cart-modal.js';
import { CartController } from './cart-controller.js';
export class App {
    constructor(productRenderer, products, productFilterService, cartService, cartModal, cartController) {
        this.productRenderer = productRenderer;
        this.productFilterService = productFilterService;
        this.cartService = cartService;
        this.cartModal = cartModal;
        this.cartController = cartController;
        this.allProducts = [];
        this.searchText = '';
        this.selectedTopic = 'all';
        this.rangePrice = 200;
        this.showAllProducts = false;
        const searchInput = document.querySelector('.search__input');
        const sort = document.querySelector('.filter__sort');
        const sortButtons = document.querySelectorAll('.filter__button');
        const rangePriceInput = document.querySelector('.range__input');
        const rangePriceValue = document.querySelector('.range__value');
        const productList = document.querySelector('.product__list');
        const allFoxesButton = document.querySelector('.all__button');
        if (!searchInput ||
            !sort ||
            sortButtons.length === 0 ||
            !rangePriceInput ||
            !rangePriceValue ||
            !productList ||
            !allFoxesButton) {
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
    init() {
        this.addEventListeners();
        this.updateRangeValue();
        this.updateProducts();
        this.cartController.renderCart();
    }
    addEventListeners() {
        this.searchInput.addEventListener('input', () => {
            this.searchText = this.searchInput.value;
            this.updateProducts();
        });
        this.sortButtons.forEach((button) => {
            button.addEventListener('click', () => {
                const topic = button.dataset.topic;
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
            const target = event.target;
            const addButton = target.closest('.product__item-add');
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
    updateRangeProgress() {
        const min = Number(this.rangePriceInput.min);
        const max = Number(this.rangePriceInput.max);
        const value = Number(this.rangePriceInput.value);
        const progress = ((value - min) / (max - min)) * 100;
        this.rangePriceInput.style.setProperty('--progress', `${progress}%`);
    }
    updateRangeValue() {
        this.rangePrice = Number(this.rangePriceInput.value);
        this.rangePriceValue.textContent = `Value: $${this.rangePrice}`;
        this.updateRangeProgress();
    }
    updateProducts() {
        const filteredProducts = this.productFilterService.filterFoxes(this.allProducts, this.searchText, this.selectedTopic, this.rangePrice);
        const isMobile = window.matchMedia('(max-width: 600px)').matches;
        const productsToRender = isMobile && !this.showAllProducts
            ? filteredProducts.slice(0, 4)
            : filteredProducts;
        this.productRenderer.renderFoxes(productsToRender);
    }
}
//# sourceMappingURL=app.js.map