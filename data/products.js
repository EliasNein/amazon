import {formatCurrency} from '../scripts/utils/money.js';

export function getProduct(productId) {
  let matchingProduct;

  products.forEach((product) => {
    if (product.id === productId) {
      matchingProduct = product;
    }
  });

  return matchingProduct;
}

class Product {
  id;
  image;
  name;
  rating;
  priceCents;
  keywords;

  constructor(productDetails) {
    this.id = productDetails.id;
    this.image = productDetails.image;
    this.name = productDetails.name;
    this.rating = productDetails.rating;
    this.priceCents = productDetails.priceCents;
    this.keywords = productDetails.keywords || [];
  }

  getStarsUrl() {
    return `images/ratings/rating-${this.rating.stars * 10}.png`;
  }

  getPrice() {
    return `$${formatCurrency(this.priceCents)}`;
  }

  extraInfoHTML() {
    return '';
  }
}

class Clothing extends Product {
  sizeChartLink;

  constructor(productDetails) {
    super(productDetails);
    this.sizeChartLink = productDetails.sizeChartLink;
  }

  extraInfoHTML() {
    return `
      <a href="${this.sizeChartLink}" target="_blank">
        Size chart
      </a>
    `;
  }
}

export let products = [];

export async function loadProductsFetch() {
  let productsData;

  try {
    const response = await fetch('/api/products');
    if (!response.ok) {
      throw new Error(`Product API request failed with status ${response.status}`);
    }
    productsData = await response.json();
  } catch (apiError) {
    try {
      const response = await fetch(new URL('../backend/products.json', import.meta.url));
      if (!response.ok) {
        throw new Error(`Product data request failed with status ${response.status}`);
      }
      productsData = await response.json();
    } catch (fallbackError) {
      throw new AggregateError(
        [apiError, fallbackError],
        'Unable to load products from the API or the static product data file.'
      );
    }
  }

  if (!Array.isArray(productsData)) {
    throw new TypeError('Product data must be an array.');
  }

  products = productsData.map((productDetails) => {
    if (productDetails.type === 'clothing') {
      return new Clothing(productDetails);
    }
    return new Product(productDetails);
  });
}
