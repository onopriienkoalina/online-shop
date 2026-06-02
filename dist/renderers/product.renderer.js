export class ProductRenderer {
    constructor() {
        const productList = document.querySelector('.product__list');
        if (!productList) {
            throw new Error('Foxes not found');
        }
        this.productList = productList;
    }
    renderFoxes(foxes) {
        if (foxes.length === 0) {
            this.productList.innerHTML = '<p>No foxes found</p>';
            return;
        }
        this.productList.innerHTML = foxes
            .map((fox) => this.createFoxCard(fox))
            .join('');
    }
    createFoxCard(fox) {
        return `
      <li class="product__item">
              <div class="product__item-image-container">
                <img src="${fox.image}" alt="Product image" class="product__image">
              </div>
              <div class="product__item-text-container">
              <h2 class="product__item-title">${fox.name}</h2>
              <p class="product__item-price">$${fox.price.toFixed(2)}</p>
              <img src="${fox.raiting}" alt="Rating" class="product__item-rating">
              <span class="product__item-species">${fox.species}</span>
              </div>
              <div class="product__item-add-container">
              <button type="button" class="product__item-add" data-product-id="${fox.id}"><span class="product__item-add-icon">+</span>Add</button>
              </div>
            </li>
    `;
    }
}
//# sourceMappingURL=product.renderer.js.map