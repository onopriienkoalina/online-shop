export class ProductFilterService {
    filterFoxes(products, searchText, topic, maxPrice) {
        const normalizedText = searchText.trim().toLowerCase();
        const filteredFoxes = products.filter((product) => {
            const matchesSearch = product.name.toLowerCase().includes(normalizedText);
            const matchesTopic = topic === 'all' || product.species === topic;
            const matchesPrice = product.price <= maxPrice;
            return matchesSearch && matchesTopic && matchesPrice;
        });
        return filteredFoxes;
    }
}
//# sourceMappingURL=product-filter.service.js.map