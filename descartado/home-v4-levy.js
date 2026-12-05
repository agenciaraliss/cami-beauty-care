(function () {
  if (window.__cbcHome4) return; window.__cbcHome4 = 1;
  var old = document.getElementById('cbc-home-css'); if (old) old.remove();
  var oc = document.querySelector('.cbc-cat'); if (oc) oc.remove();
  [].forEach.call(document.querySelectorAll('.cbc-buy,.cbc-off'), function (e) { e.remove(); });
  [].forEach.call(document.querySelectorAll('.js-item-product'), function (c) { c.__cbc = 0; });
  var css = `
@import url("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&display=swap");
/* ---------- cabeçalho de seção: título serifado à esquerda + Ver todos à direita (padrão Sisi/Wow/Greg's) ---------- */
.cbc-sh{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin:0 0 28px;padding-bottom:16px;border-bottom:1px solid color-mix(in srgb,#C9AD95 55%,transparent)}
.cbc-sh h2[class*="js-products-"]{font-family:"Cormorant Garamond",var(--heading-font),serif!important;font-size:44px!important;font-weight:500!important;line-height:1!important;letter-spacing:-.01em!important;color:var(--main-foreground)!important;text-align:left!important;margin:0!important;text-transform:none!important}
.cbc-sh a{flex:none;display:inline-flex;align-items:center;gap:8px;font:600 12px/1 var(--body-font);letter-spacing:.12em;text-transform:uppercase;color:var(--main-foreground);text-decoration:none;padding-bottom:6px;transition:gap .25s,color .25s}
.cbc-sh a:hover{gap:12px;color:#A97C50}
.cbc-sh a svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}

/* ---------- card Cami (régua: Levy) ---------- */
.js-item-product{display:flex;margin-bottom:36px!important}
.js-item-product > .item{display:flex;flex-direction:column;width:100%;flex:1 1 auto;min-width:0;height:100%;background:none!important;padding:0!important;box-shadow:none!important}
.js-item-product .js-quickshop-container,.js-item-product .js-product-container{display:flex;flex-direction:column;flex:1 1 auto}
/* foto: moldura branca arredondada, produto centralizado com respiro */
.js-item-product .item-image{position:relative;border-radius:22px;overflow:hidden;background:#fff!important;margin:0!important;flex:none;box-shadow:0 0 0 1px color-mix(in srgb,#C9AD95 30%,transparent);transition:box-shadow .35s}
.js-item-product .item:hover .item-image{box-shadow:0 0 0 1px color-mix(in srgb,var(--label-background) 70%,transparent),0 24px 40px -28px color-mix(in srgb,var(--main-foreground) 60%,transparent)}
.js-item-product .js-item-image-padding{padding-bottom:78%!important;height:0}
.js-item-product .js-item-image-padding img{position:absolute!important;top:0!important;left:0!important;width:100%!important;height:100%!important;object-fit:contain;padding:9% 12%;transform:none!important;transition:transform .7s cubic-bezier(.2,.7,.2,1)}
.js-item-product .item:hover .js-item-image-padding img{transform:scale(1.06)!important}
/* selos nativos viram adesivo redondo no canto direito; desconto em pílula rosé à esquerda */
.js-item-product .labels-absolute{top:12px!important;right:12px!important;left:auto!important;display:flex;flex-direction:column;align-items:flex-end;gap:6px;transform:none!important}
.js-item-product .labels-absolute .label{transform:rotate(-8deg)!important;margin:0!important;width:54px;height:54px;padding:0 6px!important;border-radius:50%!important;display:flex!important;align-items:center;justify-content:center;text-align:center;font:800 8.5px/1.05 var(--body-font)!important;letter-spacing:.06em!important;text-transform:uppercase!important;border:0!important;white-space:normal!important;box-shadow:0 8px 16px -10px rgba(0,0,0,.45)}
.js-item-product .labels-absolute .label[style*="display: none"],.js-item-product .labels-absolute .label[style*="display:none"]{display:none!important}
.js-item-product .labels-absolute .js-stock-label{background:var(--main-foreground)!important;color:var(--label-background)!important}
.js-item-product .labels-absolute .js-shipping-label-private,.js-item-product .labels-absolute .label-accent{background:#B5898B!important;color:#fff!important}
.js-item-product .labels-absolute .label-primary,.js-item-product .labels-absolute .js-offer-label{background:var(--label-background)!important;color:var(--main-foreground)!important}
.cbc-pct{position:absolute;top:14px;left:14px;z-index:3;padding:6px 9px 5px;border-radius:999px;background:#B5898B;color:#fff;font:800 11.5px/1 var(--body-font);letter-spacing:.02em}
/* informação */
.js-item-product .item-description{display:flex;flex-direction:column;flex:1 1 auto;padding:16px 4px 0!important;text-align:left!important;background:none!important}
.js-item-product .item-link{display:flex;flex-direction:column;color:inherit;background:none!important;text-decoration:none}
.cbc-eb{display:flex;align-items:center;gap:7px;height:12px;margin:0 0 9px;font:700 10.5px/1 var(--body-font);letter-spacing:.14em;text-transform:uppercase;color:#A97C50;white-space:nowrap;overflow:hidden}
.cbc-eb:before{content:"";flex:none;width:7px;height:7px;border-radius:50%;background:var(--label-background);box-shadow:0 0 0 3px color-mix(in srgb,var(--label-background) 22%,transparent)}
.js-item-product .item-name{opacity:1!important;font-family:"Cormorant Garamond",var(--heading-font),serif!important;font-size:21px!important;font-weight:600!important;line-height:1.15!important;letter-spacing:0!important;color:var(--main-foreground)!important;margin:0 0 8px!important;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;height:2.3em;transition:color .25s}
.js-item-product .item-link:hover .item-name{color:#A97C50!important}
.cbc-ds{font:400 13px/1.5 var(--body-font);color:color-mix(in srgb,var(--main-foreground) 62%,transparent);margin:0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;height:3em}
.cbc-more{display:inline-flex;align-items:center;gap:5px;margin:6px 0 12px;font:700 12px/1 var(--body-font);color:#A97C50;transition:gap .25s}
.cbc-more svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.js-item-product .item-link:hover .cbc-more{gap:9px}
/* preço */
.js-item-product .item-price-container{display:flex!important;flex-direction:column;align-items:flex-start!important;gap:2px;margin:0!important;padding-top:12px;border-top:1px solid color-mix(in srgb,#C9AD95 40%,transparent);min-height:84px}
.js-item-product .item-price-container > *{margin:0!important}
.js-item-product .price-compare{order:1;font:500 13px/1.2 var(--body-font)!important;color:color-mix(in srgb,var(--main-foreground) 45%,transparent)!important;text-decoration:line-through}
.js-item-product .item-price-container > div:has(.js-price-display){order:2;display:flex!important;align-items:center;gap:8px}
.js-item-product .item-price{font:800 23px/1.1 var(--body-font)!important;letter-spacing:-.01em;color:var(--main-foreground)!important}
.js-item-product [class*="payment-discount"]{order:3;color:#A97C50!important;font:700 13px/1.35 var(--body-font)!important}
.js-item-product [class*="payment-discount"] *{color:inherit!important;font:inherit!important}
.js-item-product .item-installments,.js-item-product .js-max-installments-container{order:4;font:400 13px/1.4 var(--body-font)!important;color:color-mix(in srgb,var(--main-foreground) 70%,transparent)!important}
.js-item-product .item-installments:before{content:"ou "}
.js-item-product .item-installments .js-installment-amount,.js-item-product .item-installments .installment-short-separator,.js-item-product .item-installments .js-installment-price{font-weight:700!important;color:var(--main-foreground)!important}
.js-item-product .item-installments *{font-family:inherit!important;font-size:inherit!important}
/* botão Comprar nativo: pílula marrom com sacola */
.js-item-product .item-actions{display:block!important;width:100%;margin-top:auto!important;padding-top:14px}
.js-item-product .item-actions form,.js-item-product .item-actions .item-submit-container{width:100%!important;float:none!important;position:relative}
.js-item-product .item-actions .js-addtocart.js-prod-submit-form,.js-item-product .item-actions .js-addtocart-placeholder,.js-item-product .item-actions .js-quickshop-modal-open,.cbc-buy a{width:100%!important;height:50px!important;margin:0!important;padding:0 14px 0 40px!important;border:0!important;border-radius:14px!important;background:var(--button-background) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23F5EFE8' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z'/%3E%3Cpath d='M9 8V6.5a3 3 0 0 1 6 0V8'/%3E%3C/svg%3E") calc(50% - 38px) 50%/18px no-repeat!important;color:var(--button-foreground)!important;font:700 14px/50px var(--body-font)!important;letter-spacing:.02em!important;text-transform:none!important;text-align:center!important;box-shadow:0 12px 22px -16px color-mix(in srgb,var(--main-foreground) 80%,transparent)!important;cursor:pointer;transition:background-color .25s,transform .2s,box-shadow .25s}
.js-item-product .item-actions .js-addtocart.js-prod-submit-form:hover,.js-item-product .item-actions .js-quickshop-modal-open:hover,.cbc-buy a:hover{background-color:#A97C50!important;box-shadow:0 16px 26px -16px color-mix(in srgb,#A97C50 90%,transparent)!important}
.js-item-product .item-actions .js-addtocart.js-prod-submit-form:active,.cbc-buy a:active{transform:scale(.98)}
.js-item-product .item-actions .js-addtocart-placeholder{background-image:none!important;padding:0 14px!important;position:relative}
.js-item-product .item-actions .js-addtocart-placeholder *{color:inherit!important;font:inherit!important}
.js-item-product .js-addtocart-placeholder .transition-container{left:0!important;right:0!important;top:0!important;width:100%!important;line-height:inherit!important;text-align:center}
.cbc-buy{margin-top:auto;padding-top:14px}
.cbc-buy a{display:block!important;text-decoration:none}
.cbc-buy.off a{background:transparent!important;color:var(--main-foreground)!important;padding:0 14px!important;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--main-foreground) 35%,transparent)!important}
.cbc-buy.off a:hover{background:var(--main-foreground)!important;color:var(--main-background)!important}

/* ---------- 1ª seção no formato vitrine: apresentação à esquerda, produtos à direita ---------- */
@media (min-width:992px){
  .cbc-vit .container,.cbc-vit > .container-fluid{max-width:1280px}
  .cbc-vit .cbc-sh{display:none}
  .cbc-vit-row{display:grid;grid-template-columns:260px minmax(0,1fr);gap:48px;align-items:center}
  .cbc-vit-in h3{font-family:"Cormorant Garamond",var(--heading-font),serif;font-size:52px;font-weight:500;line-height:1;color:var(--main-foreground);margin:0 0 14px}
  .cbc-vit-in p{font:400 15px/1.55 var(--body-font);color:color-mix(in srgb,var(--main-foreground) 70%,transparent);margin:0 0 18px}
  .cbc-vit-in .dots{display:flex;gap:7px;margin:0 0 22px}
  .cbc-vit-in .dots i{width:9px;height:9px;border-radius:50%}
  .cbc-vit-in a{display:inline-flex;align-items:center;gap:8px;padding-bottom:6px;border-bottom:1px solid var(--label-background);font:700 13px/1 var(--body-font);color:var(--main-foreground);text-decoration:none;transition:gap .25s}
  .cbc-vit-in a:hover{gap:12px}
  .cbc-vit .js-item-product{flex:0 0 33.333%!important;max-width:33.333%!important}
  .cbc-vit-in a svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
}
@media (max-width:991px){.cbc-vit-in{display:none}}
.section-home .row:has(> .js-item-product){justify-content:flex-start}

.js-section-banner-home.cbc-empty{display:none!important}

@media (max-width:767px){
  .cbc-sh{margin-bottom:20px;padding-bottom:12px}
  .cbc-sh h2[class*="js-products-"]{font-size:32px!important}
  .cbc-sh a{font-size:10.5px}
  .js-item-product{margin-bottom:26px!important}
  .js-item-product .item-image{border-radius:16px}
  .js-item-product .labels-absolute .label{width:44px;height:44px;font-size:7px!important}
  .cbc-pct{top:10px;left:10px;font-size:10px;padding:5px 7px 4px}
  .js-item-product .item-description{padding:12px 2px 0!important}
  .cbc-eb{font-size:9px;letter-spacing:.1em;margin-bottom:7px}
  .js-item-product .item-name{font-size:17px!important}
  .cbc-ds{display:none}
  .cbc-more{margin:2px 0 10px;font-size:11px}
  .js-item-product .item-price-container{min-height:74px;padding-top:10px}
  .js-item-product .item-price{font-size:18px!important}
  .js-item-product .item-installments,.js-item-product .js-max-installments-container{font-size:11.5px!important}
  .js-item-product .item-actions .js-addtocart.js-prod-submit-form,.js-item-product .item-actions .js-addtocart-placeholder,.js-item-product .item-actions .js-quickshop-modal-open,.cbc-buy a{height:42px!important;line-height:42px!important;font-size:12.5px!important;border-radius:11px!important;padding-left:30px!important;background-position:calc(50% - 32px) 50%!important;background-size:15px!important}
}




.js-item-product .item-installments:before{content:none!important}
.js-item-product .item-installments .product-installments{display:inline!important}
.js-item-product .item-installments .product-installments:before{content:"ou ";font-weight:400;color:color-mix(in srgb,var(--main-foreground) 70%,transparent)}
@media (min-width:992px){.cbc-vit-row{grid-template-columns:230px minmax(0,1fr);gap:40px}.cbc-vit .js-item-product{flex:0 0 25%!important;max-width:25%!important}.cbc-vit-in h3{font-size:48px}}

.js-item-product .item-price-container{min-height:74px}
.js-item-product .item-actions,.cbc-buy{padding-top:12px!important}
@media (max-width:767px){.js-item-product .item-price-container{min-height:66px}}
`;
  var st = document.createElement('style'); st.id = 'cbc-home-css'; st.textContent = css; document.head.appendChild(st);

  var ARROW = '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var BAG = '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>';
  /* título do painel + Ver todos */
  [].forEach.call(document.querySelectorAll('h2[class*="js-products-"][class*="-title"]'), function (h) {
    if (h.parentNode.classList.contains('cbc-sh')) return;
    var w = document.createElement('div'); w.className = 'cbc-sh';
    h.parentNode.insertBefore(w, h); w.appendChild(h);
    w.insertAdjacentHTML('beforeend', '<a href="/produtos/">Ver todos' + ARROW + '</a>');
  });
  var CACHE = {}; try { CACHE = JSON.parse(sessionStorage.cbcInfo || '{}'); } catch (e) {}
  var PEND = {};
  function info(url, name, cb) {
    var k = url.split('?')[0];
    if (CACHE[k]) return cb(CACHE[k]);
    (PEND[k] = PEND[k] || []).push(cb); if (PEND[k].length > 1) return;
    fetch(k, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
      var d = new DOMParser().parseFromString(h, 'text/html');
      var bc = [].map.call(d.querySelectorAll('.breadcrumbs a, .breadcrumb a'), function (a) { return a.textContent.trim(); }).filter(function (t) { return t && !/^in[ií]cio$/i.test(t); });
      var uc = d.querySelector('.user-content'), tx = uc ? uc.textContent.replace(/\s+/g, ' ').trim() : '';
      var nn = (name || '').replace(/\s*\(.*?\)\s*/g, ' ').trim().toLowerCase(); if (nn && tx.toLowerCase().indexOf(nn) === 0) tx = tx.slice(nn.length).trim();
      var o = { cat: bc[bc.length - 1] || '', desc: tx.slice(0, 180) };
      CACHE[k] = o; try { sessionStorage.cbcInfo = JSON.stringify(CACHE); } catch (e) {}
      PEND[k].forEach(function (f) { f(o); }); delete PEND[k];
    }).catch(function () { PEND[k].forEach(function (f) { f({}); }); delete PEND[k]; });
  }
  function money(t) { var n = parseFloat(String(t).replace(/[^\d,]/g, '').replace(',', '.')); return isNaN(n) ? 0 : n; }
  function dress(card) {
    if (card.__cbc) return; card.__cbc = 1;
    var item = card.querySelector('.item') || card;
    var desc = item.querySelector('.item-description'); if (!desc || desc.querySelector('.cbc-buy')) return;
    var link = item.querySelector('a.item-link, a[href*="/produtos/"]');
    var price = item.querySelector('.js-price-display'), cmp = item.querySelector('.js-compare-price-display');
    if (price && cmp && getComputedStyle(cmp).display !== 'none' && cmp.offsetParent !== null) {
      var p = money(price.textContent), c = money(cmp.textContent);
      if (c > p && p > 0) { var off = document.createElement('span'); off.className = 'cbc-off'; off.textContent = '-' + Math.round((1 - p / c) * 100) + '%'; price.parentNode.appendChild(off); }
    }
    /* % de desconto vira pílula sobre a foto */
    var offEl = item.querySelector('.cbc-off'), img = item.querySelector('.item-image');
    if (offEl && img && !img.querySelector('.cbc-pct')) { var pc = document.createElement('span'); pc.className = 'cbc-pct'; pc.textContent = offEl.textContent; img.appendChild(pc); offEl.remove(); }
    /* categoria (migalha) + resumo da descrição, lidos da página do produto no painel */
    var nm = item.querySelector('.item-name');
    if (link && nm && !item.querySelector('.cbc-eb')) {
      var eb = document.createElement('div'); eb.className = 'cbc-eb'; eb.innerHTML = '&nbsp;'; nm.parentNode.insertBefore(eb, nm);
      var ds = document.createElement('p'); ds.className = 'cbc-ds'; nm.parentNode.insertBefore(ds, nm.nextSibling);
      var mr = document.createElement('span'); mr.className = 'cbc-more'; mr.innerHTML = 'Ver detalhes <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'; ds.parentNode.insertBefore(mr, ds.nextSibling);
      info(link.getAttribute('href'), nm.textContent.trim(), function (d) { eb.textContent = d.cat || ''; if (!d.cat) eb.style.visibility = 'hidden'; ds.textContent = d.desc || ''; });
    }
    if (item.querySelector('.item-actions .js-addtocart, .item-actions .js-quickshop-modal-open')) return;
    var stk = item.querySelector('.js-stock-label'); var soldOut = !!(stk && stk.offsetParent !== null);
    var b = document.createElement('div'); b.className = 'cbc-buy' + (soldOut ? ' off' : '');
    b.innerHTML = '<a href="' + (link ? link.getAttribute('href') : '#') + '">' + (soldOut ? 'Esgotado · ver detalhes' : BAG + 'Comprar') + '</a>';
    desc.appendChild(b);
  }
  function run() { [].forEach.call(document.querySelectorAll('.js-item-product'), dress); }
  /* 1ª seção de produtos em formato vitrine (desktop) */
  var first = document.querySelector('.cbc-sh');
  if (first && !document.querySelector('.cbc-vit')) {
    var sec = first.closest('section') || first.parentNode.parentNode;
    var grid = sec.querySelector('.row:has(> .js-item-product), [class*="-grid"]');
    if (grid) {
      sec.classList.add('cbc-vit');
      var row = document.createElement('div'); row.className = 'cbc-vit-row';
      var t = first.querySelector('h2').textContent.trim();
      row.innerHTML = '<div class="cbc-vit-in"><h3>' + t.replace(/[<>&]/g, '') + '</h3><p>Os queridinhos da casa, escolhidos a dedo para você.</p><div class="dots"><i style="background:#D4A75C"></i><i style="background:#B5898B"></i><i style="background:#A97C50"></i></div><a href="/produtos/">Ver todos' + ARROW + '</a></div>';
      grid.parentNode.insertBefore(row, grid); row.appendChild(grid);
    }
  }
  run();
  new MutationObserver(run).observe(document.body, { childList: true, subtree: true });
  [].forEach.call(document.querySelectorAll('.js-section-banner-home'), function (s) { if (!s.querySelector('img, video, iframe') && !s.innerText.trim()) s.classList.add('cbc-empty'); });
})();
