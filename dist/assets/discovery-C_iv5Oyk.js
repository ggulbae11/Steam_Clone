import{T as e,b as t,c as n,d as r,f as i,g as a,i as o,l as s,p as c,s as l,t as u,u as d,v as f,w as p,x as m}from"./discovery-DSmZTRpY.js";import{t as h}from"./games-B9F_fvcS.js";import{t as g}from"./renderGames-Dzpf0G8d.js";n({activeNav:`store`,showSearch:!0,onSearchSubmit:e=>{u(e),s(e)}}),p(),c();var _=document.getElementById(`queue-card`),v=document.getElementById(`queue-progress`),y=document.getElementById(`queue-wishlist`),b=0;function x(){let e=o();return h.filter(t=>!e.includes(t.id)).slice(0,12)}function S(t){return t.price===0?m(`free_to_play`):t.discount?`$${e(t.price,t.discount)} / -${t.discount}%`:`$${t.price.toFixed(2)}`}function C(){g(y,d().map(e=>h.find(t=>t.id===e)).filter(Boolean).slice(0,4))}function w(){let e=x(),n=e[b%Math.max(e.length,1)];if(!n){_.innerHTML=`
      <h2>${m(`discovery_queue`)}</h2>
      <p>${m(`recently_viewed_caption`)}</p>
    `,v.innerHTML=`<strong>0</strong><span>${m(`recent_searches_empty`)}</span>`,C();return}let o=r(n.id);_.innerHTML=`
    <img src="${n.heroImage||n.image}" alt="${n.title}" />
    <p class="section-kicker">${m(`recommended_for_you`)}</p>
    <h2>${n.title}</h2>
    <p>${a(n)}</p>
    <div class="queue-tags">
      ${t(n.tags).map(e=>`<span class="queue-tag">${e}</span>`).join(``)}
    </div>
    <p><strong>${S(n)}</strong> · ${f(n.reviewSummary)}</p>
    <div class="queue-actions">
      <a class="view-link" href="/game.html?id=${n.id}">${m(`view_details`)}</a>
      <button id="queue-next" class="subtle-action" type="button">${m(`discovery_queue`)}</button>
      <button id="queue-hide" class="subtle-action" type="button">${m(`hide`)}</button>
      <button id="queue-wishlist-btn" class="wishlist-btn ${o?`is-active`:``}" type="button">
        ${m(o?`wishlisted`:`add_to_wishlist`)}
      </button>
    </div>
  `,v.innerHTML=`
    <strong>${b+1} / ${e.length}</strong>
    <span>${e.length-b-1} ${m(`results`).toLowerCase()}</span>
  `,document.getElementById(`queue-next`).addEventListener(`click`,()=>{b=(b+1)%e.length,w()}),document.getElementById(`queue-hide`).addEventListener(`click`,()=>{l(n.id),w()}),document.getElementById(`queue-wishlist-btn`).addEventListener(`click`,()=>{i(n.id),w()}),C()}w();