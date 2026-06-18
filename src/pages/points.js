import { initShell } from "../components/shell.js";
import { applyTranslations, t } from "../utils/i18n.js";
import { getSession } from "../utils/session.js";
import { apiPost, getToken } from "../utils/api.js";

initShell({ activeNav: "store", showSearch: false });
applyTranslations();

const POINTS_KEY = "steam_clone_points";
const OWNED_KEY = "steam_clone_owned_items";

function getPoints() {
  return parseInt(localStorage.getItem(POINTS_KEY) ?? "1000", 10);
}
function setPoints(n) { localStorage.setItem(POINTS_KEY, String(n)); }
function getOwned() {
  try { return JSON.parse(localStorage.getItem(OWNED_KEY)) ?? []; } catch { return []; }
}
function addOwned(id) {
  const o = getOwned(); o.push(id);
  localStorage.setItem(OWNED_KEY, JSON.stringify(o));
}

const items = [
  { id: "bg_space",    icon: "🌌", name: "우주 프로필 배경",    desc: "별빛 우주를 담은 신비로운 프로필 배경", cost: 200 },
  { id: "badge_fire",  icon: "🔥", name: "불꽃 뱃지",          desc: "강렬한 불꽃이 담긴 특별 프로필 뱃지",  cost: 150 },
  { id: "avatar_cat",  icon: "🐱", name: "고양이 아바타 테두리", desc: "귀여운 고양이 캐릭터 아바타 액자",     cost: 300 },
  { id: "emote_gg",    icon: "👾", name: "GG 이모티콘",         desc: "채팅에서 사용 가능한 레트로 이모티콘",  cost: 100 },
  { id: "bg_cyber",    icon: "🌆", name: "사이버펑크 배경",     desc: "네온빛 도시를 배경으로 한 프로필 배경", cost: 250 },
  { id: "badge_star",  icon: "⭐", name: "스타 컬렉터 뱃지",    desc: "100개 이상 게임을 위시리스트에 담은 증표", cost: 500 },
  { id: "emote_lol",   icon: "😂", name: "웃음 이모티콘 팩",    desc: "다양한 감정을 표현하는 이모티콘 5종 세트", cost: 180 },
  { id: "avatar_robot",icon: "🤖", name: "로봇 아바타 테두리",  desc: "미래지향적인 로봇 캐릭터 아바타 액자",   cost: 320 },
  { id: "bg_forest",   icon: "🌲", name: "숲속 배경",          desc: "고요한 숲 속의 풍경을 담은 프로필 배경",  cost: 220 },
  { id: "badge_diamond",icon:"💎", name: "다이아몬드 뱃지",     desc: "진귀한 다이아몬드를 형상화한 프리미엄 뱃지", cost: 750 },
  { id: "emote_fire",  icon: "🔥", name: "파이어 이모티콘",     desc: "격한 반응에 쓰기 좋은 불꽃 이모티콘",   cost: 120 },
  { id: "bg_galaxy",   icon: "🪐", name: "갤럭시 배경",        desc: "토성과 행성들이 떠 있는 은하계 배경",    cost: 280 },
];

function render() {
  const pts = getPoints();
  const owned = getOwned();
  document.getElementById("points-display").textContent = pts.toLocaleString();

  const grid = document.getElementById("points-grid");
  grid.innerHTML = items.map((item) => {
    const isOwned = owned.includes(item.id);
    const canBuy = pts >= item.cost && !isOwned;

    return `
      <div class="points-item" id="item-${item.id}">
        <div class="points-item-icon">${item.icon}</div>
        <div class="points-item-name">${item.name}</div>
        <div class="points-item-desc">${item.desc}</div>
        <div class="points-item-cost">${isOwned ? "보유 중" : `${item.cost.toLocaleString()} pts`}</div>
        <button class="points-buy-btn" data-id="${item.id}" data-cost="${item.cost}" ${!canBuy ? "disabled" : ""}>
          ${isOwned ? "✓ 획득 완료" : canBuy ? "구매하기" : "포인트 부족"}
        </button>
      </div>
    `;
  }).join("");

  grid.querySelectorAll(".points-buy-btn:not([disabled])").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.id;
      const cost = parseInt(btn.dataset.cost, 10);
      const cur = getPoints();
      if (cur < cost) return;

      if (getToken()) {
        try {
          await apiPost("/api/user/points/purchase", { itemId: id, cost });
        } catch {
          // Fall through to localStorage on server error
        }
      }
      setPoints(cur - cost);
      addOwned(id);
      render();
    });
  });
}

render();
