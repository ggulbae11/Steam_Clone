import { addToCart } from "../../utils/cart.js";
import {
  localizeCategory,
  localizeGameShortDescription,
  localizeReview,
  localizeTags,
  t,
} from "../../utils/i18n.js";
import { getDiscountPrice } from "../../utils/price.js";
import { isWishlisted, toggleWishlist } from "../../utils/wishlist.js";

const preview = document.getElementById("preview");
const previewImg = document.getElementById("preview-img");
const previewTitle = document.getElementById("preview-title");
const previewTags = document.getElementById("preview-tags");
const previewDesc = document.getElementById("preview-desc");

function formatPrice(game) {
  if (game.price === 0) {
    return `<span class="final-price">${t("free_to_play")}</span>`;
  }

  if (!game.discount) {
    return `<span class="final-price">$${game.price.toFixed(2)}</span>`;
  }

  return `
    <div class="discount">
      <span class="discount-percent">-${game.discount}%</span>
      <span class="original-price">$${game.price.toFixed(2)}</span>
      <span class="final-price">$${getDiscountPrice(game.price, game.discount)}</span>
    </div>
  `;
}

function showPreview(event, game) {
  if (!preview) {
    return;
  }

  preview.style.display = "grid";
  preview.style.left = `${event.pageX + 20}px`;
  preview.style.top = `${event.pageY + 20}px`;
  previewImg.src = game.image;
  previewTitle.textContent = game.title;
  previewTags.innerHTML = localizeTags(game.tags).map((tag) => `<span>${tag}</span>`).join("");
  previewDesc.textContent = localizeGameShortDescription(game);
}

function hidePreview() {
  if (preview) {
    preview.style.display = "none";
  }
}

function createWishlistButton(game, onWishlistChange) {
  const active = isWishlisted(game.id);
  const button = document.createElement("button");
  button.type = "button";
  button.className = `wishlist-btn ${active ? "is-active" : ""}`;
  button.textContent = active ? t("wishlisted") : t("add_to_wishlist");
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    const result = toggleWishlist(game.id);
    button.classList.toggle("is-active", result.isWishlisted);
    button.textContent = result.isWishlisted ? t("wishlisted") : t("add_to_wishlist");
    onWishlistChange?.(game, result.isWishlisted);
  });
  return button;
}

export function createGameCard(game, variant = "default", options = {}) {
  const { onHide, onWishlistChange } = options;
  const card = document.createElement("article");
  card.className = `game-card game-card-${variant}`;

  card.innerHTML = `
    <img src="${game.image}" alt="${game.title}" />
    <div class="game-info">
      <div class="game-card-topline">
        <span class="game-category">${localizeCategory(game.category)}</span>
        <span class="game-review">${localizeReview(game.reviewSummary)}</span>
      </div>
      <h4 class="game-title">${game.title}</h4>
      <p class="game-summary">${localizeGameShortDescription(game)}</p>
      <div class="game-price">${formatPrice(game)}</div>
      <div class="game-card-actions">
        <a class="view-link" href="/game.html?id=${game.id}">${t("view_details")}</a>
        <div class="game-card-buttons">
          ${onHide ? `<button class="hide-game-btn" type="button">${t("hide")}</button>` : ""}
          <button class="add-cart">${t("add_to_cart")}</button>
        </div>
      </div>
    </div>
  `;

  const actionGroup = card.querySelector(".game-card-buttons");
  actionGroup.prepend(createWishlistButton(game, onWishlistChange));

  card.addEventListener("click", (event) => {
    if (event.target.closest("button") || event.target.closest("a")) {
      return;
    }

    window.location.href = `/game.html?id=${game.id}`;
  });

  card.addEventListener("mouseenter", (event) => showPreview(event, game));
  card.addEventListener("mousemove", (event) => showPreview(event, game));
  card.addEventListener("mouseleave", hidePreview);

  const button = card.querySelector(".add-cart");
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    addToCart(game);
    button.textContent = t("in_cart");
    button.disabled = true;
  });

  if (onHide) {
    const hideButton = card.querySelector(".hide-game-btn");
    hideButton.addEventListener("click", (event) => {
      event.stopPropagation();
      onHide(game);
    });
  }

  return card;
}

export function renderGameGrid(container, gameList, options = {}) {
  container.innerHTML = "";
  gameList.forEach((game) => container.appendChild(createGameCard(game, "default", options)));
}

export function renderTopSellerGrid(container, gameList, options = {}) {
  container.innerHTML = "";
  gameList.forEach((game) => container.appendChild(createGameCard(game, "compact", options)));
}

export function renderDealGrid(container, gameList) {
  container.innerHTML = "";

  gameList.forEach((game) => {
    const card = document.createElement("a");
    card.className = "deal-card";
    card.href = `/game.html?id=${game.id}`;
    card.innerHTML = `
      <img src="${game.image}" alt="${game.title}" />
      <div class="deal-card-body">
        <p class="deal-kicker">${t("special_offers")}</p>
        <h4>${game.title}</h4>
        <p>${localizeGameShortDescription(game)}</p>
        <div class="game-price">${formatPrice(game)}</div>
      </div>
    `;
    container.appendChild(card);
  });
}

export function renderCompactList(container, gameList) {
  container.innerHTML = "";

  gameList.forEach((game) => {
    const item = document.createElement("a");
    item.className = "compact-item";
    item.href = `/game.html?id=${game.id}`;
    item.innerHTML = `
      <img src="${game.image}" alt="${game.title}" />
      <div>
        <strong>${game.title}</strong>
        <span>${localizeCategory(game.category)} · ${localizeReview(game.reviewSummary)}</span>
      </div>
    `;
    container.appendChild(item);
  });
}

export function renderGenreList(container, gameList, selectedGenre = "All", onSelectGenre = () => {}) {
  container.innerHTML = "";

  const uniqueGenres = [...new Set(gameList.map((game) => game.category))];
  ["All", ...uniqueGenres].forEach((genre) => {
    const pill = document.createElement("button");
    pill.className = "genre-pill";
    pill.type = "button";
    pill.textContent = genre === "All" ? t("all_filter") : localizeCategory(genre);
    pill.classList.toggle("is-active", genre === selectedGenre);
    pill.addEventListener("click", () => onSelectGenre(genre));
    container.appendChild(pill);
  });
}

export function renderPromoGrid(container, promos) {
  container.innerHTML = "";

  promos.forEach((promo) => {
    const card = document.createElement("a");
    card.className = `promo-card promo-${promo.accent}`;
    card.href = promo.href ?? "#";
    card.style.textDecoration = "none";
    card.innerHTML = `
      <p class="section-kicker">${promo.title}</p>
      <h3>${promo.description}</h3>
      ${promo.cta ? `<span class="promo-cta">${promo.cta}</span>` : ""}
    `;
    container.appendChild(card);
  });
}

export function renderSearchHistory(container, searches, onSearchSelect) {
  container.innerHTML = "";

  if (!searches.length) {
    container.innerHTML = `<p class="empty-copy">${t("recent_searches_empty")}</p>`;
    return;
  }

  searches.forEach((query) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "history-pill";
    button.textContent = query;
    button.addEventListener("click", () => onSearchSelect(query));
    container.appendChild(button);
  });
}

export function renderTagExplorer(container, tags, activeTag, onSelectTag) {
  container.innerHTML = "";

  tags.forEach((tag) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tag-pill";
    button.textContent = localizeTags([tag])[0];
    button.classList.toggle("is-active", tag === activeTag);
    button.addEventListener("click", () => onSelectTag(tag));
    container.appendChild(button);
  });
}
