# Foxminded Online Store

A responsive online store project built with HTML, CSS, and TypeScript.
The project includes a homepage, product listing page, history page, product filtering, search, price range filter, and a cart modal with localStorage support.

## Pages

- `index.html` — main page
- `product.html` — product listing page
- `history.html` — about/history page

## Features

- Responsive layout for desktop and mobile
- Mobile menu
- Product cards rendered dynamically from JSON
- Search products by name
- Filter products by topic
- Filter products by price range
- Add products to cart
- Increase and decrease product quantity in cart
- Remove products from cart
- Cart total calculation
- Cart data saved in localStorage
- Cart modal available on all pages

## Technologies

- HTML5
- CSS3
- TypeScript
- LocalStorage
- JSON
- Responsive design
- BEM-style class naming

## Project Structure

```txt
project/
├── css/
│   ├── reset.css
│   ├── style.css
│   ├── product.css
│   └── history.css
├── dist/
│   └── compiled JavaScript files
├── img/
│   └── images and icons
├── src/
│   ├── data/
│   │   └── products.json
│   ├── renderers/
│   │   ├── product.renderer.ts
│   │   └── cart.renderer.ts
│   ├── services/
│   │   ├── product.service.ts
│   │   ├── product-filter.service.ts
│   │   ├── cart.service.ts
│   │   └── storage.service.ts
│   ├── app.ts
│   ├── cart-controller.ts
│   ├── cart-modal.ts
│   ├── main.ts
│   └── types.ts
├── index.html
├── product.html
├── history.html
├── package.json
├── tsconfig.json
└── README.md
```

## Installation

Install dependencies:

```bash
npm install
```

Compile TypeScript:

```bash
npx tsc
```

Run TypeScript in watch mode during development:

```bash
npx tsc --watch
```

Open the project with Live Server or another local development server.

## How It Works

Products are stored in `src/data/products.json`.

`ProductService` loads products from JSON.

`ProductRenderer` renders product cards into the product list.

`ProductFilterService` filters products by:

- search text
- selected topic
- selected price

`CartService` manages cart data:

- add product
- increase quantity
- decrease quantity
- remove product
- calculate total

`CartStorage` saves and loads cart data from localStorage.

`CartRenderer` renders cart items and total price.

`CartModal` handles opening and closing the cart modal.

`CartController` handles cart buttons:

- plus
- minus
- remove

## Cart Logic

When a user clicks the Add button, the product is added to the cart.

If the product already exists in the cart, its quantity increases.

Cart data is saved to localStorage, so the cart stays available after page refresh.

## Responsive Design

The layout is adapted for mobile screens:

- mobile header
- burger menu
- one-column product list
- mobile filter buttons
- full-width cart modal
- responsive footer layout

## Development Notes

After changing TypeScript files, run:

```bash
npx tsc
```

or keep watch mode active:

```bash
npx tsc --watch
```

If changes do not appear in the browser, refresh the page with:

```txt
Ctrl + F5
```

## Author

Created as a TypeScript practice project.
