import { initShell } from "../components/shell.js";
import { applyTranslations, t } from "../utils/i18n.js";
import { getSession, setSession, signOut } from "../utils/session.js";
import { getWishlistIds } from "../utils/wishlist.js";
import { apiPatch, getToken } from "../utils/api.js";

const session = getSession();

if (!session.isLoggedIn) {
  window.location.replace("/login.html?redirect=/account.html");
}

initShell({ activeNav: "store", showSearch: false });
applyTranslations();

// Populate fields
document.getElementById("field-username").value = session.profileName;
document.getElementById("field-language").value = session.languageCode;
document.getElementById("field-region").value = session.region;

// Account stats
const statsEl = document.getElementById("account-stats");
const wishlistCount = getWishlistIds().length;
const cartCount = (() => { try { return (JSON.parse(localStorage.getItem("steam_clone_cart")) ?? []).length; } catch { return 0; } })();

statsEl.innerHTML = `
  <div style="display:grid;gap:10px;">
    ${[
      ["위시리스트", wishlistCount + "개"],
      ["장바구니", cartCount + "개"],
      ["지역", session.region],
      ["언어", session.language],
    ].map(([label, val]) => `
      <div style="display:flex;justify-content:space-between;font-size:13px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,0.05);">
        <span style="color:#8ba2b6;">${label}</span>
        <span style="color:#c6d4df;font-weight:600;">${val}</span>
      </div>
    `).join("")}
  </div>
`;

// Save
document.getElementById("save-btn").addEventListener("click", () => {
  const username = document.getElementById("field-username").value.trim();
  const lang = document.getElementById("field-language").value;
  const region = document.getElementById("field-region").value;

  if (!username || username.length < 3) {
    alert("사용자명은 3자 이상이어야 합니다.");
    return;
  }

  const newSession = {
    ...getSession(),
    profileName: username,
    avatarInitial: username[0].toUpperCase(),
    region,
    languageCode: lang,
    language: lang === "ko" ? "Korean" : "English",
  };
  setSession(newSession);

  if (getToken()) {
    apiPatch("/api/user/profile", { username, region, languageCode: lang }).catch(() => {});
  }

  const success = document.getElementById("save-success");
  success.classList.add("is-visible");
  setTimeout(() => { success.classList.remove("is-visible"); window.location.reload(); }, 1500);
});

// Danger buttons
document.getElementById("clear-cart-btn").addEventListener("click", () => {
  if (confirm("장바구니를 비우시겠습니까?")) {
    localStorage.removeItem("steam_clone_cart");
    alert("장바구니가 비워졌습니다.");
    window.location.reload();
  }
});

document.getElementById("clear-wishlist-btn").addEventListener("click", () => {
  if (confirm("위시리스트를 초기화하시겠습니까?")) {
    localStorage.removeItem("steam_clone_wishlist");
    alert("위시리스트가 초기화되었습니다.");
    window.location.reload();
  }
});

document.getElementById("reset-all-btn").addEventListener("click", () => {
  if (confirm("모든 로컬 데이터(장바구니, 위시리스트, 리뷰, 팔로우 등)가 삭제됩니다. 계속하시겠습니까?")) {
    ["steam_clone_cart","steam_clone_wishlist","steam_clone_reviews","steam_clone_followed",
     "steam_clone_recent_views","steam_clone_recent_searches","steam_clone_hidden_games",
     "steam_clone_points","steam_clone_owned_items","steam_clone_community_likes"].forEach((k) => localStorage.removeItem(k));
    signOut();
    window.location.replace("/index.html");
  }
});
