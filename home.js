(function () {
  if (window.__cbcHome6) return; window.__cbcHome6 = 1;
  var old = document.getElementById('cbc-home-css'); if (old) old.remove();
  var oc = document.querySelector('.cbc-cat'); if (oc) oc.remove();
  [].forEach.call(document.querySelectorAll('.cbc-buy,.cbc-off'), function (e) { e.remove(); });
  [].forEach.call(document.querySelectorAll('.js-item-product'), function (c) { c.__cbc = 0; });
  var css = `
/* ---------- cabeçalho de seção: título serifado à esquerda + Ver todos à direita (padrão Sisi/Wow/Greg's) ---------- */
.cbc-sh{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin:0 0 28px;padding-bottom:16px;border-bottom:1px solid color-mix(in srgb,#C9AD95 55%,transparent)}
.cbc-sh h2[class*="js-products-"]{font-family:var(--heading-font)!important;font-size:44px!important;font-weight:500!important;line-height:1!important;letter-spacing:-.01em!important;color:var(--main-foreground)!important;text-align:left!important;margin:0!important;text-transform:none!important}
.cbc-sh a{flex:none;display:inline-flex;align-items:center;gap:8px;font:600 12px/1 var(--body-font);letter-spacing:.12em;text-transform:uppercase;color:var(--main-foreground);text-decoration:none;padding-bottom:6px;transition:gap .25s,color .25s}
.cbc-sh a:hover{gap:12px;color:#A97C50}
.cbc-sh a svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}

/* ---------- card Cami (régua: Levy) ---------- */
.js-item-product{display:flex;margin-bottom:36px!important}
.js-item-product > .item{display:flex;flex-direction:column;width:100%;flex:1 1 auto;min-width:0;height:100%;background:none!important;padding:0!important;box-shadow:none!important}
.js-item-product .js-quickshop-container,.js-item-product .js-product-container{display:flex;flex-direction:column;flex:1 1 auto}
/* foto: moldura branca arredondada, produto centralizado com respiro */
.js-item-product .item-image{position:relative;border-radius:22px;overflow:hidden;background:#EFE3D7!important;isolation:isolate;margin:0!important;flex:none;box-shadow:0 0 0 1px color-mix(in srgb,#C9AD95 30%,transparent);transition:box-shadow .35s}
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
.js-item-product .item-name{opacity:1!important;font-family:var(--heading-font)!important;font-size:21px!important;font-weight:600!important;line-height:1.15!important;letter-spacing:0!important;color:var(--main-foreground)!important;margin:0 0 8px!important;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;height:2.3em;transition:color .25s}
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
  .cbc-vit-in h3{font-family:var(--heading-font);font-size:52px;font-weight:500;line-height:1;color:var(--main-foreground);margin:0 0 14px}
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

/* selos à esquerda (empilhados com o -%) para liberar o coração */
.js-item-product .labels-absolute{left:12px!important;right:auto!important;top:12px!important;align-items:flex-start!important}
.cbc-pct ~ .js-item-image-padding .labels-absolute,.js-item-product .item-image:has(.cbc-pct) .labels-absolute{top:44px!important}
/* favoritar */
.cbc-fav{position:absolute;top:12px;right:12px;z-index:4;width:40px;height:40px;border-radius:50%;border:0;padding:0;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.85);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);color:var(--main-foreground);box-shadow:0 6px 16px -10px rgba(0,0,0,.45);cursor:pointer;transition:transform .25s,background .25s,color .25s}
.cbc-fav:hover{transform:scale(1.08)}
.cbc-fav svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;transition:fill .25s}
.cbc-fav.on{color:#fff;background:#B5898B}
.cbc-fav.on svg{fill:currentColor}
.cbc-fav.pop{animation:cbcPop .45s cubic-bezier(.2,.9,.3,1.4)}
@keyframes cbcPop{0%{transform:scale(1)}40%{transform:scale(1.28)}100%{transform:scale(1)}}
/* espiar */
.cbc-peek{position:absolute;left:50%;bottom:12px;z-index:4;display:inline-flex;align-items:center;gap:8px;height:36px;padding:0 16px;border:0;border-radius:999px;background:rgba(255,255,255,.92);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);color:var(--main-foreground);font:600 12px/1 var(--body-font);letter-spacing:.04em;box-shadow:0 10px 20px -12px rgba(0,0,0,.45);cursor:pointer;opacity:0;transform:translate(-50%,8px);transition:opacity .3s,transform .3s,background .25s,color .25s}
.cbc-peek svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.js-item-product .item:hover .cbc-peek{opacity:1;transform:translate(-50%,0)}
.cbc-peek:hover{background:var(--main-foreground);color:var(--main-background)}
@media (hover:none){.cbc-peek{opacity:1;transform:translate(-50%,0);height:30px;padding:0 12px;font-size:11px;bottom:8px}.cbc-peek span{display:none}.cbc-peek{left:auto;right:8px;transform:none!important;width:30px;padding:0;justify-content:center}}
/* gaveta (espiar e favoritos) */
.cbc-ov{position:fixed;inset:0;z-index:20005;background:rgba(40,26,16,.42);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);opacity:0;pointer-events:none;transition:opacity .35s}
.cbc-ov.open{opacity:1;pointer-events:auto}
.cbc-dr{position:fixed;top:0;right:0;bottom:0;z-index:20006;width:min(480px,100%);background:var(--main-background);box-shadow:-30px 0 60px -30px rgba(0,0,0,.35);transform:translateX(105%);transition:transform .45s cubic-bezier(.2,.7,.2,1);display:flex;flex-direction:column}
.cbc-dr.open{transform:none}
.cbc-dr-hd{display:flex;align-items:center;justify-content:space-between;padding:18px 22px;border-bottom:1px solid color-mix(in srgb,#C9AD95 45%,transparent)}
.cbc-dr-hd b{font-family:var(--heading-font);font-size:24px;font-weight:600;color:var(--main-foreground)}
.cbc-dr-x{width:38px;height:38px;border-radius:50%;border:0;background:#fff;color:var(--main-foreground);display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 0 0 1px color-mix(in srgb,#C9AD95 55%,transparent)}
.cbc-dr-x svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round}
.cbc-dr-bd{flex:1;overflow:auto;padding:22px}
.cbc-q-img{position:relative;border-radius:22px;overflow:hidden;background:radial-gradient(120% 95% at 50% 26%,#fff 0%,#fff 34%,color-mix(in srgb,var(--main-background) 70%,var(--nav-desktop-background)) 100%);aspect-ratio:1/0.82}
.cbc-q-img img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;padding:8% 16% 14%;mix-blend-mode:multiply}
.cbc-q-eb{margin:20px 0 8px}
.cbc-q-nm{font-family:var(--heading-font);font-size:30px;font-weight:600;line-height:1.1;color:var(--main-foreground);margin:0 0 14px}
.cbc-q-pr.js-item-product{display:block!important;margin:0 0 16px!important}
.cbc-q-pr{padding:14px 0;border-top:1px solid color-mix(in srgb,#C9AD95 45%,transparent);border-bottom:1px solid color-mix(in srgb,#C9AD95 45%,transparent);margin-bottom:16px}
.cbc-q-pr .item-price-container{border:0!important;padding:0!important;min-height:0!important}
.cbc-q-ds{font:400 14px/1.65 var(--body-font);color:color-mix(in srgb,var(--main-foreground) 78%,transparent)}
.cbc-q-ds p{margin:0 0 10px}
.cbc-dr-ft{display:grid;gap:10px;padding:16px 22px 22px;border-top:1px solid color-mix(in srgb,#C9AD95 45%,transparent)}
.cbc-q-buy,.cbc-q-go{display:flex;align-items:center;justify-content:center;gap:9px;height:50px;border-radius:14px;border:0;font:700 14px/1 var(--body-font);text-decoration:none;cursor:pointer;transition:background .25s,color .25s}
.cbc-q-buy{background:var(--button-background);color:var(--button-foreground)}
.cbc-q-buy:hover{background:#A97C50}
.cbc-q-buy.ok{background:#7f9b6e}
.cbc-q-go{background:transparent;color:var(--main-foreground);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--main-foreground) 30%,transparent)}
.cbc-q-go:hover{background:#fff}
.cbc-q-buy svg,.cbc-q-go svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
/* lista de favoritos */
.cbc-fl{display:grid;gap:12px}
.cbc-fl a.it{display:grid;grid-template-columns:76px 1fr auto;gap:14px;align-items:center;padding:10px;border-radius:16px;background:#fff;text-decoration:none;color:var(--main-foreground);box-shadow:0 0 0 1px color-mix(in srgb,#C9AD95 35%,transparent)}
.cbc-fl .im{width:76px;height:76px;border-radius:12px;background:radial-gradient(circle at 50% 35%,#fff,color-mix(in srgb,var(--main-background) 70%,var(--nav-desktop-background)));display:flex;align-items:center;justify-content:center;overflow:hidden}
.cbc-fl .im img{width:100%;height:100%;object-fit:contain;padding:8px;mix-blend-mode:multiply}
.cbc-fl b{display:block;font-family:var(--heading-font);font-size:18px;font-weight:600;line-height:1.15}
.cbc-fl small{display:block;margin-top:4px;font:700 14px var(--body-font)}
.cbc-fl .rm{width:34px;height:34px;border-radius:50%;border:0;background:transparent;color:#B5898B;cursor:pointer}
.cbc-fl .rm svg{width:18px;height:18px;fill:currentColor}
.cbc-empty-f{text-align:center;padding:40px 10px;color:color-mix(in srgb,var(--main-foreground) 70%,transparent);font:400 14px/1.6 var(--body-font)}
.cbc-empty-f svg{width:44px;height:44px;fill:none;stroke:#B5898B;stroke-width:1.3;margin:0 auto 12px;display:block}
/* coração no cabeçalho */
.cbc-fav-h{position:relative}
.cbc-fav-h .cbc-bub svg{fill:none}
.cbc-fav-h i{position:absolute;top:-2px;right:-2px;min-width:18px;height:18px;padding:0 5px;border-radius:999px;background:#B5898B;color:#fff;font:700 10px/18px var(--body-font);font-style:normal;text-align:center;display:none}
.cbc-fav-h.has i{display:block}
.cbc-toast{position:fixed;left:50%;bottom:28px;z-index:20010;transform:translate(-50%,20px);opacity:0;padding:12px 18px;border-radius:999px;background:var(--main-foreground);color:var(--main-background);font:600 13px/1 var(--body-font);box-shadow:0 14px 30px -14px rgba(0,0,0,.5);transition:opacity .3s,transform .3s;pointer-events:none}
.cbc-toast.on{opacity:1;transform:translate(-50%,0)}
@media (max-width:767px){
  .cbc-dr{top:auto;width:100%;height:88vh;border-radius:22px 22px 0 0;transform:translateY(105%)}
  .cbc-dr.open{transform:none}
  .cbc-fav{width:34px;height:34px;top:8px;right:8px}
  .cbc-fav svg{width:16px;height:16px}
  .js-item-product .item-image:has(.cbc-pct) .labels-absolute{top:36px!important}
}


/* =====================  v6: card limpo de perfumaria + banner informativo + títulos com assinatura  ===================== */
/* foto limpa, grande, moldura branca */
.js-item-product .item-image{background:#EFE3D7!important;isolation:isolate;border-radius:18px!important;box-shadow:0 0 0 1px color-mix(in srgb,#C9AD95 30%,transparent)!important}
.js-item-product .js-item-image-padding{padding-bottom:100%!important}
.js-item-product .js-item-image-padding img{padding:7%!important;mix-blend-mode:multiply!important;filter:none!important}
.js-item-product .item:hover .js-item-image-padding img{transform:scale(1.05)!important}
/* texto */
.js-item-product .item-description{padding:14px 2px 0!important}
.cbc-eb{font-size:10px;margin-bottom:7px}
.js-item-product .item-name{font-family:var(--body-font)!important;font-size:15px!important;font-weight:500!important;line-height:1.35!important;height:2.7em!important;margin:0 0 10px!important}
.js-item-product .item-price-container{border-top:0!important;padding-top:0!important;min-height:64px!important;gap:4px!important}
.js-item-product .item-price{font-size:20px!important;font-weight:800!important}
/* parcelas com ícone de cartão / Pix com ícone */
.js-item-product .item-installments,.js-item-product .js-max-installments-container{display:flex!important;align-items:center;gap:7px}
.js-item-product .item-installments:before,.js-item-product .js-max-installments-container:before{content:"";flex:none;width:15px;height:15px;background:currentColor;opacity:.8;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.6' stroke-linecap='round'%3E%3Crect x='2.5' y='5' width='19' height='14' rx='2.5'/%3E%3Cpath d='M2.5 10h19M6.5 15h4'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.6' stroke-linecap='round'%3E%3Crect x='2.5' y='5' width='19' height='14' rx='2.5'/%3E%3Cpath d='M2.5 10h19M6.5 15h4'/%3E%3C/svg%3E") center/contain no-repeat}
.js-item-product .item-installments .product-installments:before{content:none!important}
.js-item-product [class*="payment-discount"]:not([class*="payment-discount"] *){display:flex;align-items:center;gap:7px}
.js-item-product [class*="payment-discount"]:not([class*="payment-discount"] *):before{content:"";flex:none;width:15px;height:15px;background:#A97C50;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2.5 21.5 12 12 21.5 2.5 12z'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2.5 21.5 12 12 21.5 2.5 12z'/%3E%3C/svg%3E") center/contain no-repeat}
/* botão: pílula contornada com divisória e sacola à direita (preenche no hover) */
.js-item-product .item-actions .js-addtocart.js-prod-submit-form,.js-item-product .item-actions .js-quickshop-modal-open,.cbc-buy:not(.off) a{height:46px!important;line-height:46px!important;padding:0 52px 0 16px!important;border-radius:999px!important;background:transparent url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%236B4A32' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z'/%3E%3Cpath d='M9 8V6.5a3 3 0 0 1 6 0V8'/%3E%3C/svg%3E") right 15px center/18px no-repeat!important;color:var(--main-foreground)!important;box-shadow:inset 0 0 0 1px var(--main-foreground)!important;font:700 12px/46px var(--body-font)!important;letter-spacing:.16em!important;text-transform:uppercase!important;position:relative}
.js-item-product .item-actions .item-submit-container:after{content:"";position:absolute;top:12px;bottom:12px;right:46px;width:1px;background:var(--main-foreground);opacity:.35;pointer-events:none;transition:opacity .25s}
.js-item-product .item-actions .js-addtocart.js-prod-submit-form:hover,.js-item-product .item-actions .js-quickshop-modal-open:hover,.cbc-buy:not(.off) a:hover{background:var(--main-foreground) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23F5EFE8' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z'/%3E%3Cpath d='M9 8V6.5a3 3 0 0 1 6 0V8'/%3E%3C/svg%3E") right 15px center/18px no-repeat!important;color:var(--main-background)!important;box-shadow:inset 0 0 0 1px var(--main-foreground),0 12px 22px -14px color-mix(in srgb,var(--main-foreground) 80%,transparent)!important}
.js-item-product .item-actions .item-submit-container:hover:after{background:var(--main-background);opacity:.5}
.js-item-product .item-actions .js-addtocart-placeholder{height:46px!important;line-height:46px!important;border-radius:999px!important;background:var(--main-foreground)!important;color:var(--main-background)!important;font:700 12px/46px var(--body-font)!important;letter-spacing:.12em!important;text-transform:uppercase!important;box-shadow:none!important}
/* favoritar / espiar mais discretos */
.cbc-fav{width:36px!important;height:36px!important;top:10px!important;right:10px!important;background:#fff!important;box-shadow:0 0 0 1px color-mix(in srgb,#C9AD95 45%,transparent)!important;backdrop-filter:none!important}
.cbc-fav.on{background:#B5898B!important;box-shadow:none!important}
.cbc-fav svg{width:17px!important;height:17px!important}
.cbc-peek{background:var(--main-foreground)!important;color:var(--main-background)!important;backdrop-filter:none!important;height:34px!important;font-size:11.5px!important}

/* títulos: nome do painel + assinatura manuscrita da marca */
.cbc-sh{justify-content:center!important;flex-direction:column;align-items:center!important;gap:0!important;border-bottom:0!important;padding-bottom:0!important;margin-bottom:30px!important;text-align:center}
.cbc-sh h2[class*="js-products-"]{font-family:var(--body-font)!important;font-size:30px!important;font-weight:400!important;letter-spacing:-.01em!important;text-align:center!important;line-height:1.1!important}
.cbc-scr{display:none!important}
.cbc-q-nm{font-size:24px!important}.cbc-dr-hd b{font-size:19px!important}
.cbc-q-img,.cbc-fl .im{background:#EFE3D7!important}
.js-item-product .item-image img{mix-blend-mode:multiply}
.cbc-sh h2 .cbc-scr-x,.cbc-vit-in .cbc-scr{display:block;font-family:"Allura",cursive!important;font-size:1.75em;font-weight:400;line-height:.8;color:#A97C50;margin-top:2px}
.cbc-sh > a{margin-top:14px;font-size:11px!important}
.cbc-vit-in h3{font-family:var(--body-font)!important;font-size:34px!important;font-weight:400!important;line-height:1.05!important}
.cbc-vit-in .cbc-scr{font-size:1.9em}

/* ---------- banner informativo (lido do painel; ícone escolhido pelo texto) ---------- */
.section-informative-banners{padding:26px 0!important;margin:0!important;border-top:1px solid color-mix(in srgb,#C9AD95 40%,transparent);border-bottom:1px solid color-mix(in srgb,#C9AD95 40%,transparent);background:color-mix(in srgb,var(--main-background) 60%,#fff)}
.section-informative-banners .container{max-width:1280px}
.js-informative-banners .swiper-wrapper{align-items:stretch!important}
.js-informative-banners .swiper-slide{display:flex;align-items:center}
.js-informative-banners .swiper-slide > .row{flex-wrap:nowrap;align-items:center;width:100%;padding:4px 22px}
.js-informative-banners .align-item-middle{position:static!important;transform:none!important;top:auto!important}
.js-informative-banners .col-auto{display:flex;align-items:center}
.cbc-ib{width:50px;height:50px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#fff;color:#A97C50;box-shadow:0 0 0 1px color-mix(in srgb,var(--label-background) 60%,transparent),0 0 0 5px color-mix(in srgb,var(--label-background) 10%,transparent)}
.cbc-ib svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}
.js-informative-banners .col.pl-3{padding-left:16px!important;border-left:0}
.js-informative-banners .col.pl-3,.js-informative-banners .col.pl-3 *{font-family:var(--body-font)!important}
.js-informative-banners .col.pl-3 h3{font-size:14px!important;font-weight:700!important;line-height:1.25!important;color:var(--main-foreground)!important;margin:0 0 3px!important;text-transform:none!important;letter-spacing:0!important}
.js-informative-banners .col.pl-3 .service-text{font-size:12.5px!important;line-height:1.4!important;color:color-mix(in srgb,var(--main-foreground) 68%,transparent)!important;margin:0!important}
@media (min-width:768px){.js-informative-banners .swiper-slide + .swiper-slide{border-left:1px solid color-mix(in srgb,#C9AD95 45%,transparent)}}
@media (max-width:767px){
  .section-informative-banners{padding:16px 0!important}
  .js-informative-banners .swiper-slide > .row{padding:4px 14px}
  .cbc-ib{width:42px;height:42px}
  .cbc-ib svg{width:20px;height:20px}
  .js-item-product .item-name{font-size:13.5px!important}
  .js-item-product .item-price{font-size:17px!important}
  .js-item-product .item-actions .js-addtocart.js-prod-submit-form,.js-item-product .item-actions .js-quickshop-modal-open,.cbc-buy:not(.off) a,.js-item-product .item-actions .js-addtocart-placeholder{height:40px!important;line-height:40px!important;font-size:10.5px!important;letter-spacing:.1em!important;padding:0 40px 0 10px!important;background-size:15px!important;background-position:right 11px center!important}
  .js-item-product .item-actions .item-submit-container:after{right:36px;top:10px;bottom:10px}
  .cbc-sh h2[class*="js-products-"]{font-size:24px!important}
}

.js-informative-banners .swiper-slide > .row{padding:4px 16px!important}
.js-informative-banners .col.pl-3{min-width:0;overflow:visible!important}
.js-informative-banners .col.pl-3 h3,.js-informative-banners .col.pl-3 .service-text{white-space:normal!important;overflow:visible!important;text-overflow:clip!important}
@media (min-width:992px){.js-informative-banners .swiper-wrapper{transform:none!important}.js-informative-banners .swiper-slide{flex:1 1 0!important;max-width:none!important;min-width:0}}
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
      info(link.getAttribute('href'), nm.textContent.trim(), function (d) { eb.textContent = d.cat || ''; if (!d.cat) eb.style.visibility = 'hidden'; });
    }
    if (item.querySelector('.item-actions .js-addtocart, .item-actions .js-quickshop-modal-open')) return;
    var stk = item.querySelector('.js-stock-label'); var soldOut = !!(stk && stk.offsetParent !== null);
    var b = document.createElement('div'); b.className = 'cbc-buy' + (soldOut ? ' off' : '');
    b.innerHTML = '<a href="' + (link ? link.getAttribute('href') : '#') + '">' + (soldOut ? 'Esgotado · ver detalhes' : 'Comprar') + '</a>';
    desc.appendChild(b);
  }
  function run() { [].forEach.call(document.querySelectorAll('.js-item-product'), function (c) { if (!c.closest('.cbc-dr')) dress(c); }); }
  /* 1ª seção de produtos em formato vitrine (desktop) */
  var first = document.querySelector('.cbc-sh');
  if (first && !document.querySelector('.cbc-vit')) {
    var sec = first.closest('section') || first.parentNode.parentNode;
    var grid = sec.querySelector('.row:has(> .js-item-product), [class*="-grid"]');
    if (grid) {
      sec.classList.add('cbc-vit');
      var row = document.createElement('div'); row.className = 'cbc-vit-row';
      var t = first.querySelector('h2').textContent.trim();
      row.innerHTML = '<div class="cbc-vit-in"><h3>' + t.replace(/[<>&]/g, '') + '</h3><p>Os perfumes mais pedidos da loja, escolhidos a dedo para você.</p><div class="dots"><i style="background:#D4A75C"></i><i style="background:#B5898B"></i><i style="background:#A97C50"></i></div><a href="/produtos/">Ver todos' + ARROW + '</a></div>';
      grid.parentNode.insertBefore(row, grid); row.appendChild(grid);
    }
  }
  run();
  new MutationObserver(run).observe(document.body, { childList: true, subtree: true });

  /* ===================== favoritos + espiar ===================== */
  var HEART = '<svg viewBox="0 0 24 24"><path d="M12 20.5s-7.5-4.6-9-9.4C1.9 7.6 4.2 4.5 7.5 4.5c2 0 3.4 1.1 4.5 2.6 1.1-1.5 2.5-2.6 4.5-2.6 3.3 0 5.6 3.1 4.5 6.6-1.5 4.8-9 9.4-9 9.4Z"/></svg>';
  var EYE = '<svg viewBox="0 0 24 24"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
  var XI = '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  var FAV = {}; try { FAV = JSON.parse(localStorage.cbcFav || '{}'); } catch (e) {}
  function saveFav() { try { localStorage.cbcFav = JSON.stringify(FAV); } catch (e) {} favCount(); }
  function key(u) { return (u || '').split('?')[0].replace(/^https?:\/\/[^/]+/, ''); }
  function bestImg(img) { if (!img) return ''; var ss = img.getAttribute('data-srcset') || img.getAttribute('srcset') || ''; var parts = ss.split(',').map(function (p) { return p.trim().split(' ')[0]; }).filter(Boolean); return parts[parts.length - 1] || img.currentSrc || img.src || ''; }
  var toastEl; function toast(t) { if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'cbc-toast'; document.body.appendChild(toastEl); } toastEl.textContent = t; toastEl.classList.add('on'); clearTimeout(toastEl._t); toastEl._t = setTimeout(function () { toastEl.classList.remove('on'); }, 1800); }
  /* gaveta única */
  var ov = document.createElement('div'); ov.className = 'cbc-ov';
  var dr = document.createElement('aside'); dr.className = 'cbc-dr'; dr.setAttribute('aria-hidden', 'true');
  dr.innerHTML = '<div class="cbc-dr-hd"><b></b><button type="button" class="cbc-dr-x" aria-label="Fechar">' + XI + '</button></div><div class="cbc-dr-bd"></div><div class="cbc-dr-ft"></div>';
  document.body.appendChild(ov); document.body.appendChild(dr);
  function openDr(title) { dr.querySelector('.cbc-dr-hd b').textContent = title; ov.classList.add('open'); dr.classList.add('open'); dr.setAttribute('aria-hidden', 'false'); document.documentElement.style.overflow = 'hidden'; }
  function closeDr() { ov.classList.remove('open'); dr.classList.remove('open'); dr.setAttribute('aria-hidden', 'true'); document.documentElement.style.overflow = ''; }
  ov.addEventListener('click', closeDr); dr.querySelector('.cbc-dr-x').addEventListener('click', closeDr);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDr(); });
  /* coração do cabeçalho */
  var acts = document.querySelector('.cbc-acts');
  var favH;
  if (acts && !acts.querySelector('.cbc-fav-h')) {
    favH = document.createElement('button'); favH.type = 'button'; favH.className = 'cbc-act cbc-fav-h'; favH.setAttribute('aria-label', 'Favoritos');
    favH.innerHTML = '<span class="cbc-bub">' + HEART + '</span><i></i>';
    var accA = acts.querySelector('.cbc-acc'); acts.insertBefore(favH, accA || acts.firstChild);
    favH.addEventListener('click', showFavs);
  }
  function favCount() { var n = Object.keys(FAV).length; if (favH) { favH.classList.toggle('has', n > 0); favH.querySelector('i').textContent = n; } }
  favCount();
  function showFavs() {
    var ks = Object.keys(FAV), bd = dr.querySelector('.cbc-dr-bd'), ft = dr.querySelector('.cbc-dr-ft');
    bd.innerHTML = ks.length ? '<div class="cbc-fl">' + ks.map(function (k) { var f = FAV[k]; return '<a class="it" href="' + k + '"><span class="im"><img src="' + f.img + '" alt=""></span><span><b>' + f.name + '</b><small>' + (f.price || '') + '</small></span><button type="button" class="rm" data-k="' + k + '" aria-label="Remover">' + HEART + '</button></a>'; }).join('') + '</div>'
      : '<div class="cbc-empty-f">' + HEART + 'Toque no coração dos produtos que você amou<br>e eles ficam guardados aqui.</div>';
    ft.innerHTML = '<a class="cbc-q-go" href="/produtos/">Continuar comprando</a>';
    [].forEach.call(bd.querySelectorAll('.rm'), function (b) { b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); delete FAV[b.getAttribute('data-k')]; saveFav(); syncHearts(); showFavs(); }); });
    openDr('Meus favoritos');
  }
  function syncHearts() { [].forEach.call(document.querySelectorAll('.cbc-fav'), function (b) { b.classList.toggle('on', !!FAV[b.getAttribute('data-k')]); }); }
  function addExtras(card) {
    if (card.__cbcx) return; var item = card.querySelector('.item') || card, img = item.querySelector('.item-image'), link = item.querySelector('a.item-link');
    if (!img || !link) return; card.__cbcx = 1;
    var k = key(link.getAttribute('href')), nm = (item.querySelector('.item-name') || {}).textContent || '';
    var fb = document.createElement('button'); fb.type = 'button'; fb.className = 'cbc-fav' + (FAV[k] ? ' on' : ''); fb.setAttribute('data-k', k); fb.setAttribute('aria-label', 'Favoritar'); fb.innerHTML = HEART;
    fb.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (FAV[k]) { delete FAV[k]; toast('Removido dos favoritos'); }
      else { var pr = item.querySelector('.js-price-display'); FAV[k] = { name: nm.trim(), img: bestImg(item.querySelector('img')), price: pr ? pr.textContent.trim() : '' }; toast('Guardado nos favoritos ♡'); }
      saveFav(); syncHearts(); fb.classList.remove('pop'); void fb.offsetWidth; fb.classList.add('pop');
    });
    var pk = document.createElement('button'); pk.type = 'button'; pk.className = 'cbc-peek'; pk.innerHTML = EYE + '<span>Espiar</span>'; pk.setAttribute('aria-label', 'Espiar produto');
    pk.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); peek(item, k, nm.trim()); });
    img.appendChild(fb); img.appendChild(pk);
  }
  function peek(item, k, nm) {
    var bd = dr.querySelector('.cbc-dr-bd'), ft = dr.querySelector('.cbc-dr-ft');
    var eb = item.querySelector('.cbc-eb'), pr = item.querySelector('.item-price-container');
    bd.innerHTML = '<div class="cbc-q-img"><img src="' + bestImg(item.querySelector('img')) + '" alt=""></div><div class="cbc-eb cbc-q-eb">' + (eb ? eb.textContent : '') + '</div><h3 class="cbc-q-nm"></h3><div class="cbc-q-pr js-item-product"></div><div class="cbc-q-ds">Carregando a descrição…</div>';
    bd.querySelector('.cbc-q-nm').textContent = nm;
    if (pr) bd.querySelector('.cbc-q-pr').appendChild(pr.cloneNode(true));
    var nat = item.querySelector('.item-actions .js-addtocart.js-prod-submit-form, .item-actions .js-quickshop-modal-open');
    ft.innerHTML = (nat ? '<button type="button" class="cbc-q-buy">' + BAG + '<span>Adicionar à sacola</span></button>' : '') + '<a class="cbc-q-go" href="' + k + '">Ver página completa' + ARROW + '</a>';
    if (nat) ft.querySelector('.cbc-q-buy').addEventListener('click', function () {
      var b = this; nat.click();
      if (!nat.classList.contains('js-quickshop-modal-open')) { b.classList.add('ok'); b.querySelector('span').textContent = 'Adicionado à sacola'; setTimeout(closeDr, 900); } else closeDr();
    });
    openDr('Espiar');
    fetch(k).then(function (r) { return r.text(); }).then(function (h) {
      var d = new DOMParser().parseFromString(h, 'text/html'), uc = d.querySelector('.user-content');
      var t = uc ? [].map.call(uc.querySelectorAll('p, li'), function (p) { return p.textContent.trim(); }).filter(Boolean) : [];
      if (!t.length && uc) t = [uc.textContent.trim()];
      bd.querySelector('.cbc-q-ds').innerHTML = t.length ? t.slice(0, 8).map(function (x) { return '<p>' + x.replace(/[<>&]/g, '') + '</p>'; }).join('') : '';
    }).catch(function () { bd.querySelector('.cbc-q-ds').textContent = ''; });
  }
  function runX() { [].forEach.call(document.querySelectorAll('.js-item-product'), function (c) { if (!c.closest('.cbc-dr')) addExtras(c); }); }
  runX(); new MutationObserver(runX).observe(document.body, { childList: true, subtree: true });

  /* assinatura manuscrita nos títulos (o nome continua vindo do painel) */
  var SCR = {};
  [].forEach.call(document.querySelectorAll('.cbc-sh h2[class*="js-products-"]'), function (h) {
    if (h.querySelector('.cbc-scr')) return; var m = h.className.match(/js-products-([a-z]+)/); var w = m && SCR[m[1]];
    if (w) h.insertAdjacentHTML('beforeend', '<span class="cbc-scr">' + w + '</span>');
  });
  var vh = document.querySelector('.cbc-vit-in h3'); 
  /* banner informativo: ícone próprio escolhido pelo texto que a cliente escreve no painel */
  var IBI = [
    [/envi|frete|entreg|brasil/i, '<path d="M2.5 7h11v9.5h-11zM13.5 10h4l3 3.2v3.3h-7"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>'],
    [/cupom|off|desconto|%|primeira/i, '<path d="M3.5 8.5V6.5a1 1 0 0 1 1-1h15a1 1 0 0 1 1 1v2a2.5 2.5 0 0 0 0 5v2a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1v-2a2.5 2.5 0 0 0 0-5Z"/><path d="M9.5 14.5l5-5M9.6 9.6h.01M14.4 14.4h.01"/>'],
    [/segur|protegid|ssl/i, '<path d="M12 3 19.5 6v5.5c0 4.6-3.2 8-7.5 9.5-4.3-1.5-7.5-4.9-7.5-9.5V6z"/><rect x="9" y="10.5" width="6" height="5" rx="1"/><path d="M10.2 10.5V9a1.8 1.8 0 0 1 3.6 0v1.5"/>'],
    [/origin|garant|proced|autent/i, '<circle cx="12" cy="9.5" r="5.5"/><path d="m9.8 9.6 1.5 1.5 2.9-3"/><path d="M8.6 14 7 20.5l5-2.3 5 2.3-1.6-6.5"/>'],
    [/pix/i, '<path d="M12 3 21 12 12 21 3 12z"/><path d="M8.5 12h7"/>'],
    [/parcel|cart[aã]o|juros|x de/i, '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6.5 15h4"/>'],
    [/troc|devol/i, '<path d="M4 9a8 8 0 0 1 14.5-3L20 8"/><path d="M20 3.5V8h-4.5"/><path d="M20 15a8 8 0 0 1-14.5 3L4 16"/><path d="M4 20.5V16h4.5"/>'],
    [/atend|whats|d[uú]vid|suporte/i, '<path d="M20 11.6a8.2 8.2 0 0 1-12.1 7.2L4 20l1.3-3.8A8.2 8.2 0 1 1 20 11.6Z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/>'],
    [/brinde|presente|amostra/i, '<rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M3.5 9h17v3h-17zM12 9v11"/><path d="M12 9c-1.5-3-5-3.5-5-1.2C7 9 9.5 9 12 9Zm0 0c1.5-3 5-3.5 5-1.2C17 9 14.5 9 12 9Z"/>']
  ];
  function dressIB() {
    [].forEach.call(document.querySelectorAll('.js-informative-banners .swiper-slide'), function (sl) {
      if (sl.__cbc) return; var box = sl.querySelector('.col-auto'); if (!box) return; sl.__cbc = 1;
      var tx = sl.textContent, ic = '<path d="M12 3c.9 3.6 2.4 5.1 6 6-3.6.9-5.1 2.4-6 6-.9-3.6-2.4-5.1-6-6 3.6-.9 5.1-2.4 6-6Z"/>';
      IBI.some(function (r) { if (r[0].test(tx)) { ic = r[1]; return true; } });
      box.innerHTML = '<span class="cbc-ib"><svg viewBox="0 0 24 24" aria-hidden="true">' + ic + '</svg></span>';
    });
  }
  dressIB(); new MutationObserver(dressIB).observe(document.body, { childList: true, subtree: true });
  [].forEach.call(document.querySelectorAll('.js-section-banner-home'), function (s) { if (!s.querySelector('img, video, iframe') && !s.innerText.trim()) s.classList.add('cbc-empty'); });
})();
