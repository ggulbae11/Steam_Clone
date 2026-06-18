import { initShell } from "../components/shell.js";
import { applyTranslations } from "../utils/i18n.js";
import { createGameCard } from "../components/GameCard/renderGames.js";

initShell({ activeNav: "store", showSearch: false });
applyTranslations();

const form = document.getElementById("ai-form");
const questionEl = document.getElementById("ai-question");
const submitBtn = document.getElementById("ai-submit");
const resultsEl = document.getElementById("ai-results");

document.querySelectorAll(".ai-example-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    questionEl.value = chip.textContent.trim();
    questionEl.focus();
  });
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const question = questionEl.value.trim();
  if (!question) return;

  submitBtn.disabled = true;
  submitBtn.textContent = "분석 중...";
  resultsEl.innerHTML = `
    <div class="ai-loading">
      <div class="ai-spinner"></div>
      <span>AI가 게임을 분석하고 있어요...</span>
    </div>
  `;

  try {
    const res = await fetch("/api/ai/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    });

    const data = await res.json();

    if (!res.ok) {
      if (res.status === 503) {
        showNoKey();
      } else {
        showError(data.error ?? "알 수 없는 오류가 발생했습니다.");
      }
      return;
    }

    renderResults(data);
  } catch {
    showError("서버에 연결할 수 없습니다. 백엔드 서버가 실행 중인지 확인해주세요.");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "게임 찾기";
  }
});

function renderResults({ games, reason }) {
  resultsEl.innerHTML = "";

  if (!games?.length) {
    showError("조건에 맞는 게임을 찾지 못했습니다. 다른 표현으로 다시 시도해보세요.");
    return;
  }

  if (reason) {
    const reasonEl = document.createElement("div");
    reasonEl.className = "ai-reason";
    reasonEl.innerHTML = `<span class="ai-reason-icon">🤖</span><span>${reason}</span>`;
    resultsEl.appendChild(reasonEl);
  }

  const heading = document.createElement("p");
  heading.className = "ai-results-heading";
  heading.textContent = `추천 게임 ${games.length}개`;
  resultsEl.appendChild(heading);

  const grid = document.createElement("div");
  grid.className = "game-grid";
  games.forEach((game) => grid.appendChild(createGameCard(game)));
  resultsEl.appendChild(grid);
}

function showError(message) {
  resultsEl.innerHTML = `<div class="ai-error">${message}</div>`;
}

function showNoKey() {
  resultsEl.innerHTML = `
    <div class="ai-no-key">
      <strong>Gemini API 키가 설정되지 않았습니다.</strong><br/>
      프로젝트 루트의 <code>.env</code> 파일에서<br/>
      <code>GEMINI_API_KEY=발급받은_키</code> 를 입력한 후 서버를 재시작해주세요.<br/><br/>
      API 키는 <strong>Google AI Studio</strong>에서 무료로 발급받을 수 있습니다.
    </div>
  `;
}
