import { renderGameGrid } from "../components/GameCard/renderGames.js";
import { initShell, navigateToSearch } from "../components/shell.js";
import { games } from "../data/games.js";
import { addRecentSearch } from "../utils/discovery.js";
import { applyTranslations, t } from "../utils/i18n.js";
import { initCart } from "../utils/cart.js";
import { getDiscountPrice } from "../utils/price.js";
import { getWishlistIds } from "../utils/wishlist.js";

initShell({
  activeNav: "store",
  showSearch: true,
  onSearchSubmit: (query) => {
    addRecentSearch(query);
    navigateToSearch(query);
  },
});

initCart();
applyTranslations();

const caption = document.getElementById("wishlist-caption");
const grid = document.getElementById("wishlist-grid");
const sortSelect = document.getElementById("wishlist-sort");
const discountOnly = document.getElementById("wishlist-discount-only");

function getEffectivePrice(game) {
  if (game.price === 0) {
    return 0;
  }

  if (!game.discount) {
    return game.price;
  }

  return Number(getDiscountPrice(game.price, game.discount));
}

function getWishlistGames() {
  const wishlistIds = getWishlistIds();
  let items = wishlistIds.map((id) => games.find((game) => game.id === id)).filter(Boolean);

  if (discountOnly.checked) {
    items = items.filter((game) => game.discount > 0);
  }

  switch (sortSelect.value) {
    case "price-low":
      items = items.sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
      break;
    case "price-high":
      items = items.sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
      break;
    case "release-date":
      items = items.sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate));
      break;
    default:
      items = items.sort((a, b) => {
        const scoreA = Number(a.discount > 0) * 10 + a.discount;
        const scoreB = Number(b.discount > 0) * 10 + b.discount;
        return scoreB - scoreA;
      });
  }

  return items;
}

function renderWishlist() {
  const items = getWishlistGames();
  caption.textContent = `${items.length} ${t("results").toLowerCase()}`;
  renderGameGrid(grid, items);
}

[sortSelect, discountOnly].forEach((control) => control.addEventListener("change", renderWishlist));

renderWishlist();
