import {addToCart} from '../data/cart.js';
import {products, loadProductsFetch} from '../data/products.js';
import {updateCartQuantity, initSearchBar} from './shared/amazonHeader.js';

loadProductsFetch().then(() => {
  renderProductsGrid();
}).catch((error) => {
  console.error('Unable to display products.', error);
  document.querySelector('.js-products-grid').innerHTML = `
    <div class="empty-results-message">
      Products could not be loaded. Please try again later.
    </div>
  `;
});

updateCartQuantity();
initSearchBar();

function renderProductsGrid() {
  let productsHTML = '';

  const url = new URL(window.location.href);
  const search = url.searchParams.get('search');

  let filteredProducts = products;

  if (search) {
    const searchText = search.toLowerCase();

    filteredProducts = products.filter((product) => {
      let matchingKeyword = false;

      product.keywords.forEach((keyword) => {
        if (keyword.toLowerCase().includes(searchText)) {
          matchingKeyword = true;
        }
      });

      return matchingKeyword ||
        product.name.toLowerCase().includes(searchText);
    });
  }

  filteredProducts.forEach((product) => {
    productsHTML += `
      <div class="product-container">
        <div class="product-image-container">
          <img class="product-image"
            src="${product.image}" alt="${product.name}">
        </div>

        <div class="product-name limit-text-to-2-lines">
          ${product.name}
        </div>

        <div class="product-rating-container">
          <img class="product-rating-stars"
            src="${product.getStarsUrl()}" alt="${product.rating.stars} stars">
          <div class="product-rating-count link-primary">
            ${product.rating.count}
          </div>
        </div>

        <div class="product-price">
          ${product.getPrice()}
        </div>

        <div class="product-quantity-container">
          <select class="js-quantity-selector-${product.id}">
            <option selected value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="6">6</option>
            <option value="7">7</option>
            <option value="8">8</option>
            <option value="9">9</option>
            <option value="10">10</option>
          </select>
        </div>

        ${product.extraInfoHTML()}

        <div class="product-spacer"></div>

        <div class="added-to-cart js-added-to-cart-${product.id}">
          <img src="images/icons/checkmark.png" alt="">
          Added
        </div>

        <button class="add-to-cart-button button-primary js-add-to-cart"
        data-product-id="${product.id}">
          Add to Cart
        </button>
      </div>
    `;
  });

  if (filteredProducts.length === 0) {
    productsHTML = `
      <div class="empty-results-message">
        No products matched your search.
      </div>
    `;
  }

  document.querySelector('.js-products-grid').innerHTML = productsHTML;

  const addedMessageTimeouts = {};

  document.querySelectorAll('.js-add-to-cart')
    .forEach((button) => {
      button.addEventListener('click', () => {
        const productId = button.dataset.productId;

        const quantitySelector = document.querySelector(
          `.js-quantity-selector-${productId}`
        );
        const quantity = Number(quantitySelector.value);

        addToCart(productId, quantity);
        updateCartQuantity();

        const addedMessage = document.querySelector(
          `.js-added-to-cart-${productId}`
        );
        addedMessage.classList.add('added-to-cart-visible');

        clearTimeout(addedMessageTimeouts[productId]);
        addedMessageTimeouts[productId] = setTimeout(() => {
          addedMessage.classList.remove('added-to-cart-visible');
        }, 2000);
      });
    });
}
