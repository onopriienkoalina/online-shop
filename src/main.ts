import { App } from './app.js';
import { ProductRenderer } from './renderers/product.renderer.js';
import { ProductFilterService } from './services/product-filter.service.js';
import { ProductService } from './services/product.service.js';
import { CartService } from './services/cart.service.js';
import { CartRenderer } from './renderers/cart.renderer.js';
import { CartStorage } from './services/storage.service.js';
import { CartModal } from './cart-modal.js';
import { CartController } from './cart-controller.js';
import type { Product } from './types.js';

async function init(): Promise<void> {
  const cartStorage = new CartStorage();
  const cartService = new CartService(cartStorage);

  const cartModal = new CartModal();
  cartModal.init();

  const cartRenderer = new CartRenderer();

  const productService = new ProductService();  

  let products: Product[];
  
  try {
    products = await productService.getAllFoxes();
  } catch (error) {
    console.error('Failed to load products:', error);
    return;
  }

  const cartController = new CartController(
    cartService,
    cartRenderer,
    products
  );

  cartController.init();

  const isProductPage = document.querySelector('.product__list');

  if (!isProductPage) {
    return;
  }
  
  const productRenderer = new ProductRenderer();
  const productFilterService = new ProductFilterService();

  const app = new App(
    productRenderer,
    products,
    productFilterService,
    cartService,
    cartModal,
    cartController
  );

app.init();
}

init().catch((error) => {
  console.error('Failed to initialize application:', error);
});
