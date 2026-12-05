(function () {
  if (window.__cbcHome) return; window.__cbcHome = 1;
  var css = `
/* ---------- títulos de seção (pegam todas as seções de produto do tema, inclusive as futuras) ---------- */
h2[class*="js-products-"][class*="-title"],.section-home .section-title{font-family:var(--heading-font)!important;font-size:32px!important;font-weight:500!important;line-height:1.15!important;letter-spacing:-.01em!important;color:var(--main-foreground)!important;text-align:center!important;margin:0 auto 34px!important;text-transform:none!important}
h2[class*="js-products-"][class*="-title"]:before,.section-home .section-title:before{content:attr(data-k);display:block;margin:0 0 12px;font:600 11px/1 var(--body-font);letter-spacing:.24em;text-transform:uppercase;color:#A97C50}
h2[class*="js-products-"][class*="-title"]:after,.section-home .section-title:after{content:"";display:block;width:220px;height:16px;margin:16px auto 0;
  background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%23D4A75C' d='M12 2c.9 3.6 2.4 5.1 6 6-3.6.9-5.1 2.4-6 6-.9-3.6-2.4-5.1-6-6 3.6-.9 5.1-2.4 6-6Z'/%3E%3Cpath fill='%23D4A75C' opacity='.55' d='M12 14.5c.5 2 1.3 2.8 3.3 3.3-2 .5-2.8 1.3-3.3 3.3-.5-2-1.3-2.8-3.3-3.3 2-.5 2.8-1.3 3.3-3.3Z'/%3E%3C/svg%3E") center/15px no-repeat,
  linear-gradient(90deg,transparent,var(--label-background)) left center/92px 1px no-repeat,linear-gradient(90deg,var(--label-background),transparent) right center/92px 1px no-repeat}

/* ---------- card de produto ---------- */
.js-item-product{display:flex}
.js-item-product > .item{position:relative;display:flex;flex-direction:column;width:100%;padding:10px 10px 14px;border-radius:18px;background:color-mix(in srgb,var(--main-background) 35%,#fff);box-shadow:0 0 0 1px color-mix(in srgb,#C9AD95 40%,transparent);transition:box-shadow .35s,transform .35s}
.js-item-product > .item:hover{transform:translateY(-4px);box-shadow:0 0 0 1px color-mix(in srgb,#C9AD95 70%,transparent),0 22px 40px -26px color-mix(in srgb,var(--main-foreground) 55%,transparent)}
.js-item-product .item-image{border-radius:13px;overflow:hidden;background:color-mix(in srgb,var(--main-background) 60%,var(--nav-desktop-background));margin:0!important}
.js-item-product .item-image img{transition:transform .8s cubic-bezier(.2,.7,.2,1)}
.js-item-product > .item:hover .item-image img{transform:scale(1.04)}
/* selos */
.js-item-product .labels-absolute{top:10px!important;left:10px!important;right:auto!important;display:flex;flex-direction:column;align-items:flex-start;gap:6px;transform:none!important}
.js-item-product .labels-absolute .label{transform:none!important;margin:0!important;padding:6px 11px!important;border-radius:999px!important;font:600 10px/1 var(--body-font)!important;letter-spacing:.14em!important;text-transform:uppercase!important;border:0!important;box-shadow:0 6px 14px -8px rgba(0,0,0,.35)}
.js-item-product .labels-absolute .js-stock-label{background:var(--main-foreground)!important;color:var(--main-background)!important}
.js-item-product .labels-absolute .js-shipping-label-private,.js-item-product .labels-absolute .label-accent{background:#B5898B!important;color:#fff!important}
.js-item-product .labels-absolute .label-primary,.js-item-product .labels-absolute .js-offer-label{background:var(--label-background)!important;color:var(--label-foreground)!important}
/* texto */
.js-item-product .item-description{display:flex;flex-direction:column;flex:1;padding:14px 6px 0!important;text-align:left!important}
.js-item-product .item-link{display:flex;flex-direction:column;flex:1;color:inherit}
.js-item-product .item-name{opacity:1!important;font:500 14.5px/1.4 var(--body-font)!important;color:var(--main-foreground)!important;margin:0 0 10px!important;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.8em}
.js-item-product .item-price-container{display:flex!important;flex-wrap:wrap;align-items:baseline;gap:4px 8px;justify-content:flex-start!important;margin:0!important}
.js-item-product .item-price-container > div{margin:0!important}
.js-item-product .item-price{font:700 18px/1.2 var(--body-font)!important;color:var(--main-foreground)!important}
.js-item-product .price-compare{font-size:13px!important;color:#C9AD95!important;text-decoration:line-through;margin:0!important}
.cbc-off{display:inline-block;padding:3px 7px;border-radius:999px;background:color-mix(in srgb,#B5898B 18%,transparent);color:#8f6164;font:700 10.5px/1 var(--body-font);letter-spacing:.04em}
.js-item-product [class*="payment-discount-price"]{color:#A97C50!important;font-weight:600!important}
.js-item-product .item-installments,.js-item-product [class*="installment"]{font-size:12.5px!important;color:color-mix(in srgb,var(--main-foreground) 70%,transparent)!important}
/* botão sempre visível, alinhado no rodapé do card */
.cbc-buy{margin-top:auto;padding-top:14px}
.cbc-buy a{display:flex;align-items:center;justify-content:center;gap:9px;height:44px;border-radius:999px;border:1px solid var(--main-foreground);color:var(--main-foreground);font:600 11.5px/1 var(--body-font);letter-spacing:.16em;text-transform:uppercase;text-decoration:none;transition:background .25s,color .25s}
.cbc-buy a:hover{background:var(--main-foreground);color:var(--main-background)}
.cbc-buy svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.cbc-buy.off a{border-color:#C9AD95;color:color-mix(in srgb,var(--main-foreground) 70%,transparent)}
.js-item-product .js-addtocart,.js-item-product .item-actions{display:none}

/* ---------- compre por categoria ---------- */
.cbc-cat{padding:72px 0 24px}
.cbc-cat-in{max-width:1280px;margin:0 auto;padding:0 40px}
.cbc-cat h2{font-family:var(--heading-font);font-size:32px;font-weight:500;line-height:1.15;color:var(--main-foreground);text-align:center;margin:0 0 34px}
.cbc-cat h2:before{content:"Explore";display:block;margin:0 0 12px;font:600 11px/1 var(--body-font);letter-spacing:.24em;text-transform:uppercase;color:#A97C50}
.cbc-cat-g{display:grid;grid-template-columns:repeat(var(--n,6),minmax(0,1fr));gap:16px}
.cbc-cat-g a{position:relative;display:flex;flex-direction:column;align-items:center;gap:14px;padding:28px 12px 24px;border-radius:18px;text-decoration:none;color:var(--main-foreground);background:linear-gradient(180deg,color-mix(in srgb,var(--main-background) 35%,#fff),color-mix(in srgb,var(--main-background) 55%,var(--nav-desktop-background)));box-shadow:0 0 0 1px color-mix(in srgb,#C9AD95 40%,transparent);transition:transform .35s,box-shadow .35s}
.cbc-cat-g a:hover{transform:translateY(-4px);box-shadow:0 0 0 1px var(--label-background),0 20px 36px -24px color-mix(in srgb,var(--main-foreground) 55%,transparent)}
.cbc-cat-g i{width:64px;height:64px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#fff;color:var(--main-foreground);box-shadow:0 0 0 1px color-mix(in srgb,var(--label-background) 55%,transparent),0 0 0 6px color-mix(in srgb,var(--label-background) 10%,transparent);transition:background .3s,color .3s}
.cbc-cat-g a:hover i{background:var(--main-foreground);color:var(--main-background)}
.cbc-cat-g svg{width:28px;height:28px;fill:none;stroke:currentColor;stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round}
.cbc-cat-g b{font:500 15px/1.2 var(--body-font);text-align:center}
.cbc-cat-g small{font:600 10px/1 var(--body-font);letter-spacing:.16em;text-transform:uppercase;color:#A97C50;opacity:0;transform:translateY(-4px);transition:opacity .3s,transform .3s}
.cbc-cat-g a:hover small{opacity:1;transform:none}

/* blocos de banner sem imagem (o tema reserva 70px vazios); voltam sozinhos quando a cliente subir a imagem */
.js-section-banner-home.cbc-empty{display:none!important}

@media (max-width:1100px){.cbc-cat-g{grid-template-columns:repeat(3,1fr)}}
@media (max-width:767px){
  h2[class*="js-products-"][class*="-title"],.section-home .section-title,.cbc-cat h2{font-size:25px!important;margin-bottom:24px!important}
  .js-item-product > .item{padding:6px 6px 10px;border-radius:14px}
  .js-item-product .item-image{border-radius:10px}
  .js-item-product .item-description{padding:10px 4px 0!important}
  .js-item-product .item-name{font-size:13px!important}
  .js-item-product .item-price{font-size:15.5px!important}
  .cbc-buy a{height:38px;font-size:10px;letter-spacing:.12em}
  .cbc-buy svg{display:none}
  .cbc-cat{padding:48px 0 8px}
  .cbc-cat-in{padding:0 16px}
  .cbc-cat-g{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:10px;margin:0 -16px;padding:4px 16px 10px;scrollbar-width:none}
  .cbc-cat-g::-webkit-scrollbar{display:none}
  .cbc-cat-g a{flex:0 0 38%;scroll-snap-align:start;padding:20px 8px 18px;gap:10px}
  .cbc-cat-g i{width:52px;height:52px}
  .cbc-cat-g svg{width:24px;height:24px}
  .cbc-cat-g b{font-size:13.5px}
  .cbc-cat-g small{display:none}
}

.js-item-product .item-description,.js-item-product .item-link{background:transparent!important}
.js-item-product .js-item-image-padding{padding-bottom:100%!important;height:0}
.js-item-product .js-item-image-padding img{position:absolute!important;inset:0;width:100%!important;height:100%!important;object-fit:contain;padding:8%;top:0!important;left:0!important;transform:none!important}
.js-item-product > .item:hover .js-item-image-padding img{transform:scale(1.04)!important}
.section-home .row:has(> .js-item-product){justify-content:center}

.js-item-product .item-image{background:#fff!important;box-shadow:inset 0 0 0 1px color-mix(in srgb,#C9AD95 25%,transparent)}
.js-item-product .js-item-image-padding img{padding:6%}
`;
  var st = document.createElement('style'); st.id = 'cbc-home-css'; st.textContent = css; document.head.appendChild(st);

  /* rótulo pequeno acima do título, pelo tipo de seção (o título em si vem do painel) */
  var KICK = { featured: 'Seleção da casa', new: 'Acabou de chegar', sale: 'Por tempo limitado', promotion: 'Por tempo limitado', best: 'Os favoritos' };
  [].forEach.call(document.querySelectorAll('h2[class*="js-products-"][class*="-title"]'), function (h) {
    var m = h.className.match(/js-products-([a-z]+)/); var k = m && KICK[m[1]];
    if (k) h.setAttribute('data-k', k);
  });

  /* cards */
  var BAG = '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>';
  function money(t) { var n = parseFloat(String(t).replace(/[^\d,]/g, '').replace(',', '.')); return isNaN(n) ? 0 : n; }
  function dress(card) {
    if (card.__cbc) return; card.__cbc = 1;
    var item = card.querySelector('.item') || card;
    var desc = item.querySelector('.item-description'); if (!desc) return;
    var link = item.querySelector('a.item-link, a[href*="/produtos/"]');
    var price = item.querySelector('.js-price-display'), cmp = item.querySelector('.js-compare-price-display');
    /* % OFF calculado do preço riscado do painel */
    if (price && cmp && cmp.offsetParent !== null) {
      var p = money(price.textContent), c = money(cmp.textContent);
      if (c > p && p > 0) { var off = document.createElement('span'); off.className = 'cbc-off'; off.textContent = Math.round((1 - p / c) * 100) + '% OFF'; cmp.parentNode.appendChild(off); }
    }
    /* botão Comprar (ou ver detalhes, quando esgotado) */
    var soldOut = !!item.querySelector('.js-stock-label');
    var stockLbl = item.querySelector('.js-stock-label'); if (stockLbl && stockLbl.offsetParent === null) soldOut = false;
    var b = document.createElement('div'); b.className = 'cbc-buy' + (soldOut ? ' off' : '');
    b.innerHTML = '<a href="' + (link ? link.getAttribute('href') : '#') + '">' + (soldOut ? 'Ver detalhes' : BAG + 'Comprar') + '</a>';
    desc.appendChild(b);
  }
  function run() { [].forEach.call(document.querySelectorAll('.js-item-product'), dress); }
  run();
  new MutationObserver(function () { run(); }).observe(document.body, { childList: true, subtree: true });

  /* blocos de banner vazios */
  [].forEach.call(document.querySelectorAll('.js-section-banner-home'), function (s) { if (!s.querySelector('img, video, iframe') && !s.innerText.trim()) s.classList.add('cbc-empty'); });

  /* compre por categoria: categorias principais do painel, ícone escolhido pelo nome */
  var tree = window.__cbcTree || [];
  if (tree.length && !document.querySelector('.cbc-cat')) {
    var IC = [
      [/perfum|fragr|decant|colon/i, '<path d="M9 3.5h6v3H9z"/><path d="M8 6.5h8l1.5 3v9.5a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2V9.5L8 6.5Z"/><path d="M8.5 13h7"/>'],
      [/skin|creme|rosto|facial|hidrat|cuidado/i, '<rect x="5" y="10" width="14" height="10" rx="2.5"/><path d="M6.5 10V8.5A1.5 1.5 0 0 1 8 7h8a1.5 1.5 0 0 1 1.5 1.5V10"/><path d="M8.5 14.5h7"/>'],
      [/cabel|hair|capilar/i, '<path d="M7 21V9a5 5 0 0 1 10 0v12"/><path d="M10 21V10M14 21V10"/>'],
      [/kit|presente|combo|gift/i, '<rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M3.5 9h17v3h-17zM12 9v11"/><path d="M12 9c-1.5-3-5-3.5-5-1.2C7 9 9.5 9 12 9Zm0 0c1.5-3 5-3.5 5-1.2C17 9 14.5 9 12 9Z"/>'],
      [/maqui|make|beleza|batom|beauty/i, '<path d="M9.5 11h5v9.5h-5z"/><path d="M10 11V6.5l4-2.5V11"/>'],
      [/corpo|body|banho/i, '<path d="M8 8h8v12a1.5 1.5 0 0 1-1.5 1.5h-5A1.5 1.5 0 0 1 8 20V8Z"/><path d="M10 8V5h4v3M12 5V3"/>']
    ];
    var star = '<path d="M12 3c.9 3.6 2.4 5.1 6 6-3.6.9-5.1 2.4-6 6-.9-3.6-2.4-5.1-6-6 3.6-.9 5.1-2.4 6-6Z"/>';
    var tops = tree.filter(function (c) { return c.href && c.name && !/ver tod|todos/i.test(c.name); });
    var sec = document.createElement('section'); sec.className = 'cbc-cat';
    sec.innerHTML = '<div class="cbc-cat-in"><h2>Compre por categoria</h2><div class="cbc-cat-g" style="--n:' + Math.min(tops.length, 6) + '">' +
      tops.map(function (c) { var ic = star; IC.some(function (r) { if (r[0].test(c.name)) { ic = r[1]; return true; } }); return '<a href="' + c.href + '"><i><svg viewBox="0 0 24 24">' + ic + '</svg></i><b>' + c.name.replace(/[<>&]/g, '') + '</b><small>Ver produtos</small></a>'; }).join('') +
      '</div></div>';
    var slider = document.querySelector('.js-main-slider-section, .section-slider-home');
    var anchor = slider || document.querySelector('.js-section-products-featured');
    if (anchor) anchor.parentNode.insertBefore(sec, slider ? anchor.nextSibling : anchor);
  }
})();
