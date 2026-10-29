import {calculateCartQuantity} from '../../data/cart.js';

export function updateCartQuantity() {
  document.querySelector('.js-cart-quantity')
    .innerHTML = calculateCartQuantity();
}

export function initSearchBar() {
  const searchBar = document.querySelector('.js-search-bar');

  const url = new URL(window.location.href);
  searchBar.value = url.searchParams.get('search') || '';

  document.querySelector('.js-search-button')
    .addEventListener('click', () => {
      search();
    });

  searchBar.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      search();
    }
  });
}

function search() {
  const searchText = document.querySelector('.js-search-bar').value.trim();

  if (searchText === '') {
    window.location.href = 'amazon.html';
    return;
  }

  window.location.href = `amazon.html?search=${encodeURIComponent(searchText)}`;
}
