import { renderCompactList } from "../components/GameCard/renderGames.js";
import { initShell, navigateToSearch } from "../components/shell.js";
import { games } from "../data/games.js";
import { addRecentSearch, getHiddenGameIds, hideGame } from "../utils/discovery.js";
import { applyTranslations, localizeGameLongDescription, localizeReview, localizeTags, t } from "../utils/i18n.js";
import { initCart } from "../utils/cart.js";
import { getDiscountPrice } from "../utils/price.js";
import { isWishlisted, toggleWishlist, getWishlistIds } from "../utils/wishlist.js";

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

const queueCard = document.getElementById("queue-card");
const queueProgress = document.getElementById("queue-progress");
const queueWishlist = document.getElementById("queue-wishlist");

let queueIndex = 0;

function getQueueGames() {
  const hiddenIds = getHiddenGameIds();
  return games.filter((game) => !hiddenIds.includes(game.id)).slice(0, 12);
}

function formatPrice(game) {
  if (game.price === 0) {
    return t("free_to_play");
  }

  if (!game.discount) {
    return `$${game.price.toFixed(2)}`;
  }

  return `$${getDiscountPrice(game.price, game.discount)} / -${game.discount}%`;
}

function renderWishlistPreview() {
  const wishlistGames = getWishlistIds()
    .map((id) => games.find((game) => game.id === id))
    .filter(Boolean)
    .slice(0, 4);

  renderCompactList(queueWishlist, wishlistGames);
}

function renderQueue() {
  const queueGames = getQueueGames();
  const current = queueGames[queueIndex % Math.max(queueGames.length, 1)];

  if (!current) {
    queueCard.innerHTML = `
      <h2>${t("discovery_queue")}</h2>
      <p>${t("recently_viewed_caption")}</p>
    `;
    queueProgress.innerHTML = `<strong>0</strong><span>${t("recent_searches_empty")}</span>`;
    renderWishlistPreview();
    return;
  }

  const wishlisted = isWishlisted(current.id);

  queueCard.innerHTML = `
    <img src="${current.heroImage || current.image}" alt="${current.title}" />
    <p class="section-kicker">${t("recommended_for_you")}</p>
    <h2>${current.title}</h2>
    <p>${localizeGameLongDescription(current)}</p>
    <div class="queue-tags">
      ${localizeTags(current.tags).map((tag) => `<span class="queue-tag">${tag}</span>`).join("")}
    </div>
    <p><strong>${formatPrice(current)}</strong> · ${localizeReview(current.reviewSummary)}</p>
    <div class="queue-actions">
      <a class="view-link" href="/game.html?id=${current.id}">${t("view_details")}</a>
      <button id="queue-next" class="subtle-action" type="button">${t("discovery_queue")}</button>
      <button id="queue-hide" class="subtle-action" type="button">${t("hide")}</button>
      <button id="queue-wishlist-btn" class="wishlist-btn ${wishlisted ? "is-active" : ""}" type="button">
        ${wishlisted ? t("wishlisted") : t("add_to_wishlist")}
      </button>
    </div>
  `;

  queueProgress.innerHTML = `
    <strong>${queueIndex + 1} / ${queueGames.length}</strong>
    <span>${queueGames.length - queueIndex - 1} ${t("results").toLowerCase()}</span>
  `;

  document.getElementById("queue-next").addEventListener("click", () => {
    queueIndex = (queueIndex + 1) % queueGames.length;
    renderQueue();
  });

  document.getElementById("queue-hide").addEventListener("click", () => {
    hideGame(current.id);
    renderQueue();
  });

  document.getElementById("queue-wishlist-btn").addEventListener("click", () => {
    toggleWishlist(current.id);
    renderQueue();
  });

  renderWishlistPreview();
}

renderQueue();
