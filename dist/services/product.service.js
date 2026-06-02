export class ProductService {
    async getAllFoxes() {
        const response = await fetch('./src/data/products.json');
        if (!response.ok) {
            throw new Error('Foxes not found');
        }
        const products = await response.json();
        return products;
    }
}
//# sourceMappingURL=product.service.js.map
