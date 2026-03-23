import{S as e,T as t,_ as n,b as r,c as i,d as a,f as o,g as s,h as c,l,n as u,p as d,t as f,v as p,w as m,x as h}from"./discovery-DSmZTRpY.js";import{t as g}from"./games-B9F_fvcS.js";import{a as _,c as v,i as y,n as b,o as x,r as S,s as C,t as w}from"./gameDetails-K_8-C3wg.js";i({activeNav:`store`,showSearch:!0,onSearchSubmit:e=>{e&&f(e),l(e)}}),m(),d();var T=document.getElementById(`game-detail`),E=new URLSearchParams(window.location.search),D=Number(E.get(`id`)),O=g.find(e=>e.id===D);function k(e){return e.price===0?`<span class="final-price">${h(`free_to_play`)}</span>`:e.discount?`
    <span class="discount-percent">-${e.discount}%</span>
    <span class="original-price">$${e.price.toFixed(2)}</span>
    <span class="final-price">$${t(e.price,e.discount)}</span>
  `:`<span class="final-price">$${e.price.toFixed(2)}</span>`}function A(){T.innerHTML=`
    <div class="detail-shell">
      <div class="not-found">
        <h1>${h(`game_not_found`)}</h1>
        <p>${h(`game_not_found_copy`)}</p>
      </div>
    </div>
  `}function j(e){return g.filter(t=>t.id!==e.id&&t.category===e.category).slice(0,4).map(e=>`
        <a class="related-card" href="/game.html?id=${e.id}">
          <img src="${e.image}" alt="${e.title}" />
          <div class="related-card-body">
            <div class="related-card-content">
              <div class="related-card-title">${e.title}</div>
              <div class="related-card-meta">${n(e)}</div>
            </div>
            <div class="related-card-price game-price">${k(e)}</div>
          </div>
        </a>
      `).join(``)}function M(e){return y(e).map(e=>`
        <tr>
          <td>${e.language}</td>
          <td>${e.interface?h(`yes`):h(`no`)}</td>
          <td>${e.audio?h(`yes`):h(`no`)}</td>
          <td>${e.subtitles?h(`yes`):h(`no`)}</td>
        </tr>
      `).join(``)}function N(e){return e.map(e=>`<li>${e}</li>`).join(``)}function P(t){let i=[t.heroImage||t.image,t.image,t.heroImage||t.image],l=x(t),u=S(t),d=b(t),f=w(t),m=_(t),g=v(t),y=C(t),E=a(t.id);T.innerHTML=`
    <div class="detail-shell">
      <div class="detail-page">
        <section class="detail-hero" style="background-image: url('${t.heroImage||t.image}');">
          <div class="detail-hero-content">
            <div class="detail-copy">
              <div class="detail-badges">
                <span class="detail-badge">${p(t.reviewSummary)}</span>
                <span class="detail-badge">${c(t.category)}</span>
                <span class="detail-badge">${y.friendActivity}</span>
              </div>
              <h1>${t.title}</h1>
              <p>${s(t)}</p>
              <div class="detail-tags">
                ${r(t.tags).map(e=>`<span class="detail-tag">${e}</span>`).join(``)}
              </div>
              <div class="community-line">${y.queueReason}</div>
            </div>

            <aside class="purchase-panel">
              <p class="section-kicker">${h(`purchase_options`)}</p>
              <h2>${h(`buy`)} ${t.title}</h2>
              <p>${n(t)}</p>
              <div class="purchase-price game-price">${k(t)}</div>
              <div class="detail-platforms">
                ${t.platforms.map(e=>`<span class="detail-platform">${e}</span>`).join(``)}
              </div>
              <div class="detail-actions">
                <button id="add-cart-btn" class="add-cart purchase-button" type="button">${h(`add_to_cart`)}</button>
                <button id="wishlist-btn" class="wishlist-btn ${E?`is-active`:``}" type="button">
                  ${h(E?`wishlisted`:`add_to_wishlist`)}
                </button>
                <button class="subtle-action" type="button">${h(`follow`)}</button>
              </div>
            </aside>
          </div>
        </section>

        <div class="detail-body">
          <div class="detail-content">
            <section class="detail-panel">
              <h3>${h(`review_summary`)}</h3>
              <div class="review-summary-grid">
                <div class="review-summary-card">
                  <span class="detail-meta-label">${h(`recent_reviews`)}</span>
                  <strong>${l.recentSummary}</strong>
                  <p>${l.recentCount}</p>
                </div>
                <div class="review-summary-card">
                  <span class="detail-meta-label">${h(`all_reviews`)}</span>
                  <strong>${l.overallSummary}</strong>
                  <p>${l.overallCount}</p>
                </div>
              </div>
            </section>

            <section class="detail-panel">
              <h3>${h(`about_this_game`)}</h3>
              <p class="detail-description">${s(t)}</p>
            </section>

            <section class="detail-panel">
              <h3>${h(`gameplay_features`)}</h3>
              <div class="feature-grid">
                ${u.map(e=>`<span class="feature-badge">${e}</span>`).join(``)}
              </div>
            </section>

            <section class="detail-panel">
              <h3>${h(`available_editions`)}</h3>
              <div class="edition-grid">
                ${d.map(e=>`
                      <div class="edition-card">
                        <strong>${e.name}</strong>
                        <p>${e.description}</p>
                        <span>$${e.price.toFixed(2)}</span>
                      </div>
                    `).join(``)}
              </div>
            </section>

            <section class="detail-panel">
              <h3>${h(`dlc_soundtrack`)}</h3>
              <div class="edition-grid">
                ${f.map(e=>`
                      <div class="edition-card">
                        <strong>${e.title}</strong>
                        <p>${e.description}</p>
                        <span>$${e.price.toFixed(2)}</span>
                      </div>
                    `).join(``)}
              </div>
            </section>

            <section class="detail-panel">
              <h3>${h(`screenshots`)}</h3>
              <div class="detail-gallery">
                ${i.map((e,n)=>`
                      <div class="detail-gallery-card">
                        <img src="${e}" alt="${t.title} screenshot ${n+1}" />
                        <span>${r(t.tags)[n%t.tags.length]}</span>
                      </div>
                    `).join(``)}
              </div>
            </section>

            <section class="detail-panel">
              <h3>${h(`system_requirements`)}</h3>
              <div class="requirements-grid">
                <div class="requirements-card">
                  <span class="detail-meta-label">${h(`minimum`)}</span>
                  <ul>${N(g.minimum)}</ul>
                </div>
                <div class="requirements-card">
                  <span class="detail-meta-label">${h(`recommended`)}</span>
                  <ul>${N(g.recommended)}</ul>
                </div>
              </div>
            </section>
          </div>

          <aside class="detail-sidebar">
            <section class="detail-sidebar-panel">
              <h3>${h(`game_details`)}</h3>
              <div class="detail-meta">
                <div class="detail-meta-row">
                  <span class="detail-meta-label">${h(`developer`)}</span>
                  <span class="detail-meta-value">${t.developer}</span>
                </div>
                <div class="detail-meta-row">
                  <span class="detail-meta-label">${h(`publisher`)}</span>
                  <span class="detail-meta-value">${t.publisher}</span>
                </div>
                <div class="detail-meta-row">
                  <span class="detail-meta-label">${h(`release_date`)}</span>
                  <span class="detail-meta-value">${t.releaseDate}</span>
                </div>
                <div class="detail-meta-row">
                  <span class="detail-meta-label">${h(`user_reviews`)}</span>
                  <span class="detail-meta-value">${p(t.reviewSummary)} (${t.reviewCount})</span>
                </div>
              </div>
            </section>

            <section class="detail-sidebar-panel">
              <h3>${h(`language_support`)}</h3>
              <div class="language-table-wrap">
                <table class="language-table">
                  <thead>
                    <tr>
                      <th>${h(`language`)}</th>
                      <th>${h(`interface`)}</th>
                      <th>${h(`audio`)}</th>
                      <th>${h(`subtitles`)}</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${M(t)}
                  </tbody>
                </table>
              </div>
            </section>

            <section class="detail-sidebar-panel">
              <h3>${h(`developer_news`)}</h3>
              <div class="news-list">
                ${m.map(e=>`
                      <article class="news-card">
                        <strong>${e.title}</strong>
                        <p>${e.summary}</p>
                        <a href="#">${e.linkText}</a>
                      </article>
                    `).join(``)}
              </div>
            </section>

            <section class="detail-sidebar-panel">
              <h3>${h(`more_like_this`)}</h3>
              <div class="related-grid">${j(t)}</div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  `;let D=document.getElementById(`add-cart-btn`),O=document.getElementById(`wishlist-btn`);D.addEventListener(`click`,()=>{e(t),D.textContent=h(`in_cart`),D.disabled=!0}),O.addEventListener(`click`,()=>{let e=o(t.id);O.classList.toggle(`is-active`,e.isWishlisted),O.textContent=e.isWishlisted?h(`wishlisted`):h(`add_to_wishlist`)})}O?(u(O.id),P(O)):A();