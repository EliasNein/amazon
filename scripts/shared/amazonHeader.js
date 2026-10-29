import {calculateCartQuantity} from '../../data/cart.js';

export function updateCartQuantity() {
  document.querySelector('.js-cart-quantity')
    .innerHTML = calculateCartQuantity();
}
