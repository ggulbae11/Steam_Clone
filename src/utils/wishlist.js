import { apiPost, getToken } from "./api.js";

const WISHLIST_KEY = "steam_clone_wishlist";

function readWishlist() {
  try {
    const parsed = JSON.parse(localStorage.getItem(WISHLIST_KEY));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeWishlist(ids) {
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(ids));
}

export function getWishlistIds() {
  return readWishlist();
}

export function isWishlisted(gameId) {
  return readWishlist().includes(gameId);
}

export function toggleWishlist(gameId) {
  const current = readWishlist();
  const isIn = current.includes(gameId);
  writeWishlist(isIn ? current.filter((id) => id !== gameId) : [...current, gameId]);
  if (getToken()) apiPost(`/api/user/wishlist/${gameId}`).catch(() => {});
  return { isWishlisted: !isIn };
}
