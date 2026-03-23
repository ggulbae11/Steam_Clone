import{C as e,T as t,c as n,l as r,p as i,t as a,x as o}from"./discovery-DSmZTRpY.js";n({activeNav:`store`,showSearch:!0,onSearchSubmit:e=>{e&&a(e),r(e)}}),i();var s=document.getElementById(`cart-list`),c=document.getElementById(`cart-total`),l=e();function u(e){return e.price===0?0:e.discount?Number(t(e.price,e.discount)):e.price}function d(){s.innerHTML=``;let e=0;l.forEach((t,n)=>{e+=u(t);let r=document.createElement(`div`);r.className=`cart-item`,r.innerHTML=`
      <img src="${t.image}" class="cart-image" alt="${t.title}">
      <div class="cart-info">
        <div class="cart-title">${t.title}</div>
        <div class="cart-price">$${u(t).toFixed(2)}</div>
        <button class="remove-btn" type="button">${o(`remove`)}</button>
      </div>
    `,r.querySelector(`.remove-btn`).addEventListener(`click`,()=>{f(n)}),s.appendChild(r)}),c.textContent=e.toFixed(2)}function f(e){l.splice(e,1),localStorage.setItem(`cart`,JSON.stringify(l)),d()}d();