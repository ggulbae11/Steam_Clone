import{S as e,T as t,_ as n,b as r,d as i,f as a,h as o,v as s,x as c}from"./discovery-DSmZTRpY.js";var l=document.getElementById(`preview`),u=document.getElementById(`preview-img`),d=document.getElementById(`preview-title`),f=document.getElementById(`preview-tags`),p=document.getElementById(`preview-desc`);function m(e){return e.price===0?`<span class="final-price">${c(`free_to_play`)}</span>`:e.discount?`
    <div class="discount">
      <span class="discount-percent">-${e.discount}%</span>
      <span class="original-price">$${e.price.toFixed(2)}</span>
      <span class="final-price">$${t(e.price,e.discount)}</span>
    </div>
  `:`<span class="final-price">$${e.price.toFixed(2)}</span>`}function h(e,t){l&&(l.style.display=`grid`,l.style.left=`${e.pageX+20}px`,l.style.top=`${e.pageY+20}px`,u.src=t.image,d.textContent=t.title,f.innerHTML=r(t.tags).map(e=>`<span>${e}</span>`).join(``),p.textContent=n(t))}function g(){l&&(l.style.display=`none`)}function _(e,t){let n=i(e.id),r=document.createElement(`button`);return r.type=`button`,r.className=`wishlist-btn ${n?`is-active`:``}`,r.textContent=c(n?`wishlisted`:`add_to_wishlist`),r.addEventListener(`click`,n=>{n.stopPropagation();let i=a(e.id);r.classList.toggle(`is-active`,i.isWishlisted),r.textContent=i.isWishlisted?c(`wishlisted`):c(`add_to_wishlist`),t?.(e,i.isWishlisted)}),r}function v(t,r=`default`,i={}){let{onHide:a,onWishlistChange:l}=i,u=document.createElement(`article`);u.className=`game-card game-card-${r}`,u.innerHTML=`
    <img src="${t.image}" alt="${t.title}" />
    <div class="game-info">
      <div class="game-card-topline">
        <span class="game-category">${o(t.category)}</span>
        <span class="game-review">${s(t.reviewSummary)}</span>
      </div>
      <h4 class="game-title">${t.title}</h4>
      <p class="game-summary">${n(t)}</p>
      <div class="game-price">${m(t)}</div>
      <div class="game-card-actions">
        <a class="view-link" href="/game.html?id=${t.id}">${c(`view_details`)}</a>
        <div class="game-card-buttons">
          ${a?`<button class="hide-game-btn" type="button">${c(`hide`)}</button>`:``}
          <button class="add-cart">${c(`add_to_cart`)}</button>
        </div>
      </div>
    </div>
  `,u.querySelector(`.game-card-buttons`).prepend(_(t,l)),u.addEventListener(`click`,e=>{e.target.closest(`button`)||e.target.closest(`a`)||(window.location.href=`/game.html?id=${t.id}`)}),u.addEventListener(`mouseenter`,e=>h(e,t)),u.addEventListener(`mousemove`,e=>h(e,t)),u.addEventListener(`mouseleave`,g);let d=u.querySelector(`.add-cart`);return d.addEventListener(`click`,n=>{n.stopPropagation(),e(t),d.textContent=c(`in_cart`),d.disabled=!0}),a&&u.querySelector(`.hide-game-btn`).addEventListener(`click`,e=>{e.stopPropagation(),a(t)}),u}function y(e,t,n={}){e.innerHTML=``,t.forEach(t=>e.appendChild(v(t,`default`,n)))}function b(e,t,n={}){e.innerHTML=``,t.forEach(t=>e.appendChild(v(t,`compact`,n)))}function x(e,t){e.innerHTML=``,t.forEach(t=>{let r=document.createElement(`a`);r.className=`deal-card`,r.href=`/game.html?id=${t.id}`,r.innerHTML=`
      <img src="${t.image}" alt="${t.title}" />
      <div class="deal-card-body">
        <p class="deal-kicker">${c(`special_offers`)}</p>
        <h4>${t.title}</h4>
        <p>${n(t)}</p>
        <div class="game-price">${m(t)}</div>
      </div>
    `,e.appendChild(r)})}function S(e,t){e.innerHTML=``,t.forEach(t=>{let n=document.createElement(`a`);n.className=`compact-item`,n.href=`/game.html?id=${t.id}`,n.innerHTML=`
      <img src="${t.image}" alt="${t.title}" />
      <div>
        <strong>${t.title}</strong>
        <span>${o(t.category)} · ${s(t.reviewSummary)}</span>
      </div>
    `,e.appendChild(n)})}function C(e,t,n=`All`,r=()=>{}){e.innerHTML=``,[`All`,...[...new Set(t.map(e=>e.category))]].forEach(t=>{let i=document.createElement(`button`);i.className=`genre-pill`,i.type=`button`,i.textContent=t===`All`?c(`all_filter`):o(t),i.classList.toggle(`is-active`,t===n),i.addEventListener(`click`,()=>r(t)),e.appendChild(i)})}function w(e,t){e.innerHTML=``,t.forEach(t=>{let n=document.createElement(`article`);n.className=`promo-card promo-${t.accent}`,n.innerHTML=`
      <p class="section-kicker">${t.title}</p>
      <h3>${t.description}</h3>
    `,e.appendChild(n)})}function T(e,t,n){if(e.innerHTML=``,!t.length){e.innerHTML=`<p class="empty-copy">${c(`recent_searches_empty`)}</p>`;return}t.forEach(t=>{let r=document.createElement(`button`);r.type=`button`,r.className=`history-pill`,r.textContent=t,r.addEventListener(`click`,()=>n(t)),e.appendChild(r)})}function E(e,t,n,i){e.innerHTML=``,t.forEach(t=>{let a=document.createElement(`button`);a.type=`button`,a.className=`tag-pill`,a.textContent=r([t])[0],a.classList.toggle(`is-active`,t===n),a.addEventListener(`click`,()=>i(t)),e.appendChild(a)})}export{w as a,b as c,C as i,x as n,T as o,y as r,E as s,S as t};