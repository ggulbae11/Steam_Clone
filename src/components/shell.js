import { t } from "../utils/i18n.js";
import { getSession, setLanguage, signOut, toggleMockLogin } from "../utils/session.js";
import { getWishlistIds } from "../utils/wishlist.js";
import { syncFromServer } from "../utils/sync.js";

function createHeaderMarkup({ activeNav = "store", showSearch = true, searchValue = "" }) {
  const session = getSession();
  const wishlistCount = getWishlistIds().length;

  return `
    <header class="steam-header">
      <div class="header-container">

        <!-- 좌: 로고 + 메인 메뉴 -->
        <div class="header-left">
          <a class="logo" href="/index.html">STEAM</a>
          <nav class="main-menu">
            <a class="${activeNav === "store" ? "is-active" : ""}" href="/index.html">${t("store")}</a>
            <a class="${activeNav === "community" ? "is-active" : ""}" href="/community.html">${t("community")}</a>
            <a class="${activeNav === "about" ? "is-active" : ""}" href="/about.html">${t("about")}</a>
            <a class="${activeNav === "support" ? "is-active" : ""}" href="/support.html">${t("support")}</a>
          </nav>
        </div>

        <!-- 우: 유틸리티 + 유저 영역 -->
        <div class="header-right">
          <a class="install-btn install-link" href="/about.html#install">${t("install_steam")}</a>

          <select id="language-select" class="utility-pill utility-select">
            <option value="en" ${session.languageCode === "en" ? "selected" : ""}>EN</option>
            <option value="ko" ${session.languageCode === "ko" ? "selected" : ""}>한국어</option>
          </select>

          <a class="header-icon-link" href="/wishlist.html" title="${t("wishlist")}">
            ♡ <span class="header-count">${wishlistCount}</span>
          </a>
          <a class="header-icon-link" href="/cart.html" title="${t("cart")}">
            🛒 <span class="header-count" id="cart-count">0</span>
          </a>

          ${
            session.isLoggedIn
              ? `
                <div class="profile-menu">
                  <button class="profile-trigger" type="button">
                    <span class="profile-avatar">${session.avatarInitial}</span>
                    <span class="profile-name">${session.profileName}</span>
                    ${session.notifications > 0 ? `<span class="notification-dot">${session.notifications}</span>` : ""}
                  </button>
                  <div class="profile-dropdown">
                    <a href="/profile.html">${t("view_profile")}</a>
                    <a href="/wishlist.html">${t("wishlist")}</a>
                    <a href="/discovery.html">${t("discovery_queue")}</a>
                    <a href="/account.html">${t("account_details")}</a>
                    <hr class="dropdown-divider" />
                    <button id="mock-auth-toggle" type="button">${t("mock_sign_in")}</button>
                    <button id="sign-out-btn" type="button">${t("sign_out")}</button>
                  </div>
                </div>
              `
              : `
                <div class="guest-actions">
                  <a class="header-link" href="/login.html">${t("login")}</a>
                  <a class="header-link" href="/signup.html">${t("join_steam")}</a>
                  <button id="mock-auth-toggle" class="utility-pill" type="button">${t("mock_sign_in")}</button>
                </div>
              `
          }
        </div>
      </div>
    </header>

    <!-- 하단 nav바: 메뉴 + 검색 -->
    <div class="store-navbar">
      <div class="navbar-container">
        <div class="store-menu">
          <a href="/index.html">${t("your_store")}</a>
          <a href="/search.html">${t("search")}</a>
          <a href="/search.html?category=all">${t("categories")}</a>
          <a href="/points.html">${t("points_shop")}</a>
          <a href="/news.html">${t("news")}</a>
          <a href="/ai.html">${t("ai_finder")}</a>
        </div>
        ${showSearch ? `
          <form id="global-search-form" class="navbar-search">
            <input id="global-search-input" type="search"
              placeholder="${t("search_placeholder")}"
              value="${searchValue}" />
          </form>
        ` : ""}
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
          <a href="/legal.html#privacy">${t("privacy_policy")}</a>
          <a href="/legal.html#legal">${t("legal")}</a>
          <a href="/legal.html#refunds">${t("refunds")}</a>
          <a href="/legal.html#cookies">${t("cookies")}</a>
          <a href="/legal.html#accessibility">${t("accessibility")}</a>
          <a href="/support.html">${t("support")}</a>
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
  const signOutBtn = document.getElementById("sign-out-btn");

  if (toggleButton) {
    toggleButton.addEventListener("click", () => {
      toggleMockLogin();
      window.location.reload();
    });
  }

  if (signOutBtn) {
    signOutBtn.addEventListener("click", () => {
      signOut();
      window.location.reload();
    });
  }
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
  syncFromServer().catch(() => {});
}
