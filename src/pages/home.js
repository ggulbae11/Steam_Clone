import { initFeaturedSlider } from "../components/FeaturedSlider/slider.js";
import {
  renderCompactList,
  renderDealGrid,
  renderGameGrid,
  renderGenreList,
  renderPromoGrid,
  renderSearchHistory,
  renderTagExplorer,
  renderTopSellerGrid,
} from "../components/GameCard/renderGames.js";
import { initShell, navigateToSearch } from "../components/shell.js";
import { games } from "../data/games.js";
import {
  addRecentSearch,
  clearHiddenGames,
  getHiddenGameIds,
  getRecentSearches,
  getRecentViews,
  hideGame,
} from "../utils/discovery.js";
import { getSocialProof } from "../utils/gameDetails.js";
import { applyTranslations, localizeCategory, localizeGameShortDescription, t } from "../utils/i18n.js";
import { initCart } from "../utils/cart.js";
import { getDiscountPrice } from "../utils/price.js";
import { getWishlistIds } from "../utils/wishlist.js";

const params = new URLSearchParams(window.location.search);
const initialQuery = params.get("q") ?? "";

initShell({
  activeNav: "store",
  showSearch: true,
  searchValue: initialQuery,
  onSearchSubmit: (query) => {
    if (query) {
      addRecentSearch(query);
    }
    navigateToSearch(query);
  },
});

initCart();
applyTranslations();

const searchInput = document.getElementById("global-search-input");
const sortSelect = document.getElementById("sort-select");
const filterButtons = Array.from(document.querySelectorAll(".filter-bar button"));
const gameGrid = document.getElementById("game-grid");
const genreList = document.getElementById("genre-list");
const allGamesSection = document.getElementById("all-games-section");
const allGamesCaption = document.getElementById("all-games-caption");
const priceFilter = document.getElementById("price-filter");
const platformFilter = document.getElementById("platform-filter");
const tagFilter = document.getElementById("tag-filter");
const discountOnlyFilter = document.getElementById("discount-only-filter");
const wishlistOnlyFilter = document.getElementById("wishlist-only-filter");
const clearHiddenButton = document.getElementById("clear-hidden-button");
const recentViewedGrid = document.getElementById("recently-viewed-grid");
const recentSearchList = document.getElementById("recent-search-list");
const tagExplorer = document.getElementById("tag-explorer");
const personalizedGrid = document.getElementById("personalized-grid");
const chartsGrid = document.getElementById("charts-grid");
const friendActivityList = document.getElementById("friend-activity-list");
const newsFeed = document.getElementById("news-feed");

let selectedCategory = "All";
let selectedTag = "All";
let hiddenGameIds = getHiddenGameIds();

function getEffectivePrice(game) {
  if (game.price === 0) {
    return 0;
  }

  if (!game.discount) {
    return game.price;
  }

  return Number(getDiscountPrice(game.price, game.discount));
}

function getVisibleStoreGames() {
  return games.filter((game) => !hiddenGameIds.includes(game.id));
}

function getPopularTags() {
  const counts = new Map();

  games.forEach((game) => {
    game.tags.forEach((tag) => {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    });
  });

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([tag]) => tag)
    .slice(0, 12);
}

function populateTagFilter() {
  const tags = getPopularTags();
  tagFilter.innerHTML = `
    <option value="all">${t("all_tags")}</option>
    ${tags.map((tag) => `<option value="${tag}">${tag}</option>`).join("")}
  `;
}

function scrollToAllGames() {
  allGamesSection.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

function matchesGlobalQuery(game, keyword) {
  const searchableFields = [
    game.title,
    game.category,
    game.developer,
    game.publisher,
    ...(game.tags ?? []),
  ]
    .join(" ")
    .toLowerCase();

  return searchableFields.includes(keyword);
}

function matchesExpandedFilters(game) {
  const effectivePrice = getEffectivePrice(game);
  const wishlistIds = getWishlistIds();
  const matchesPrice =
    priceFilter.value === "all" ||
    (priceFilter.value === "free" && effectivePrice === 0) ||
    (priceFilter.value === "paid" && effectivePrice > 0) ||
    (priceFilter.value === "under-20" && effectivePrice < 20) ||
    (priceFilter.value === "under-40" && effectivePrice < 40);

  const matchesPlatform =
    platformFilter.value === "all" || game.platforms.includes(platformFilter.value);

  const matchesTag =
    tagFilter.value === "all" || game.tags.includes(tagFilter.value);

  const matchesDiscount =
    !discountOnlyFilter.checked || game.discount > 0;

  const matchesWishlistOnly =
    !wishlistOnlyFilter.checked || wishlistIds.includes(game.id);

  return matchesPrice && matchesPlatform && matchesTag && matchesDiscount && matchesWishlistOnly;
}

function getVisibleGames() {
  const keyword = searchInput.value.trim().toLowerCase();
  let filtered = getVisibleStoreGames().filter((game) => {
    const matchesCategory = selectedCategory === "All" || game.category === selectedCategory;
    const matchesSearch = !keyword || matchesGlobalQuery(game, keyword);
    const matchesTagSelection = selectedTag === "All" || game.tags.includes(selectedTag);

    return matchesCategory && matchesSearch && matchesTagSelection && matchesExpandedFilters(game);
  });

  switch (sortSelect.value) {
    case "price-low":
      filtered = filtered.sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
      break;
    case "price-high":
      filtered = filtered.sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
      break;
    case "discount-high":
      filtered = filtered.sort((a, b) => b.discount - a.discount);
      break;
    case "wishlist-discount": {
      const wishlistIds = getWishlistIds();
      filtered = filtered.sort((a, b) => {
        const scoreA = Number(wishlistIds.includes(a.id)) * 10 + a.discount;
        const scoreB = Number(wishlistIds.includes(b.id)) * 10 + b.discount;
        return scoreB - scoreA;
      });
      break;
    }
    default:
      filtered = filtered.sort((a, b) => {
        const scoreA = Number(a.featured) * 4 + Number(a.topSeller) * 3 + Number(a.trending) * 2 + a.discount / 10;
        const scoreB = Number(b.featured) * 4 + Number(b.topSeller) * 3 + Number(b.trending) * 2 + b.discount / 10;
        return scoreB - scoreA;
      });
  }

  return filtered;
}

function updateAllGamesCaption(gameList) {
  const keyword = searchInput.value.trim();

  if (keyword) {
    allGamesCaption.textContent = `${t("search_results")}: "${keyword}" · ${gameList.length} items`;
    return;
  }

  if (selectedTag !== "All") {
    allGamesCaption.textContent = `${selectedTag} · ${gameList.length} items`;
    return;
  }

  if (selectedCategory !== "All") {
    allGamesCaption.textContent = `${localizeCategory(selectedCategory)} · ${gameList.length} items`;
    return;
  }

  allGamesCaption.textContent = t("all_games_caption_default");
}

function renderBrowseGrid() {
  const visibleGames = getVisibleGames();
  renderGameGrid(gameGrid, visibleGames, {
    onHide: (game) => {
      hiddenGameIds = hideGame(game.id);
      renderHome();
      scrollToAllGames();
    },
  });
  updateAllGamesCaption(visibleGames);
}

function syncActiveFilter() {
  filterButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.category === selectedCategory);
  });
}

function renderGenreFilters() {
  renderGenreList(genreList, getVisibleStoreGames(), selectedCategory, (genre) => {
    selectedCategory = genre;
    syncActiveFilter();
    renderGenreFilters();
    renderBrowseGrid();
    scrollToAllGames();
  });
}

function renderRecentViewed() {
  const ids = getRecentViews();
  const recentViewed = ids
    .map((id) => games.find((game) => game.id === id))
    .filter(Boolean)
    .filter((game) => !hiddenGameIds.includes(game.id))
    .slice(0, 6);

  renderTopSellerGrid(recentViewedGrid, recentViewed);
}

function renderRecentSearchHistory() {
  renderSearchHistory(recentSearchList, getRecentSearches(), (query) => {
    addRecentSearch(query);
    navigateToSearch(query);
  });
}

function renderTagFilters() {
  renderTagExplorer(tagExplorer, getPopularTags(), selectedTag, (tag) => {
    selectedTag = tag === selectedTag ? "All" : tag;
    tagFilter.value = selectedTag === "All" ? "all" : selectedTag;
    renderTagFilters();
    renderBrowseGrid();
    scrollToAllGames();
  });
}

function renderPersonalizedGrid(storeGames) {
  const recentViewIds = getRecentViews();
  const wishlistIds = getWishlistIds();
  const recentTags = recentViewIds
    .map((id) => games.find((game) => game.id === id))
    .filter(Boolean)
    .flatMap((game) => game.tags);

  const personalized = storeGames
    .filter((game) => recentTags.some((tag) => game.tags.includes(tag)) || wishlistIds.includes(game.id))
    .slice(0, 6);

  renderGameGrid(personalizedGrid, personalized);
}

function renderCharts(storeGames) {
  const chartGames = [...storeGames]
    .sort((a, b) => Number(b.reviewCount.replaceAll(",", "")) - Number(a.reviewCount.replaceAll(",", "")))
    .slice(0, 6);

  renderTopSellerGrid(chartsGrid, chartGames);
}

function renderFriendActivity(storeGames) {
  friendActivityList.innerHTML = storeGames
    .slice(0, 4)
    .map((game) => {
      const social = getSocialProof(game);
      return `
        <article class="activity-card">
          <strong>${social.friendActivity}</strong>
          <p>${game.title}</p>
          <span>${social.queueReason}</span>
        </article>
      `;
    })
    .join("");
}

function renderNewsFeed(storeGames) {
  newsFeed.innerHTML = storeGames
    .slice(0, 4)
    .map(
      (game) => `
        <article class="news-feed-card">
          <strong>${game.title} ${t("news")}</strong>
          <p>${localizeGameShortDescription(game)}</p>
          <a href="/game.html?id=${game.id}">${t("view_details")}</a>
        </article>
      `,
    )
    .join("");
}

function wireFilters() {
  searchInput.addEventListener("input", () => {
    renderBrowseGrid();

    if (searchInput.value.trim()) {
      scrollToAllGames();
    }
  });

  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && searchInput.value.trim()) {
      addRecentSearch(searchInput.value.trim());
    }
  });

  sortSelect.addEventListener("change", () => {
    renderBrowseGrid();
    scrollToAllGames();
  });

  [priceFilter, platformFilter, tagFilter, discountOnlyFilter, wishlistOnlyFilter].forEach((element) => {
    element.addEventListener("change", () => {
      selectedTag = tagFilter.value === "all" ? "All" : tagFilter.value;
      renderTagFilters();
      renderBrowseGrid();
      scrollToAllGames();
    });
  });

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      selectedCategory = button.dataset.category;
      syncActiveFilter();
      renderGenreFilters();
      renderBrowseGrid();
      scrollToAllGames();
    });
  });

  clearHiddenButton.addEventListener("click", () => {
    clearHiddenGames();
    hiddenGameIds = [];
    renderHome();
    scrollToAllGames();
  });
}

function renderHome() {
  const storeGames = getVisibleStoreGames();
  const featuredGames = storeGames.filter((game) => game.featured).slice(0, 6);
  const topSellers = storeGames.filter((game) => game.topSeller).slice(0, 6);
  const specials = [...storeGames]
    .filter((game) => game.discount > 0)
    .sort((a, b) => b.discount - a.discount)
    .slice(0, 6);
  const trending = storeGames.filter((game) => game.trending).slice(0, 5);
  const recent = [...storeGames]
    .sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate))
    .slice(0, 5);

  initFeaturedSlider({
    games: featuredGames,
    track: document.getElementById("slider-track"),
    prevButton: document.getElementById("prev-btn"),
    nextButton: document.getElementById("next-btn"),
    spotlight: document.getElementById("hero-spotlight"),
  });

  renderPromoGrid(document.getElementById("promo-grid"), [
    {
      title: t("discovery_queue"),
      description: t("discovery_subtitle"),
      accent: "blue",
      href: "/discovery.html",
      cta: t("promo_start"),
    },
    {
      title: t("special_offers"),
      description: t("special_offers_caption"),
      accent: "green",
      href: "/search.html?discount=true",
      cta: t("promo_view_deals"),
    },
    {
      title: t("trending_now"),
      description: t("top_charts_caption"),
      accent: "gold",
      href: "/search.html?sort=trending",
      cta: t("promo_see_charts"),
    },
  ]);

  renderCharts(storeGames);
  renderFriendActivity(storeGames);
  renderPersonalizedGrid(storeGames);
  renderNewsFeed(storeGames);
  renderTopSellerGrid(document.getElementById("top-sellers-grid"), topSellers);
  renderDealGrid(document.getElementById("specials-grid"), specials);
  renderCompactList(document.getElementById("trending-list"), trending);
  renderCompactList(document.getElementById("recent-list"), recent);
  renderRecentViewed();
  renderRecentSearchHistory();
  renderTagFilters();
  renderGenreFilters();
  syncActiveFilter();
  renderBrowseGrid();
}

populateTagFilter();
wireFilters();
renderHome();

if (initialQuery) {
  requestAnimationFrame(() => scrollToAllGames());
}
