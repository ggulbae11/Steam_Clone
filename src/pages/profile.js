import { initShell } from "../components/shell.js";
import { games } from "../data/games.js";
import { applyTranslations, localizeCategory, localizeReview, t } from "../utils/i18n.js";
import { getSession } from "../utils/session.js";
import { getWishlistIds } from "../utils/wishlist.js";
import { getRecentViews } from "../utils/discovery.js";

const session = getSession();

if (!session.isLoggedIn) {
  window.location.replace("/login.html?redirect=/profile.html");
}

initShell({ activeNav: "store", showSearch: false });
applyTranslations();

const content = document.getElementById("profile-content");

function getFollowedCount() {
  try { return (JSON.parse(localStorage.getItem("steam_clone_followed")) ?? []).length; } catch { return 0; }
}

function getReviewCount() {
  try {
    const all = JSON.parse(localStorage.getItem("steam_clone_reviews")) ?? {};
    return Object.values(all).flat().filter((r) => r.author === session.profileName).length;
  } catch { return 0; }
}

function getCartCount() {
  try { return (JSON.parse(localStorage.getItem("steam_clone_cart")) ?? []).length; } catch { return 0; }
}

const wishlistIds = getWishlistIds();
const recentIds = getRecentViews();
const followedCount = getFollowedCount();
const reviewCount = getReviewCount();

const recentGames = recentIds
  .map((id) => games.find((g) => g.id === id))
  .filter(Boolean)
  .slice(0, 6);

const wishlistGames = wishlistIds
  .map((id) => games.find((g) => g.id === id))
  .filter(Boolean)
  .slice(0, 4);

// Steam Level mock: based on activity
const level = Math.max(1, wishlistIds.length + reviewCount * 3 + followedCount);

content.innerHTML = `
  <div class="page-hero">
    <div class="profile-hero">
      <div class="profile-avatar-lg">${session.avatarInitial}</div>
      <div class="profile-info">
        <h2>${session.profileName}</h2>
        <p>Steam 레벨 ${level} · ${session.region}</p>
        <p style="margin-top:6px;">
          <a href="/account.html" style="color:#66c0f4;font-size:13px;text-decoration:none;">계정 설정 →</a>
        </p>
      </div>
    </div>
  </div>

  <div class="profile-stats">
    <div class="stat-card">
      <div class="stat-number">${wishlistIds.length}</div>
      <div class="stat-label">위시리스트</div>
    </div>
    <div class="stat-card">
      <div class="stat-number">${getCartCount()}</div>
      <div class="stat-label">장바구니</div>
    </div>
    <div class="stat-card">
      <div class="stat-number">${followedCount}</div>
      <div class="stat-label">팔로우 중</div>
    </div>
    <div class="stat-card">
      <div class="stat-number">${reviewCount}</div>
      <div class="stat-label">작성한 리뷰</div>
    </div>
  </div>

  <div class="page-grid">
    <div>
      <div class="page-card">
        <h3>최근 본 게임</h3>
        ${recentGames.length === 0
          ? `<p>최근 본 게임이 없습니다. <a href="/index.html" style="color:#66c0f4;">스토어 둘러보기 →</a></p>`
          : `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:12px;">
              ${recentGames.map((g) => `
                <a href="/game.html?id=${g.id}" style="text-decoration:none;">
                  <img src="${g.image}" alt="${g.title}" style="width:100%;height:80px;object-fit:cover;border-radius:8px;display:block;" />
                  <div style="font-size:12px;font-weight:600;color:#c6d4df;margin-top:6px;">${g.title}</div>
                  <div style="font-size:11px;color:#4e6070;">${localizeCategory(g.category)}</div>
                </a>
              `).join("")}
            </div>`}
      </div>
      <div class="page-card">
        <h3>위시리스트 (${wishlistIds.length})</h3>
        ${wishlistGames.length === 0
          ? `<p>위시리스트가 비어 있습니다. <a href="/index.html" style="color:#66c0f4;">게임 추가하기 →</a></p>`
          : `<div>${wishlistGames.map((g) => `
              <a href="/game.html?id=${g.id}" style="display:flex;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.05);text-decoration:none;">
                <img src="${g.image}" style="width:64px;height:40px;object-fit:cover;border-radius:6px;" alt="${g.title}" />
                <div>
                  <div style="font-size:14px;font-weight:600;color:#c6d4df;">${g.title}</div>
                  <div style="font-size:12px;color:#4e6070;">${localizeReview(g.reviewSummary)}</div>
                </div>
              </a>
            `).join("")}
            ${wishlistIds.length > 4 ? `<a href="/wishlist.html" style="display:block;margin-top:12px;font-size:13px;color:#66c0f4;text-decoration:none;">전체 위시리스트 보기 (${wishlistIds.length}개) →</a>` : ""}
          </div>`}
      </div>
    </div>
    <aside>
      <div class="page-sidebar-card">
        <h3>빠른 이동</h3>
        ${[
          ["🏪 스토어", "/index.html"],
          ["❤️ 위시리스트", "/wishlist.html"],
          ["🛒 장바구니", "/cart.html"],
          ["🔍 탐색 대기열", "/discovery.html"],
          ["⚙️ 계정 설정", "/account.html"],
        ].map(([label, href]) => `
          <a href="${href}" style="display:block;padding:9px 0;font-size:14px;color:#8ba2b6;text-decoration:none;border-bottom:1px solid rgba(255,255,255,0.05);transition:color 0.12s;"
             onmouseover="this.style.color='#c6d4df'" onmouseout="this.style.color='#8ba2b6'">${label}</a>
        `).join("")}
      </div>
      <div class="page-sidebar-card">
        <h3>Steam 레벨</h3>
        <div style="text-align:center;padding:8px 0;">
          <div style="font-size:42px;font-weight:800;color:#66c0f4;">${level}</div>
          <div style="font-size:13px;color:#8ba2b6;margin-top:4px;">위시리스트, 리뷰, 팔로우 활동으로 레벨이 올라갑니다.</div>
        </div>
      </div>
    </aside>
  </div>
`;
