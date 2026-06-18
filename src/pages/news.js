import { initShell } from "../components/shell.js";
import { games } from "../data/games.js";
import { applyTranslations, localizeCategory, t } from "../utils/i18n.js";

initShell({ activeNav: "store", showSearch: true });
applyTranslations();

const patchTypes = ["업데이트", "패치노트", "공지", "이벤트", "DLC 출시"];
const headlines = [
  (g) => `${g.title} 대규모 업데이트 — 신규 콘텐츠 및 밸런스 조정`,
  (g) => `${g.title} 패치 1.5 출시 — 버그 수정 및 성능 개선`,
  (g) => `${g.title} 시즌 이벤트 시작 — 한정 아이템 획득 가능`,
  (g) => `${g.developer}가 ${g.title} 로드맵 공개`,
  (g) => `${g.title} 신규 DLC 출시 — 추가 스토리 및 무기`,
];
const summaries = [
  "이번 업데이트에는 플레이어 커뮤니티의 오랜 요청을 반영한 대규모 변경 사항이 포함되어 있습니다.",
  "전반적인 성능이 개선되고 알려진 충돌 문제가 수정되었습니다. 업데이트 후 재시작을 권장합니다.",
  "특별 이벤트 기간 동안 전용 미션을 완료하면 한정 코스튬을 획득할 수 있습니다.",
  "개발사가 향후 6개월간의 개발 로드맵을 공식 커뮤니티 페이지에 공개했습니다.",
  "새로운 챕터와 독점 무기가 추가된 DLC가 출시되었습니다. 기존 구매자는 특별 할인을 받을 수 있습니다.",
];

function buildNewsList() {
  const list = document.getElementById("news-list");
  const newsGames = [...games].sort(() => Math.random() - 0.5);

  list.innerHTML = newsGames.map((g, i) => {
    const daysAgo = Math.floor(Math.random() * 14);
    const dateStr = daysAgo === 0 ? "오늘" : `${daysAgo}일 전`;
    const type = patchTypes[i % patchTypes.length];
    const title = headlines[i % headlines.length](g);
    const summary = summaries[i % summaries.length];

    return `
      <a class="news-article" href="/game.html?id=${g.id}">
        <img src="${g.image}" alt="${g.title}" />
        <div>
          <div class="news-article-meta">${type} · ${dateStr} · ${localizeCategory(g.category)}</div>
          <div class="news-article-title">${title}</div>
          <div class="news-article-summary">${summary}</div>
        </div>
      </a>
    `;
  }).join("");
}

function buildCategories() {
  const el = document.getElementById("news-categories");
  const cats = [...new Set(games.map((g) => g.category))];
  el.innerHTML = cats.map((cat) => `
    <a href="/search.html?category=${cat}"
       style="display:block;padding:7px 0;font-size:14px;color:#8ba2b6;text-decoration:none;border-bottom:1px solid rgba(255,255,255,0.05);transition:color 0.12s;"
       onmouseover="this.style.color='#66c0f4'" onmouseout="this.style.color='#8ba2b6'">
      ${localizeCategory(cat)}
    </a>
  `).join("");
}

function buildRecentUpdates() {
  const el = document.getElementById("recent-updates");
  const recent = games.slice(0, 4);
  el.innerHTML = recent.map((g) => `
    <a href="/game.html?id=${g.id}" style="display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.05);text-decoration:none;">
      <img src="${g.image}" style="width:44px;height:28px;object-fit:cover;border-radius:4px;" alt="${g.title}" />
      <div>
        <div style="font-size:13px;font-weight:600;color:#c6d4df;">${g.title}</div>
        <div style="font-size:11px;color:#4e6070;">방금 전</div>
      </div>
    </a>
  `).join("");
}

buildNewsList();
buildCategories();
buildRecentUpdates();
