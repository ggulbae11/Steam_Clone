let cart = JSON.parse(localStorage.getItem("cart")) || [];

export function addToCart(game) {
  const exists = cart.some((item) => item.id === game.id);

  if (exists) {
    alert("This game is already in your cart.");
    return;
  }

  cart.push(game);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

export function getCart() {
  return cart;
}

export function updateCartCount() {
  const countElement = document.getElementById("cart-count");

  if (countElement) {
    countElement.textContent = cart.length;
  }
}

export function initCart() {
  updateCartCount();
}
