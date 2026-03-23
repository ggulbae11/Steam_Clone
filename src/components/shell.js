import { t } from "../utils/i18n.js";
import { getSession, setLanguage, toggleMockLogin } from "../utils/session.js";
import { getWishlistIds } from "../utils/wishlist.js";

function createHeaderMarkup({ activeNav = "store", showSearch = true, searchValue = "" }) {
  const session = getSession();
  const wishlistCount = getWishlistIds().length;

  return `
    <header class="steam-header">
      <div class="header-container">
        <a class="logo" href="/index.html">STEAM</a>

        <nav class="main-menu">
          <a class="${activeNav === "store" ? "is-active" : ""}" href="/index.html">${t("store")}</a>
          <a class="${activeNav === "community" ? "is-active" : ""}" href="#">${t("community")}</a>
          <a class="${activeNav === "about" ? "is-active" : ""}" href="#">${t("about")}</a>
          <a class="${activeNav === "support" ? "is-active" : ""}" href="#">${t("support")}</a>
        </nav>

        <div class="header-actions">
          <a class="install-btn install-link" href="#">${t("install_steam")}</a>

          ${showSearch
            ? `
              <form id="global-search-form" class="header-search">
                <input id="global-search-input" type="search" placeholder="${t("search_placeholder")}" value="${searchValue}" />
              </form>
            `
            : ""}

          <div class="header-utility">
            <select id="language-select" class="utility-pill utility-select">
              <option value="en" ${session.languageCode === "en" ? "selected" : ""}>English</option>
              <option value="ko" ${session.languageCode === "ko" ? "selected" : ""}>한국어</option>
            </select>
            <button id="region-button" class="utility-pill" type="button">${session.region}</button>
          </div>

          <a class="header-link" href="/wishlist.html">${t("wishlist")} (${wishlistCount})</a>
          <a class="header-link" href="/cart.html">${t("cart")} (<span id="cart-count">0</span>)</a>

          ${
            session.isLoggedIn
              ? `
                <button id="notifications-button" class="icon-button" type="button" aria-label="${t("notifications")}">
                  ${t("notifications")} <span class="notification-count">${session.notifications}</span>
                </button>
                <div class="profile-menu">
                  <button id="profile-button" class="profile-trigger" type="button">
                    <span class="profile-avatar">${session.avatarInitial}</span>
                    <span class="profile-name">${session.profileName}</span>
                  </button>
                  <div class="profile-dropdown">
                    <a href="#">${t("view_profile")}</a>
                    <a href="/wishlist.html">${t("wishlist")}</a>
                    <a href="/discovery.html">${t("discovery_queue")}</a>
                    <a href="#">${t("account_details")}</a>
                    <button id="mock-auth-toggle" type="button">${t("sign_out")}</button>
                  </div>
                </div>
              `
              : `
                <div class="guest-actions">
                  <a class="header-link" href="#">${t("login")}</a>
                  <a class="header-link" href="#">${t("join_steam")}</a>
                  <button id="mock-auth-toggle" class="utility-pill" type="button">${t("mock_sign_in")}</button>
                </div>
              `
          }
        </div>
      </div>
    </header>

    <div class="store-navbar">
      <div class="navbar-container">
        <div class="store-menu">
          <a href="#">${t("your_store")}</a>
          <a href="/discovery.html">${t("discovery_queue")}</a>
          <a href="/search.html">${t("search")}</a>
          <a href="#">${t("categories")}</a>
          <a href="#">${t("points_shop")}</a>
          <a href="#">${t("news")}</a>
          <a href="#">${t("labs")}</a>
        </div>
      </div>
    </div>
  `;
}

function createFooterMarkup() {
  return `
    <footer class="global-footer">
      <div class="home-shell footer-grid">
        <div>
          <strong>Steam Clone</strong>
          <p>${t("footer_copy")}</p>
        </div>
        <div class="footer-links">
          <a href="#">${t("privacy_policy")}</a>
          <a href="#">${t("legal")}</a>
          <a href="#">${t("refunds")}</a>
          <a href="#">${t("cookies")}</a>
          <a href="#">${t("accessibility")}</a>
          <a href="#">${t("support")}</a>
        </div>
      </div>
    </footer>
  `;
}

function wireHeaderSearch(onSearchSubmit) {
  const form = document.getElementById("global-search-form");
  const input = document.getElementById("global-search-input");

  if (!form || !input || !onSearchSubmit) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    onSearchSubmit(input.value.trim());
  });
}

function wireMockSessionToggle() {
  const toggleButton = document.getElementById("mock-auth-toggle");

  if (!toggleButton) {
    return;
  }

  toggleButton.addEventListener("click", () => {
    toggleMockLogin();
    window.location.reload();
  });
}

function wireLanguageSelect() {
  const select = document.getElementById("language-select");

  if (!select) {
    return;
  }

  select.addEventListener("change", () => {
    setLanguage(select.value);
    window.location.reload();
  });
}

export function navigateToSearch(query) {
  const url = new URL("/search.html", window.location.origin);

  if (query) {
    url.searchParams.set("q", query);
  }

  window.location.href = url.toString();
}

export function initShell({
  activeNav = "store",
  showSearch = true,
  searchValue = "",
  onSearchSubmit,
}) {
  const headerRoot = document.getElementById("global-header");
  const footerRoot = document.getElementById("global-footer");

  if (headerRoot) {
    headerRoot.innerHTML = createHeaderMarkup({ activeNav, showSearch, searchValue });
  }

  if (footerRoot) {
    footerRoot.innerHTML = createFooterMarkup();
  }

  wireHeaderSearch(onSearchSubmit);
  wireMockSessionToggle();
  wireLanguageSelect();
}
