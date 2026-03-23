const WISHLIST_KEY = "steam_clone_wishlist";

function readWishlist() {
  const raw = localStorage.getItem(WISHLIST_KEY);

  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw);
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
  return getWishlistIds().includes(gameId);
}

export function addToWishlist(gameId) {
  const current = getWishlistIds();

  if (current.includes(gameId)) {
    return current;
  }

  const next = [...current, gameId];
  writeWishlist(next);
  return next;
}

export function removeFromWishlist(gameId) {
  const next = getWishlistIds().filter((id) => id !== gameId);
  writeWishlist(next);
  return next;
}

export function toggleWishlist(gameId) {
  if (isWishlisted(gameId)) {
    return {
      ids: removeFromWishlist(gameId),
      isWishlisted: false,
    };
  }

  return {
    ids: addToWishlist(gameId),
    isWishlisted: true,
  };
}
