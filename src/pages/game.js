import { initShell, navigateToSearch } from "../components/shell.js";
import { games } from "../data/games.js";
import { addRecentSearch, addRecentView } from "../utils/discovery.js";
import {
  getDlcItems,
  getEditions,
  getFeatureBadges,
  getLanguageSupport,
  getNewsItems,
  getReviewBreakdown,
  getSocialProof,
  getSystemRequirements,
} from "../utils/gameDetails.js";
import {
  applyTranslations,
  localizeCategory,
  localizeGameLongDescription,
  localizeGameShortDescription,
  localizeReview,
  localizeTags,
  t,
} from "../utils/i18n.js";
import { addToCart, initCart } from "../utils/cart.js";
import { getDiscountPrice } from "../utils/price.js";
import { isWishlisted, toggleWishlist } from "../utils/wishlist.js";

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

initCart();
applyTranslations();

const container = document.getElementById("game-detail");
const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));
const game = games.find((item) => item.id === id);

function createPriceMarkup(item) {
  if (item.price === 0) {
    return `<span class="final-price">${t("free_to_play")}</span>`;
  }

  if (!item.discount) {
    return `<span class="final-price">$${item.price.toFixed(2)}</span>`;
  }

  return `
    <span class="discount-percent">-${item.discount}%</span>
    <span class="original-price">$${item.price.toFixed(2)}</span>
    <span class="final-price">$${getDiscountPrice(item.price, item.discount)}</span>
  `;
}

function renderNotFound() {
  container.innerHTML = `
    <div class="detail-shell">
      <div class="not-found">
        <h1>${t("game_not_found")}</h1>
        <p>${t("game_not_found_copy")}</p>
      </div>
    </div>
  `;
}

function renderRelatedGames(currentGame) {
  return games
    .filter((item) => item.id !== currentGame.id && item.category === currentGame.category)
    .slice(0, 4)
    .map(
      (item) => `
        <a class="related-card" href="/game.html?id=${item.id}">
          <img src="${item.image}" alt="${item.title}" />
          <div class="related-card-body">
            <div class="related-card-content">
              <div class="related-card-title">${item.title}</div>
              <div class="related-card-meta">${localizeGameShortDescription(item)}</div>
            </div>
            <div class="related-card-price game-price">${createPriceMarkup(item)}</div>
          </div>
        </a>
      `,
    )
    .join("");
}

function renderLanguageTable(currentGame) {
  return getLanguageSupport(currentGame)
    .map(
      (row) => `
        <tr>
          <td>${row.language}</td>
          <td>${row.interface ? t("yes") : t("no")}</td>
          <td>${row.audio ? t("yes") : t("no")}</td>
          <td>${row.subtitles ? t("yes") : t("no")}</td>
        </tr>
      `,
    )
    .join("");
}

function renderRequirementList(items) {
  return items.map((item) => `<li>${item}</li>`).join("");
}

function renderGame(currentGame) {
  const gallery = [currentGame.heroImage || currentGame.image, currentGame.image, currentGame.heroImage || currentGame.image];
  const reviews = getReviewBreakdown(currentGame);
  const features = getFeatureBadges(currentGame);
  const editions = getEditions(currentGame);
  const dlcItems = getDlcItems(currentGame);
  const newsItems = getNewsItems(currentGame);
  const requirements = getSystemRequirements(currentGame);
  const socialProof = getSocialProof(currentGame);
  const wishlisted = isWishlisted(currentGame.id);

  container.innerHTML = `
    <div class="detail-shell">
      <div class="detail-page">
        <section class="detail-hero" style="background-image: url('${currentGame.heroImage || currentGame.image}');">
          <div class="detail-hero-content">
            <div class="detail-copy">
              <div class="detail-badges">
                <span class="detail-badge">${localizeReview(currentGame.reviewSummary)}</span>
                <span class="detail-badge">${localizeCategory(currentGame.category)}</span>
                <span class="detail-badge">${socialProof.friendActivity}</span>
              </div>
              <h1>${currentGame.title}</h1>
              <p>${localizeGameLongDescription(currentGame)}</p>
              <div class="detail-tags">
                ${localizeTags(currentGame.tags).map((tag) => `<span class="detail-tag">${tag}</span>`).join("")}
              </div>
              <div class="community-line">${socialProof.queueReason}</div>
            </div>

            <aside class="purchase-panel">
              <p class="section-kicker">${t("purchase_options")}</p>
              <h2>${t("buy")} ${currentGame.title}</h2>
              <p>${localizeGameShortDescription(currentGame)}</p>
              <div class="purchase-price game-price">${createPriceMarkup(currentGame)}</div>
              <div class="detail-platforms">
                ${currentGame.platforms.map((platform) => `<span class="detail-platform">${platform}</span>`).join("")}
              </div>
              <div class="detail-actions">
                <button id="add-cart-btn" class="add-cart purchase-button" type="button">${t("add_to_cart")}</button>
                <button id="wishlist-btn" class="wishlist-btn ${wishlisted ? "is-active" : ""}" type="button">
                  ${wishlisted ? t("wishlisted") : t("add_to_wishlist")}
                </button>
                <button class="subtle-action" type="button">${t("follow")}</button>
              </div>
            </aside>
          </div>
        </section>

        <div class="detail-body">
          <div class="detail-content">
            <section class="detail-panel">
              <h3>${t("review_summary")}</h3>
              <div class="review-summary-grid">
                <div class="review-summary-card">
                  <span class="detail-meta-label">${t("recent_reviews")}</span>
                  <strong>${reviews.recentSummary}</strong>
                  <p>${reviews.recentCount}</p>
                </div>
                <div class="review-summary-card">
                  <span class="detail-meta-label">${t("all_reviews")}</span>
                  <strong>${reviews.overallSummary}</strong>
                  <p>${reviews.overallCount}</p>
                </div>
              </div>
            </section>

            <section class="detail-panel">
              <h3>${t("about_this_game")}</h3>
              <p class="detail-description">${localizeGameLongDescription(currentGame)}</p>
            </section>

            <section class="detail-panel">
              <h3>${t("gameplay_features")}</h3>
              <div class="feature-grid">
                ${features.map((feature) => `<span class="feature-badge">${feature}</span>`).join("")}
              </div>
            </section>

            <section class="detail-panel">
              <h3>${t("available_editions")}</h3>
              <div class="edition-grid">
                ${editions
                  .map(
                    (edition) => `
                      <div class="edition-card">
                        <strong>${edition.name}</strong>
                        <p>${edition.description}</p>
                        <span>$${edition.price.toFixed(2)}</span>
                      </div>
                    `,
                  )
                  .join("")}
              </div>
            </section>

            <section class="detail-panel">
              <h3>${t("dlc_soundtrack")}</h3>
              <div class="edition-grid">
                ${dlcItems
                  .map(
                    (item) => `
                      <div class="edition-card">
                        <strong>${item.title}</strong>
                        <p>${item.description}</p>
                        <span>$${item.price.toFixed(2)}</span>
                      </div>
                    `,
                  )
                  .join("")}
              </div>
            </section>

            <section class="detail-panel">
              <h3>${t("screenshots")}</h3>
              <div class="detail-gallery">
                ${gallery
                  .map(
                    (image, index) => `
                      <div class="detail-gallery-card">
                        <img src="${image}" alt="${currentGame.title} screenshot ${index + 1}" />
                        <span>${localizeTags(currentGame.tags)[index % currentGame.tags.length]}</span>
                      </div>
                    `,
                  )
                  .join("")}
              </div>
            </section>

            <section class="detail-panel">
              <h3>${t("system_requirements")}</h3>
              <div class="requirements-grid">
                <div class="requirements-card">
                  <span class="detail-meta-label">${t("minimum")}</span>
                  <ul>${renderRequirementList(requirements.minimum)}</ul>
                </div>
                <div class="requirements-card">
                  <span class="detail-meta-label">${t("recommended")}</span>
                  <ul>${renderRequirementList(requirements.recommended)}</ul>
                </div>
              </div>
            </section>
          </div>

          <aside class="detail-sidebar">
            <section class="detail-sidebar-panel">
              <h3>${t("game_details")}</h3>
              <div class="detail-meta">
                <div class="detail-meta-row">
                  <span class="detail-meta-label">${t("developer")}</span>
                  <span class="detail-meta-value">${currentGame.developer}</span>
                </div>
                <div class="detail-meta-row">
                  <span class="detail-meta-label">${t("publisher")}</span>
                  <span class="detail-meta-value">${currentGame.publisher}</span>
                </div>
                <div class="detail-meta-row">
                  <span class="detail-meta-label">${t("release_date")}</span>
                  <span class="detail-meta-value">${currentGame.releaseDate}</span>
                </div>
                <div class="detail-meta-row">
                  <span class="detail-meta-label">${t("user_reviews")}</span>
                  <span class="detail-meta-value">${localizeReview(currentGame.reviewSummary)} (${currentGame.reviewCount})</span>
                </div>
              </div>
            </section>

            <section class="detail-sidebar-panel">
              <h3>${t("language_support")}</h3>
              <div class="language-table-wrap">
                <table class="language-table">
                  <thead>
                    <tr>
                      <th>${t("language")}</th>
                      <th>${t("interface")}</th>
                      <th>${t("audio")}</th>
                      <th>${t("subtitles")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${renderLanguageTable(currentGame)}
                  </tbody>
                </table>
              </div>
            </section>

            <section class="detail-sidebar-panel">
              <h3>${t("developer_news")}</h3>
              <div class="news-list">
                ${newsItems
                  .map(
                    (item) => `
                      <article class="news-card">
                        <strong>${item.title}</strong>
                        <p>${item.summary}</p>
                        <a href="#">${item.linkText}</a>
                      </article>
                    `,
                  )
                  .join("")}
              </div>
            </section>

            <section class="detail-sidebar-panel">
              <h3>${t("more_like_this")}</h3>
              <div class="related-grid">${renderRelatedGames(currentGame)}</div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  `;

  const button = document.getElementById("add-cart-btn");
  const wishlistButton = document.getElementById("wishlist-btn");

  button.addEventListener("click", () => {
    addToCart(currentGame);
    button.textContent = t("in_cart");
    button.disabled = true;
  });

  wishlistButton.addEventListener("click", () => {
    const result = toggleWishlist(currentGame.id);
    wishlistButton.classList.toggle("is-active", result.isWishlisted);
    wishlistButton.textContent = result.isWishlisted ? t("wishlisted") : t("add_to_wishlist");
  });
}

if (!game) {
  renderNotFound();
} else {
  addRecentView(game.id);
  renderGame(game);
}
