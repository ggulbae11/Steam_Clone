import { renderGameGrid } from "../components/GameCard/renderGames.js";
import { initShell, navigateToSearch } from "../components/shell.js";
import { games } from "../data/games.js";
import { addRecentSearch, getHiddenGameIds } from "../utils/discovery.js";
import { applyTranslations, localizeCategory, t } from "../utils/i18n.js";
import { initCart } from "../utils/cart.js";
import { getDiscountPrice } from "../utils/price.js";
import { getWishlistIds } from "../utils/wishlist.js";

const params = new URLSearchParams(window.location.search);
const initialQuery = params.get("q") ?? params.get("tag") ?? "";
const initialCategory = params.get("category") ?? "all";
const initialDiscount = params.get("discount") === "true";

initShell({
  activeNav: "store",
  showSearch: true,
  searchValue: initialQuery,
  onSearchSubmit: (query) => {
    addRecentSearch(query);
    navigateToSearch(query);
  },
});

initCart();
applyTranslations();

const title = document.getElementById("search-title");
const subtitle = document.getElementById("search-subtitle");
const caption = document.getElementById("search-results-caption");
const grid = document.getElementById("search-results-grid");
const sortSelect = document.getElementById("search-sort");
const genreSelect = document.getElementById("search-genre");
const platformSelect = document.getElementById("search-platform");
const discountOnly = document.getElementById("search-discount-only");
const wishlistOnly = document.getElementById("search-wishlist-only");

const hiddenIds = getHiddenGameIds();

function getEffectivePrice(game) {
  if (game.price === 0) {
    return 0;
  }

  if (!game.discount) {
    return game.price;
  }

  return Number(getDiscountPrice(game.price, game.discount));
}

function matchesQuery(game, keyword) {
  const haystack = [
    game.title,
    game.category,
    game.developer,
    game.publisher,
    ...(game.tags ?? []),
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(keyword);
}

function populateGenres() {
  const genres = [...new Set(games.map((game) => game.category))];
  genreSelect.innerHTML += genres
    .map((genre) => `<option value="${genre}">${localizeCategory(genre)}</option>`)
    .join("");
}

function getResults() {
  const keyword = initialQuery.trim().toLowerCase();
  const wishlistIds = getWishlistIds();

  let filtered = games.filter((game) => {
    const matchesKeyword = !keyword || matchesQuery(game, keyword);
    const matchesGenre = genreSelect.value === "all" || game.category === genreSelect.value;
    const matchesPlatform = platformSelect.value === "all" || game.platforms.includes(platformSelect.value);
    const matchesDiscount = !discountOnly.checked || game.discount > 0;
    const matchesWishlist = !wishlistOnly.checked || wishlistIds.includes(game.id);

    return matchesKeyword && matchesGenre && matchesPlatform && matchesDiscount && matchesWishlist && !hiddenIds.includes(game.id);
  });

  switch (sortSelect.value) {
    case "popular":
      filtered = filtered.sort((a, b) => Number(b.reviewCount.replaceAll(",", "")) - Number(a.reviewCount.replaceAll(",", "")));
      break;
    case "release-date":
      filtered = filtered.sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate));
      break;
    case "price-low":
      filtered = filtered.sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
      break;
    case "price-high":
      filtered = filtered.sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
      break;
    case "discount-high":
      filtered = filtered.sort((a, b) => b.discount - a.discount);
      break;
    case "wishlist-discount":
      filtered = filtered.sort((a, b) => {
        const scoreA = Number(wishlistIds.includes(a.id)) * 10 + a.discount;
        const scoreB = Number(wishlistIds.includes(b.id)) * 10 + b.discount;
        return scoreB - scoreA;
      });
      break;
    default:
      filtered = filtered.sort((a, b) => {
        const scoreA = Number(a.title.toLowerCase().includes(keyword)) * 6 + Number(a.topSeller) * 3 + Number(a.trending) * 2;
        const scoreB = Number(b.title.toLowerCase().includes(keyword)) * 6 + Number(b.topSeller) * 3 + Number(b.trending) * 2;
        return scoreB - scoreA;
      });
  }

  return filtered;
}

function renderResults() {
  const results = getResults();
  title.textContent = initialQuery
    ? `${t("search_results")} "${initialQuery}"`
    : t("search_results");
  subtitle.textContent = initialQuery
    ? t("search_subtitle")
    : t("search_placeholder");
  caption.textContent = `${results.length} ${t("results").toLowerCase()}`;
  renderGameGrid(grid, results);
}

[sortSelect, genreSelect, platformSelect, discountOnly, wishlistOnly].forEach((control) => {
  control.addEventListener("change", renderResults);
});

populateGenres();
if (initialCategory !== "all") genreSelect.value = initialCategory;
if (initialDiscount) discountOnly.checked = true;
renderResults();
