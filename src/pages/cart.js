import { initShell, navigateToSearch } from "../components/shell.js";
import { addRecentSearch } from "../utils/discovery.js";
import { applyTranslations, t } from "../utils/i18n.js";
import { getCart, removeFromCart, initCart } from "../utils/cart.js";
import { getDiscountPrice } from "../utils/price.js";

initShell({
  activeNav: "store",
  showSearch: true,
  onSearchSubmit: (query) => {
    if (query) addRecentSearch(query);
    navigateToSearch(query);
  },
});

initCart();
applyTranslations();

const cartList = document.getElementById("cart-list");
const totalElement = document.getElementById("cart-total");

function getEffectivePrice(game) {
  if (game.price === 0) return 0;
  if (!game.discount) return game.price;
  return Number(getDiscountPrice(game.price, game.discount));
}

function renderCart() {
  const cart = getCart();
  cartList.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartList.innerHTML = `<p style="color:#8ba2b6;padding:24px 0;">${t("cart_title")} 비어 있습니다.</p>`;
    totalElement.textContent = "0.00";
    return;
  }

  cart.forEach((game) => {
    total += getEffectivePrice(game);
    const item = document.createElement("div");
    item.className = "cart-item";
    item.innerHTML = `
      <img src="${game.image}" class="cart-image" alt="${game.title}">
      <div class="cart-info">
        <div class="cart-title">${game.title}</div>
        <div class="cart-price">$${getEffectivePrice(game).toFixed(2)}</div>
        <button class="remove-btn" data-id="${game.id}" type="button">${t("remove")}</button>
      </div>
    `;
    item.querySelector(".remove-btn").addEventListener("click", () => {
      removeFromCart(game.id);
      renderCart();
    });
    cartList.appendChild(item);
  });

  totalElement.textContent = total.toFixed(2);
}

renderCart();
