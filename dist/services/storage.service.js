export class CartStorage {
    constructor() {
        this.storageKey = 'items';
    }
    loadCart() {
        const cartFromStorage = localStorage.getItem(this.storageKey);
        if (!cartFromStorage) {
            return [];
        }
        try {
            return JSON.parse(cartFromStorage);
        }
        catch {
            localStorage.removeItem(this.storageKey);
            return [];
        }
    }
    saveCart(cart) {
        localStorage.setItem(this.storageKey, JSON.stringify(cart));
    }
}
//# sourceMappingURL=storage.service.js.map