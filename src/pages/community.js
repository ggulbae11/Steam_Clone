import { initShell } from "../components/shell.js";
import { games } from "../data/games.js";
import { applyTranslations, localizeCategory, localizeReview, t } from "../utils/i18n.js";
import { getSession } from "../utils/session.js";

initShell({ activeNav: "community", showSearch: true });
applyTranslations();

const LIKES_KEY = "steam_clone_community_likes";

function getLikes() {
  try { return JSON.parse(localStorage.getItem(LIKES_KEY)) ?? {}; } catch { return {}; }
}
function saveLikes(data) { localStorage.setItem(LIKES_KEY, JSON.stringify(data)); }

const session = getSession();

const postTemplates = [
  (g) => `${g.title}를 드디어 클리어했습니다! 정말 최고의 경험이었어요. 이 게임 좋아하시는 분 계신가요?`,
  (g) => `${g.title} 추천합니다. ${localizeCategory(g.category)} 장르 좋아하시면 무조건 해보세요.`,
  (g) => `${g.title} 패치 이후로 훨씬 좋아졌네요. 개발사가 피드백을 잘 반영한 것 같습니다.`,
  (g) => `${g.title} 멀티 같이 할 분 구합니다! 항상 솔로로만 해서 아쉬웠는데...`,
  (g) => `${g.title} 처음 해봤는데 ${localizeReview(g.reviewSummary)} 이유를 알겠네요. 대단합니다.`,
];

const authorNames = ["TarnishedKim", "NightV_Player", "SteamUser42", "GamerPro99", "IndieHunter", "RPGMaster", "SpeedRunner_K", "CasualGamer"];

function buildFeed() {
  const feedGames = [...games].sort(() => Math.random() - 0.5).slice(0, 12);
  const likes = getLikes();
  const feed = document.getElementById("community-feed");

  feed.innerHTML = feedGames.map((game, i) => {
    const author = authorNames[i % authorNames.length];
    const text = postTemplates[i % postTemplates.length](game);
    const postId = `${game.id}-${i}`;
    const likeCount = (likes[postId]?.count ?? 0) + Math.floor(Math.random() * 40 + 1);
    const liked = likes[postId]?.liked ?? false;
    const daysAgo = Math.floor(Math.random() * 7) + 1;

    return `
      <div class="community-post" data-post="${postId}" data-base="${likeCount}">
        <div class="community-avatar">${author[0]}</div>
        <div class="community-post-body">
          <div class="community-post-header">
            <span class="community-post-author">${author}</span>
            <a class="community-post-game" href="/game.html?id=${game.id}">${game.title}</a>
            <span class="community-post-date">${daysAgo}일 전</span>
          </div>
          <p class="community-post-text">${text}</p>
          <div class="community-post-meta">
            <button class="like-btn ${liked ? "is-liked" : ""}" data-post="${postId}" data-liked="${liked}">
              👍 좋아요 <span class="like-count">${likeCount}</span>
            </button>
            <button onclick="navigator.clipboard?.writeText(window.location.href)">공유</button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  feed.querySelectorAll(".like-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const postId = btn.dataset.post;
      const current = getLikes();
      const wasLiked = btn.dataset.liked === "true";
      const base = parseInt(btn.closest(".community-post").dataset.base, 10);

      current[postId] = { liked: !wasLiked, count: base };
      saveLikes(current);

      btn.dataset.liked = String(!wasLiked);
      btn.classList.toggle("is-liked", !wasLiked);
      btn.querySelector(".like-count").textContent = wasLiked ? base - 1 : base + 1;
    });
  });
}

function buildPopular() {
  const list = document.getElementById("popular-list");
  const top = [...games].sort((a, b) =>
    Number(b.reviewCount.replace(/,/g, "")) - Number(a.reviewCount.replace(/,/g, ""))
  ).slice(0, 5);

  list.innerHTML = top.map((g, i) => `
    <a href="/game.html?id=${g.id}" style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.05);text-decoration:none;color:inherit;">
      <span style="color:#66c0f4;font-weight:800;font-size:18px;width:24px;flex-shrink:0;">${i + 1}</span>
      <img src="${g.image}" style="width:50px;height:30px;object-fit:cover;border-radius:4px;" alt="${g.title}" />
      <div>
        <div style="font-size:13px;font-weight:600;color:#c6d4df;">${g.title}</div>
        <div style="font-size:11px;color:#4e6070;">${localizeReview(g.reviewSummary)}</div>
      </div>
    </a>
  `).join("");
}

function buildTagCloud() {
  const cloud = document.getElementById("tag-cloud");
  const tagCounts = new Map();
  games.forEach((g) => g.tags.forEach((tag) => tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1)));
  const top = [...tagCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 15);

  cloud.innerHTML = top.map(([tag, count]) => `
    <a href="/search.html?tag=${encodeURIComponent(tag)}"
       style="padding:5px 12px;border-radius:20px;background:rgba(102,192,244,0.1);border:1px solid rgba(102,192,244,0.2);color:#66c0f4;font-size:12px;font-weight:600;text-decoration:none;transition:background 0.15s;"
       onmouseover="this.style.background='rgba(102,192,244,0.18)'"
       onmouseout="this.style.background='rgba(102,192,244,0.1)'">${tag} <span style="color:#4e6070;">${count}</span></a>
  `).join("");
}

buildFeed();
buildPopular();
buildTagCloud();
