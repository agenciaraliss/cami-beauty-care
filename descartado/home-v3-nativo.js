(function () {
  if (window.__cbcHome3) return; window.__cbcHome3 = 1;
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

/* ---------- card (Tabs/Sisi/Greg's): sem caixa, foto grande, informação em alturas fixas, botão nativo ---------- */
.js-item-product{display:flex;margin-bottom:34px!important}
.js-item-product > .item{display:flex;flex-direction:column;width:100%;flex:1 1 auto;min-width:0;height:100%;background:none!important;padding:0!important;box-shadow:none!important}
.js-item-product .js-quickshop-container,.js-item-product .js-product-container{display:flex;flex-direction:column;flex:1 1 auto}
.js-item-product .item-image{position:relative;border-radius:12px;overflow:hidden;background:#fff!important;margin:0!important;flex:none}
.js-item-product .js-item-image-padding{padding-bottom:110%!important;height:0}
.js-item-product .js-item-image-padding img{position:absolute!important;top:0!important;left:0!important;width:100%!important;height:100%!important;object-fit:contain;transform:none!important;transition:transform .7s cubic-bezier(.2,.7,.2,1)}
.js-item-product .item:hover .js-item-image-padding img{transform:scale(1.05)!important}
/* selos */
.js-item-product .labels-absolute{top:12px!important;left:12px!important;right:auto!important;display:flex;flex-direction:column;align-items:flex-start;gap:6px;transform:none!important}
.js-item-product .labels-absolute .label{transform:none!important;margin:0!important;padding:6px 10px!important;border-radius:999px!important;font:600 10px/1 var(--body-font)!important;letter-spacing:.1em!important;text-transform:uppercase!important;border:0!important}
.js-item-product .labels-absolute .js-stock-label{background:var(--main-foreground)!important;color:var(--main-background)!important}
.js-item-product .labels-absolute .js-shipping-label-private,.js-item-product .labels-absolute .label-accent{background:#B5898B!important;color:#fff!important}
.js-item-product .labels-absolute .label-primary,.js-item-product .labels-absolute .js-offer-label{background:var(--label-background)!important;color:var(--label-foreground)!important}
/* informação */
.js-item-product .item-description{display:flex;flex-direction:column;flex:1 1 auto;padding:16px 2px 0!important;text-align:left!important;background:none!important}
.js-item-product .item-link{display:flex;flex-direction:column;color:inherit;background:none!important;text-decoration:none}
/* nome do produto: serifada da marca, sempre 2 linhas de altura */
.js-item-product .item-name{opacity:1!important;font-family:"Cormorant Garamond",var(--heading-font),serif!important;font-size:19px!important;font-weight:600!important;line-height:1.2!important;letter-spacing:0!important;color:var(--main-foreground)!important;margin:0 0 12px!important;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;height:2.4em;transition:color .25s}
.js-item-product .item-link:hover .item-name{color:#A97C50!important}
/* bloco de preço com altura reservada: riscado, preço, Pix e parcelas (ativos ou não, todos os cards ficam iguais) */
.js-item-product .item-price-container{display:flex!important;flex-direction:column;align-items:flex-start!important;justify-content:flex-start;gap:3px;margin:0!important;min-height:88px}
.js-item-product .item-price-container > *{margin:0!important}
.js-item-product .price-compare{order:1;font-size:12.5px!important;line-height:1.2!important;color:color-mix(in srgb,var(--main-foreground) 50%,transparent)!important;text-decoration:line-through}
.js-item-product .item-price-container > div:has(.js-price-display){order:2;display:flex!important;align-items:center;gap:8px}
.js-item-product .item-price{font:700 19px/1.15 var(--body-font)!important;color:var(--main-foreground)!important}
.cbc-off{display:inline-block;padding:3px 6px;border-radius:4px;background:#B5898B;color:#fff;font:700 10px/1 var(--body-font);letter-spacing:.04em}
.js-item-product [class*="payment-discount-price"],.js-item-product [class*="payment-discount"] [class*="price"]{order:3;color:#A97C50!important;font:600 13px/1.3 var(--body-font)!important}
.js-item-product [class*="payment-discount"]{order:3}
.js-item-product .item-installments,.js-item-product .js-max-installments-container{order:4;font:400 12.5px/1.4 var(--body-font)!important;color:color-mix(in srgb,var(--main-foreground) 68%,transparent)!important}
.js-item-product .item-installments *{font:inherit!important;color:inherit!important}
/* botão: o Comprar NATIVO do tema (adiciona direto ao carrinho / abre a escolha de variação). Só a aparência muda */
.js-item-product .item-actions{display:block!important;width:100%;margin-top:auto!important;padding-top:14px}
.js-item-product .item-actions form,.js-item-product .item-actions .item-submit-container{width:100%!important;float:none!important}
.js-item-product .item-actions .js-addtocart.js-prod-submit-form,.js-item-product .item-actions .js-addtocart-placeholder,.js-item-product .item-actions .js-quickshop-modal-open,.cbc-buy a{width:100%!important;height:46px!important;margin:0!important;padding:0 14px!important;border:0!important;border-radius:8px!important;background:var(--button-background)!important;color:var(--button-foreground)!important;font:600 13px/46px var(--body-font)!important;letter-spacing:.02em!important;text-transform:none!important;text-align:center!important;box-shadow:none!important;cursor:pointer;transition:background .25s,transform .2s}
.js-item-product .item-actions .js-addtocart.js-prod-submit-form:hover,.js-item-product .item-actions .js-quickshop-modal-open:hover,.cbc-buy a:hover{background:#A97C50!important}
.js-item-product .item-actions .js-addtocart.js-prod-submit-form:active,.cbc-buy a:active{transform:scale(.98)}
.js-item-product .item-actions .js-addtocart-placeholder *{color:inherit!important;font:inherit!important}
.js-item-product .item-actions .js-addtocart.js-prod-submit-form[disabled],.js-item-product .item-actions .nostock{background:transparent!important;color:var(--main-foreground)!important;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--main-foreground) 35%,transparent)!important;cursor:default}
/* sem botão nativo (ex.: produto esgotado): link para a página do produto, mesma altura */
.cbc-buy{margin-top:auto;padding-top:14px}
.cbc-buy a{display:flex!important;align-items:center;justify-content:center;gap:9px;text-decoration:none}
.cbc-buy.off a{background:transparent!important;color:var(--main-foreground)!important;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--main-foreground) 35%,transparent)!important}
.cbc-buy.off a:hover{background:var(--main-foreground)!important;color:var(--main-background)!important}
.cbc-buy svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.section-home .row:has(> .js-item-product){justify-content:flex-start}

.js-section-banner-home.cbc-empty{display:none!important}

@media (max-width:767px){
  .cbc-sh{margin-bottom:20px;padding-bottom:12px}
  .cbc-sh h2[class*="js-products-"]{font-size:32px!important}
  .cbc-sh a{font-size:10.5px}
  .js-item-product{margin-bottom:24px!important}
  .js-item-product .item-image{border-radius:10px}
  .js-item-product .item-name{font-size:16px!important}
  .js-item-product .item-price-container{min-height:82px}
  .js-item-product .item-price{font-size:16.5px!important}
  .js-item-product .item-actions .js-addtocart.js-prod-submit-form,.js-item-product .item-actions .js-addtocart-placeholder,.js-item-product .item-actions .js-quickshop-modal-open,.cbc-buy a{height:40px!important;line-height:40px!important;font-size:12.5px!important;border-radius:7px!important}
  .cbc-buy svg{width:15px;height:15px}
}


.js-item-product .js-addtocart-placeholder{position:relative}
.js-item-product .js-addtocart-placeholder .transition-container{left:0!important;right:0!important;top:0!important;width:100%!important;line-height:inherit!important;text-align:center}

/* espaçamento enxuto: riscado na mesma linha do preço, sem altura reservada */
.js-item-product .item-price-container{flex-direction:row!important;flex-wrap:wrap;align-items:baseline!important;gap:2px 8px;min-height:0!important}
.js-item-product .item-price-container > div:has(.js-price-display){order:1}
.js-item-product .price-compare{order:2}
.js-item-product [class*="payment-discount"]{order:3;flex-basis:100%}
.js-item-product .item-installments,.js-item-product .js-max-installments-container{order:4;flex-basis:100%}
.js-item-product .item-name{margin:0 0 8px!important}
.js-item-product .item-description{padding-top:14px!important}
.js-item-product .item-actions,.cbc-buy{padding-top:12px!important}
@media (max-width:767px){.js-item-product .item-price-container{min-height:0!important}}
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
    if (item.querySelector('.item-actions .js-addtocart, .item-actions .js-quickshop-modal-open')) return;
    var stk = item.querySelector('.js-stock-label'); var soldOut = !!(stk && stk.offsetParent !== null);
    var b = document.createElement('div'); b.className = 'cbc-buy' + (soldOut ? ' off' : '');
    b.innerHTML = '<a href="' + (link ? link.getAttribute('href') : '#') + '">' + (soldOut ? 'Esgotado · ver detalhes' : BAG + 'Comprar') + '</a>';
    desc.appendChild(b);
  }
  function run() { [].forEach.call(document.querySelectorAll('.js-item-product'), dress); }
  run();
  new MutationObserver(run).observe(document.body, { childList: true, subtree: true });
  [].forEach.call(document.querySelectorAll('.js-section-banner-home'), function (s) { if (!s.querySelector('img, video, iframe') && !s.innerText.trim()) s.classList.add('cbc-empty'); });
})();
