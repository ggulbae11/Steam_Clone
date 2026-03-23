import { initShell, navigateToSearch } from "../components/shell.js";
import { addRecentSearch } from "../utils/discovery.js";
import { applyTranslations, t } from "../utils/i18n.js";
import { getCart } from "../utils/cart.js";
import { getDiscountPrice } from "../utils/price.js";

initShell({
  activeNav: "store",
  showSearch: true,
  onSearchSubmit: (query) => {
    if (query) {
      addRecentSearch(query);
    }
    navigateToSearch(query);
  },
});

applyTranslations();

const cartList = document.getElementById("cart-list");
const totalElement = document.getElementById("cart-total");

let cart = getCart();

function getEffectivePrice(game) {
  if (game.price === 0) {
    return 0;
  }

  if (!game.discount) {
    return game.price;
  }

  return Number(getDiscountPrice(game.price, game.discount));
}

function renderCart() {
  cartList.innerHTML = "";

  let total = 0;

  cart.forEach((game, index) => {
    total += getEffectivePrice(game);

    const item = document.createElement("div");
    item.className = "cart-item";

    item.innerHTML = `
      <img src="${game.image}" class="cart-image" alt="${game.title}">
      <div class="cart-info">
        <div class="cart-title">${game.title}</div>
        <div class="cart-price">$${getEffectivePrice(game).toFixed(2)}</div>
        <button class="remove-btn" type="button">${t("remove")}</button>
      </div>
    `;

    const removeBtn = item.querySelector(".remove-btn");
    removeBtn.addEventListener("click", () => {
      removeItem(index);
    });

    cartList.appendChild(item);
  });

  totalElement.textContent = total.toFixed(2);
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

renderCart();
