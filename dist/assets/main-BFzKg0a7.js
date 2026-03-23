import{T as e,_ as t,a as n,c as r,h as i,i as a,l as o,o as s,p as c,r as ee,s as l,t as u,u as d,w as te,x as f}from"./discovery-DSmZTRpY.js";import{t as p}from"./games-B9F_fvcS.js";import{a as ne,c as m,i as h,n as g,o as _,r as v,s as y,t as b}from"./renderGames-Dzpf0G8d.js";import{s as re}from"./gameDetails-K_8-C3wg.js";function ie(t){return t.price===0?`<span class="hero-price-value">Free to Play</span>`:t.discount?`
    <span class="discount-percent">-${t.discount}%</span>
    <span class="original-price">$${t.price.toFixed(2)}</span>
    <span class="hero-price-value">$${e(t.price,t.discount)}</span>
  `:`<span class="hero-price-value">$${t.price.toFixed(2)}</span>`}function ae(e,t){e&&(e.innerHTML=`
    <a class="spotlight-card" href="/game.html?id=${t.id}">
      <img src="${t.image}" alt="${t.title}" />
      <div class="spotlight-content">
        <p class="spotlight-kicker">Now on Steam</p>
        <h3>${t.title}</h3>
        <p>${t.shortDescription}</p>
        <div class="spotlight-tags">
          ${t.tags.map(e=>`<span>${e}</span>`).join(``)}
        </div>
      </div>
    </a>
  `)}function oe({games:e,track:t,prevButton:n,nextButton:r,spotlight:i}){if(!e.length){t.innerHTML=`<div class="slide-empty">No featured games available right now.</div>`,i&&(i.innerHTML=``);return}t.__steamSliderInterval&&clearInterval(t.__steamSliderInterval);let a=0;function o(){let n=e[a];t.innerHTML=`
      <a class="slide slide-link" href="/game.html?id=${n.id}" style="background-image: linear-gradient(120deg, rgba(19, 29, 40, 0.14), rgba(19, 29, 40, 0.6)), url('${n.heroImage||n.image}');">
        <div class="slide-overlay">
          <div class="slide-copy">
            <p class="slide-kicker">Featured title</p>
            <h2>${n.title}</h2>
            <p class="slide-description">${n.longDescription}</p>
            <div class="slide-tags">
              ${n.tags.map(e=>`<span>${e}</span>`).join(``)}
            </div>
            <div class="slide-price">${ie(n)}</div>
          </div>
        </div>
      </a>
    `,ae(i,n)}function s(){a=(a+1)%e.length,o()}function c(){a=(a-1+e.length)%e.length,o()}n.onclick=c,r.onclick=s,t.__steamSliderInterval=setInterval(s,5e3),o()}var x=new URLSearchParams(window.location.search).get(`q`)??``;r({activeNav:`store`,showSearch:!0,searchValue:x,onSearchSubmit:e=>{e&&u(e),o(e)}}),te(),c();var S=document.getElementById(`global-search-input`),C=document.getElementById(`sort-select`),w=Array.from(document.querySelectorAll(`.filter-bar button`)),T=document.getElementById(`game-grid`),se=document.getElementById(`genre-list`),E=document.getElementById(`all-games-section`),D=document.getElementById(`all-games-caption`),O=document.getElementById(`price-filter`),k=document.getElementById(`platform-filter`),A=document.getElementById(`tag-filter`),j=document.getElementById(`discount-only-filter`),M=document.getElementById(`wishlist-only-filter`),N=document.getElementById(`clear-hidden-button`),P=document.getElementById(`recently-viewed-grid`),F=document.getElementById(`recent-search-list`),I=document.getElementById(`tag-explorer`),L=document.getElementById(`personalized-grid`),R=document.getElementById(`charts-grid`),z=document.getElementById(`friend-activity-list`),B=document.getElementById(`news-feed`),V=`All`,H=`All`,U=a();function W(t){return t.price===0?0:t.discount?Number(e(t.price,t.discount)):t.price}function G(){return p.filter(e=>!U.includes(e.id))}function K(){let e=new Map;return p.forEach(t=>{t.tags.forEach(t=>{e.set(t,(e.get(t)??0)+1)})}),[...e.entries()].sort((e,t)=>t[1]-e[1]).map(([e])=>e).slice(0,12)}function ce(){let e=K();A.innerHTML=`
    <option value="all">${f(`all_tags`)}</option>
    ${e.map(e=>`<option value="${e}">${e}</option>`).join(``)}
  `}function q(){E.scrollIntoView({behavior:`smooth`,block:`start`})}function le(e,t){return[e.title,e.category,e.developer,e.publisher,...e.tags??[]].join(` `).toLowerCase().includes(t)}function ue(e){let t=W(e),n=d(),r=O.value===`all`||O.value===`free`&&t===0||O.value===`paid`&&t>0||O.value===`under-20`&&t<20||O.value===`under-40`&&t<40,i=k.value===`all`||e.platforms.includes(k.value),a=A.value===`all`||e.tags.includes(A.value),o=!j.checked||e.discount>0,s=!M.checked||n.includes(e.id);return r&&i&&a&&o&&s}function de(){let e=S.value.trim().toLowerCase(),t=G().filter(t=>{let n=V===`All`||t.category===V,r=!e||le(t,e),i=H===`All`||t.tags.includes(H);return n&&r&&i&&ue(t)});switch(C.value){case`price-low`:t=t.sort((e,t)=>W(e)-W(t));break;case`price-high`:t=t.sort((e,t)=>W(t)-W(e));break;case`discount-high`:t=t.sort((e,t)=>t.discount-e.discount);break;case`wishlist-discount`:{let e=d();t=t.sort((t,n)=>{let r=Number(e.includes(t.id))*10+t.discount;return Number(e.includes(n.id))*10+n.discount-r});break}default:t=t.sort((e,t)=>{let n=Number(e.featured)*4+Number(e.topSeller)*3+Number(e.trending)*2+e.discount/10;return Number(t.featured)*4+Number(t.topSeller)*3+Number(t.trending)*2+t.discount/10-n})}return t}function fe(e){let t=S.value.trim();if(t){D.textContent=`${f(`search_results`)}: "${t}" · ${e.length} items`;return}if(H!==`All`){D.textContent=`${H} · ${e.length} items`;return}if(V!==`All`){D.textContent=`${i(V)} · ${e.length} items`;return}D.textContent=f(`all_games_caption_default`)}function J(){let e=de();v(T,e,{onHide:e=>{U=l(e.id),$(),q()}}),fe(e)}function Y(){w.forEach(e=>{e.classList.toggle(`is-active`,e.dataset.category===V)})}function X(){h(se,G(),V,e=>{V=e,Y(),X(),J(),q()})}function pe(){m(P,s().map(e=>p.find(t=>t.id===e)).filter(Boolean).filter(e=>!U.includes(e.id)).slice(0,6))}function Z(){_(F,n(),e=>{u(e),o(e)})}function Q(){y(I,K(),H,e=>{H=e===H?`All`:e,A.value=H===`All`?`all`:H,Q(),J(),q()})}function me(e){let t=s(),n=d(),r=t.map(e=>p.find(t=>t.id===e)).filter(Boolean).flatMap(e=>e.tags);v(L,e.filter(e=>r.some(t=>e.tags.includes(t))||n.includes(e.id)).slice(0,6))}function he(e){m(R,[...e].sort((e,t)=>Number(t.reviewCount.replaceAll(`,`,``))-Number(e.reviewCount.replaceAll(`,`,``))).slice(0,6))}function ge(e){z.innerHTML=e.slice(0,4).map(e=>{let t=re(e);return`
        <article class="activity-card">
          <strong>${t.friendActivity}</strong>
          <p>${e.title}</p>
          <span>${t.queueReason}</span>
        </article>
      `}).join(``)}function _e(e){B.innerHTML=e.slice(0,4).map(e=>`
        <article class="news-feed-card">
          <strong>${e.title} ${f(`news`)}</strong>
          <p>${t(e)}</p>
          <a href="/game.html?id=${e.id}">${f(`view_details`)}</a>
        </article>
      `).join(``)}function ve(){S.addEventListener(`input`,()=>{J(),S.value.trim()&&q()}),S.addEventListener(`keydown`,e=>{e.key===`Enter`&&S.value.trim()&&u(S.value.trim())}),C.addEventListener(`change`,()=>{J(),q()}),[O,k,A,j,M].forEach(e=>{e.addEventListener(`change`,()=>{H=A.value===`all`?`All`:A.value,Q(),J(),q()})}),w.forEach(e=>{e.addEventListener(`click`,()=>{V=e.dataset.category,Y(),X(),J(),q()})}),N.addEventListener(`click`,()=>{ee(),U=[],$(),q()})}function $(){let e=G(),t=e.filter(e=>e.featured).slice(0,6),n=e.filter(e=>e.topSeller).slice(0,6),r=[...e].filter(e=>e.discount>0).sort((e,t)=>t.discount-e.discount).slice(0,6),i=e.filter(e=>e.trending).slice(0,5),a=[...e].sort((e,t)=>new Date(t.releaseDate)-new Date(e.releaseDate)).slice(0,5);oe({games:t,track:document.getElementById(`slider-track`),prevButton:document.getElementById(`prev-btn`),nextButton:document.getElementById(`next-btn`),spotlight:document.getElementById(`hero-spotlight`)}),ne(document.getElementById(`promo-grid`),[{title:f(`discovery_queue`),description:f(`discovery_subtitle`),accent:`blue`},{title:f(`special_offers`),description:f(`special_offers_caption`),accent:`green`},{title:f(`trending_now`),description:f(`top_charts_caption`),accent:`gold`}]),he(e),ge(e),me(e),_e(e),m(document.getElementById(`top-sellers-grid`),n),g(document.getElementById(`specials-grid`),r),b(document.getElementById(`trending-list`),i),b(document.getElementById(`recent-list`),a),pe(),Z(),Q(),X(),Y(),J()}ce(),ve(),$(),x&&requestAnimationFrame(()=>q());