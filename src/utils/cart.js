import { apiPost, apiDelete, getToken } from "./api.js";

const CART_KEY = "steam_clone_cart";

function readCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) ?? [];
  } catch {
    return [];
  }
}

export function getCart() {
  return readCart();
}

export function getCartIds() {
  return readCart().map((item) => item.id ?? item);
}

export function addToCart(game) {
  const cart = readCart();
  if (cart.some((item) => (item.id ?? item) === game.id)) return;
  cart.push(game);
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
  if (getToken()) apiPost(`/api/user/cart/${game.id}`).catch(() => {});
}

export function removeFromCart(gameId) {
  const cart = readCart().filter((item) => (item.id ?? item) !== gameId);
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
  if (getToken()) apiDelete(`/api/user/cart/${gameId}`).catch(() => {});
}

export function updateCartCount() {
  const el = document.getElementById("cart-count");
  if (el) el.textContent = readCart().length;
}

export function initCart() {
  updateCartCount();
}
