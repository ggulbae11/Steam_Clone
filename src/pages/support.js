import { initShell } from "../components/shell.js";
import { applyTranslations } from "../utils/i18n.js";

initShell({ activeNav: "support", showSearch: false });
applyTranslations();

const faqs = [
  {
    q: "계정에 로그인할 수 없어요.",
    a: "사용자명과 비밀번호를 다시 확인해 주세요. 비밀번호는 대소문자를 구분합니다. 계정이 없다면 회원가입 페이지에서 새 계정을 만들 수 있습니다.",
  },
  {
    q: "장바구니에 담은 게임이 사라졌어요.",
    a: "Steam Clone은 브라우저의 localStorage를 사용합니다. 브라우저 데이터를 지우거나 다른 브라우저를 사용하면 장바구니 내용이 초기화될 수 있습니다.",
  },
  {
    q: "게임 가격은 실제 가격인가요?",
    a: "이 사이트는 Steam 클론 프로젝트로, 표시된 가격과 게임 정보는 데모 목적으로만 사용됩니다. 실제 구매는 지원하지 않습니다.",
  },
  {
    q: "위시리스트는 어디서 확인하나요?",
    a: "헤더의 '위시리스트' 링크를 클릭하거나, 로그인 후 프로필 메뉴에서 위시리스트를 선택하면 저장한 게임 목록을 볼 수 있습니다.",
  },
  {
    q: "리뷰를 작성하려면 어떻게 해야 하나요?",
    a: "로그인 후 게임 상세 페이지 하단의 '사용자 리뷰' 섹션에서 추천 또는 비추천을 선택하고 리뷰를 작성할 수 있습니다. 게임당 한 개의 리뷰만 작성 가능합니다.",
  },
  {
    q: "Steam 포인트는 어떻게 얻나요?",
    a: "이 클론 프로젝트에서는 시작 시 1,000 포인트가 기본으로 제공됩니다. 실제 Steam에서는 게임 구매 시 결제 금액의 일정 비율이 포인트로 적립됩니다.",
  },
  {
    q: "언어를 변경하고 싶어요.",
    a: "헤더 오른쪽의 언어 선택 드롭다운에서 English 또는 한국어를 선택할 수 있습니다. 로그인 상태라면 계정 설정 페이지에서도 변경할 수 있습니다.",
  },
  {
    q: "탐색 대기열이란 무엇인가요?",
    a: "탐색 대기열은 위시리스트, 태그, 최근 조회 기록을 바탕으로 개인화된 게임을 하나씩 보여주는 기능입니다. 관심 없는 게임은 숨기거나 위시리스트에 추가할 수 있습니다.",
  },
  {
    q: "모든 데이터를 초기화하고 싶어요.",
    a: "계정 설정 페이지의 '위험 구역' 섹션에서 장바구니, 위시리스트 초기화 및 모든 데이터 초기화를 할 수 있습니다.",
  },
];

const list = document.getElementById("faq-list");
list.innerHTML = faqs.map((faq, i) => `
  <div class="faq-item" id="faq-${i}">
    <button class="faq-question" data-index="${i}">
      ${faq.q}
      <span class="faq-arrow">▼</span>
    </button>
    <div class="faq-answer">${faq.a}</div>
  </div>
`).join("");

list.querySelectorAll(".faq-question").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".faq-item");
    const isOpen = item.classList.contains("is-open");
    list.querySelectorAll(".faq-item").forEach((el) => el.classList.remove("is-open"));
    if (!isOpen) item.classList.add("is-open");
  });
});
