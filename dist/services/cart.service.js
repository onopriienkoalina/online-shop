import { CartStorage } from './storage.service.js';
export class CartService {
    constructor(cartStorage) {
        this.cartStorage = cartStorage;
        this.cart = [];
        this.cart = this.cartStorage.loadCart();
    }
    addToCart(productId) {
        const existingItem = this.cart.find((item) => item.productId === productId);
        if (existingItem) {
            existingItem.quantity += 1;
        }
        else {
            this.cart.push({
                productId,
                quantity: 1,
            });
        }
        this.cartStorage.saveCart(this.cart);
    }
    plusQuantity(productId) {
        this.addToCart(productId);
    }
    minusQuantity(productId) {
        const existingItem = this.cart.find((item) => item.productId === productId);
        if (!existingItem) {
            return;
        }
        if (existingItem.quantity === 1) {
            return;
        }
        existingItem.quantity -= 1;
        this.cartStorage.saveCart(this.cart);
    }
    removeFromCart(productId) {
        this.cart = this.cart.filter((item) => item.productId !== productId);
        this.cartStorage.saveCart(this.cart);
    }
    getTotal(products) {
        return this.cart.reduce((total, cartItem) => {
            const product = products.find((product) => product.id === cartItem.productId);
            if (!product) {
                return total;
            }
            return total + product.price * cartItem.quantity;
        }, 0);
    }
    getCart() {
        return this.cart;
    }
}
//# sourceMappingURL=cart.service.js.map