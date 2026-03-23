import { getDiscountPrice } from "../../utils/price.js";

function createPriceMarkup(game) {
  if (game.price === 0) {
    return `<span class="hero-price-value">Free to Play</span>`;
  }

  if (!game.discount) {
    return `<span class="hero-price-value">$${game.price.toFixed(2)}</span>`;
  }

  return `
    <span class="discount-percent">-${game.discount}%</span>
    <span class="original-price">$${game.price.toFixed(2)}</span>
    <span class="hero-price-value">$${getDiscountPrice(game.price, game.discount)}</span>
  `;
}

function renderSpotlight(spotlight, game) {
  if (!spotlight) {
    return;
  }

  spotlight.innerHTML = `
    <a class="spotlight-card" href="/game.html?id=${game.id}">
      <img src="${game.image}" alt="${game.title}" />
      <div class="spotlight-content">
        <p class="spotlight-kicker">Now on Steam</p>
        <h3>${game.title}</h3>
        <p>${game.shortDescription}</p>
        <div class="spotlight-tags">
          ${game.tags.map((tag) => `<span>${tag}</span>`).join("")}
        </div>
      </div>
    </a>
  `;
}

export function initFeaturedSlider({ games, track, prevButton, nextButton, spotlight }) {
  if (!games.length) {
    track.innerHTML = `<div class="slide-empty">No featured games available right now.</div>`;
    if (spotlight) {
      spotlight.innerHTML = "";
    }
    return;
  }

  if (track.__steamSliderInterval) {
    clearInterval(track.__steamSliderInterval);
  }

  let currentIndex = 0;

  function renderSlide() {
    const game = games[currentIndex];

    track.innerHTML = `
      <a class="slide slide-link" href="/game.html?id=${game.id}" style="background-image: linear-gradient(120deg, rgba(19, 29, 40, 0.14), rgba(19, 29, 40, 0.6)), url('${game.heroImage || game.image}');">
        <div class="slide-overlay">
          <div class="slide-copy">
            <p class="slide-kicker">Featured title</p>
            <h2>${game.title}</h2>
            <p class="slide-description">${game.longDescription}</p>
            <div class="slide-tags">
              ${game.tags.map((tag) => `<span>${tag}</span>`).join("")}
            </div>
            <div class="slide-price">${createPriceMarkup(game)}</div>
          </div>
        </div>
      </a>
    `;

    renderSpotlight(spotlight, game);
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % games.length;
    renderSlide();
  }

  function prevSlide() {
    currentIndex = (currentIndex - 1 + games.length) % games.length;
    renderSlide();
  }

  prevButton.onclick = prevSlide;
  nextButton.onclick = nextSlide;
  track.__steamSliderInterval = setInterval(nextSlide, 5000);
  renderSlide();
}
