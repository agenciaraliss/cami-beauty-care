(function () {
  /* ---------- página de produto ---------- */
  if (window.__cbcProd || !document.body.classList.contains('template-product')) return; window.__cbcProd = 1;
  var pc = document.querySelector('.js-product-container'); if (!pc) return;
  var css = `
.template-product .js-swiper-product,.template-product .js-swiper-product .swiper-slide,.template-product .product-slider-image-container{background:#EFE3D7!important;border-radius:24px;isolation:isolate}
.template-product .js-swiper-product{overflow:hidden}
.template-product .js-swiper-product img{mix-blend-mode:multiply;padding:7%!important;object-fit:contain!important}
.template-product .js-swiper-product .swiper-pagination-bullet{width:7px;height:7px;background:var(--main-foreground);opacity:.25}
.template-product .js-swiper-product .swiper-pagination-bullet-active{opacity:1;width:22px;border-radius:4px}
.js-product-container .page-header{padding:0!important;margin:0 0 6px}
.js-product-container .breadcrumbs{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 18px!important;font:600 10.5px/1.4 var(--body-font)!important;letter-spacing:.16em;text-transform:uppercase;color:#A97C50!important}
.js-product-container .breadcrumbs *{color:inherit!important;font:inherit!important;text-decoration:none!important}
.js-product-container .breadcrumbs .separator{opacity:.5}
.js-product-container .breadcrumbs .crumb.active{display:none}
.js-product-container .breadcrumbs .separator:nth-last-child(2){display:none}
.cbc-pd-eb{display:inline-flex;align-items:center;gap:7px;margin:0 0 10px;font:700 10.5px/1 var(--body-font);letter-spacing:.2em;text-transform:uppercase;color:var(--main-foreground)}
.cbc-pd-eb:before{content:"";width:6px;height:6px;border-radius:50%;background:var(--label-background)}
.js-product-container h1.js-product-name{margin:0 0 18px!important;font:500 32px/1.15 var(--body-font)!important;letter-spacing:-.02em;color:var(--main-foreground)!important}
.js-product-container .price-container{display:block!important;width:100%!important}
.js-product-container .js-price-container{display:flex;align-items:baseline;gap:12px;margin:0 0 14px!important}
.js-product-container .js-price-display{font:700 30px/1 var(--body-font)!important;letter-spacing:-.02em;color:var(--main-foreground)!important}
.js-product-container .js-compare-price-display{font:500 16px/1 var(--body-font)!important;color:color-mix(in srgb,var(--main-foreground) 50%,transparent)!important;text-decoration:line-through}
.js-product-container .js-product-payments-container{width:100%;display:grid;gap:8px;margin:0 0 14px!important;padding:16px 18px;border-radius:16px;background:#fff;box-shadow:0 0 0 1px color-mix(in srgb,#C9AD95 35%,transparent);cursor:pointer}
.js-product-container .js-product-payments-container>*{margin:0!important}
.js-product-container .js-max-installments-container,.js-product-container .js-product-discount-container{display:flex;align-items:center;gap:10px;font:500 13.5px/1.35 var(--body-font)!important;color:var(--main-foreground)!important}
.js-product-container .js-max-installments-container:before,.js-product-container .js-product-discount-container:before{content:"";flex:none;width:18px;height:18px;background:#A97C50;-webkit-mask:var(--cbc-m) center/contain no-repeat;mask:var(--cbc-m) center/contain no-repeat}
.js-product-container .js-product-discount-container .text-accent{color:#A97C50!important;font-weight:700}
.js-product-container .js-product-payments-container>a{font:600 12px/1 var(--body-font)!important;letter-spacing:.06em;color:#A97C50!important;text-decoration:underline!important;text-underline-offset:3px;display:inline-flex!important;align-items:center;gap:6px}
.js-product-container .js-product-payments-container>a svg{display:none}
.js-product-container .free-shipping-message{display:flex!important;align-items:center;gap:10px;margin:0 0 4px!important;padding:12px 16px;border-radius:14px;background:color-mix(in srgb,#E8D3C0 35%,#fff);font:500 13px/1.35 var(--body-font)!important;color:var(--main-foreground)!important}
.js-product-container .free-shipping-message .float-left{float:none!important;margin:0!important;display:flex}
.js-product-container .free-shipping-message svg{fill:#A97C50!important;width:18px;height:18px}
.js-product-container .free-shipping-message *{font:inherit!important}
.js-product-container .free-shipping-message .text-accent{color:#A97C50!important;font-weight:700!important}
.js-product-container .js-product-form{margin-top:20px!important}
.js-product-container .js-product-form .row.no-gutters{gap:10px;flex-wrap:wrap!important;margin-bottom:14px!important}
.js-product-container .js-product-form .row.no-gutters>.col-12{flex:0 0 100%!important;max-width:100%!important}
.js-product-container .js-product-form .col-4,.js-product-container .js-product-form .col-md-3{flex:0 0 132px!important;max-width:132px!important;margin:0!important}
.js-product-container .js-product-form .col-8,.js-product-container .js-product-form .col-md-9{flex:1 1 0!important;min-width:0;max-width:none!important}
.js-product-container .js-quantity{margin:0!important}
.js-product-container .form-quantity{height:54px!important;border-radius:999px!important;background:#fff!important;box-shadow:inset 0 0 0 1px color-mix(in srgb,#C9AD95 60%,transparent)!important;border:0!important;align-items:center;overflow:hidden}
.js-product-container .form-quantity *{border:0!important;background:transparent!important;box-shadow:none!important;color:var(--main-foreground)!important;font:600 15px/1 var(--body-font)!important}
.js-product-container .form-quantity input{text-align:center;height:52px!important}
.js-product-container .js-addtocart.btn-add-to-cart,.js-product-container .js-addtocart-placeholder{height:54px!important;border:0!important;border-radius:999px!important;background:var(--main-foreground)!important;color:#fff!important;font:700 12.5px/54px var(--body-font)!important;letter-spacing:.18em!important;text-transform:uppercase;transition:background .25s;padding:0 20px!important}
.js-product-container .js-addtocart.btn-add-to-cart:hover{background:#A97C50!important}
.js-product-container .js-addtocart-placeholder *{color:#fff!important;font:inherit!important}
.js-product-container .js-product-payments-container{max-width:none!important}
.product-shipping-calculator .js-accordion-private-content{display:block!important;height:auto!important}
.product-shipping-calculator .js-accordion-private-toggle{pointer-events:none;margin-bottom:6px!important}
.product-shipping-calculator .js-accordion-private-toggle .col-auto{display:none!important}
.js-product-container .product-shipping-calculator{padding:12px 18px 16px!important;border-radius:16px;background:#fff;box-shadow:0 0 0 1px color-mix(in srgb,#C9AD95 35%,transparent)}
.js-product-container .product-shipping-calculator *{font-family:var(--body-font)!important}
.js-product-container .product-shipping-calculator input{height:46px!important;border-radius:999px!important;border:1px solid color-mix(in srgb,#C9AD95 60%,transparent)!important;background:var(--main-background)!important;padding:0 16px!important}
.js-product-container .product-shipping-calculator .btn{height:46px!important;border-radius:999px!important;background:var(--main-foreground)!important;color:#fff!important;border:0!important;font:700 11px/46px var(--body-font)!important;letter-spacing:.14em;text-transform:uppercase;padding:0 18px!important}
.template-product h6.font-body{margin:10px 0 14px!important;font:700 11px/1 var(--body-font)!important;letter-spacing:.2em;text-transform:uppercase;color:#A97C50!important}
.template-product h6.font-body:after{content:"";display:block;width:28px;height:1px;margin-top:12px;background:var(--label-background)}
.template-product .user-content{font:400 15px/1.75 var(--body-font)!important;color:color-mix(in srgb,var(--main-foreground) 82%,transparent)!important}
.template-product .user-content *{font-family:var(--body-font)!important}
.template-product .user-content p{margin:0 0 14px!important}
.template-product .social-share{font:600 11px/1 var(--body-font)!important;letter-spacing:.14em;text-transform:uppercase;color:#A97C50!important}
.template-product .products-section-title{text-align:center;margin:10px 0 30px!important;font:500 30px/1.15 var(--body-font)!important;letter-spacing:-.015em;color:var(--main-foreground)!important}
.template-product .products-section-title:after{content:"";display:block;width:40px;height:1px;margin:16px auto 0;background:var(--label-background)}
.js-product-container .form-quantity{display:flex!important;flex-wrap:nowrap!important;align-items:stretch!important;padding:0 4px!important}
.js-product-container .form-quantity .form-quantity-icon{flex:0 0 38px!important;width:38px!important;height:52px!important;margin:0!important;padding:0!important;display:flex!important;align-items:center!important;justify-content:center!important;cursor:pointer;border-radius:999px!important}
.js-product-container .form-quantity .form-quantity-icon:hover{background:color-mix(in srgb,var(--main-background) 70%,#fff)!important}
.js-product-container .form-quantity .form-quantity-icon svg{width:14px!important;height:14px!important;margin:0!important;position:static!important;fill:var(--main-foreground)!important}
.js-product-container .form-quantity .form-control-container{flex:1 1 auto!important;display:flex!important;align-items:center!important;padding:0!important}
.js-product-container .form-quantity input{width:100%!important;height:52px!important;padding:0!important;line-height:52px!important;font-size:16px!important}
.js-product-container .js-product-payments-container{gap:10px!important;padding:16px 18px!important}
.js-product-container .js-max-installments-container,.js-product-container .js-product-discount-container{gap:0!important;flex-wrap:wrap}
.js-product-container .js-max-installments-container:before,.js-product-container .js-product-discount-container:before{margin-right:10px}
.js-product-container .js-product-discount-container *{margin:0 4px 0 0!important;padding:0!important}
.js-product-container .js-max-installments-container *{margin:0!important}
.js-product-container .js-product-payments-container>a{margin:2px 0 0 28px!important;width:max-content}
.js-product-container .free-shipping-message{box-shadow:inset 0 0 0 1px color-mix(in srgb,#C9AD95 30%,transparent);background:color-mix(in srgb,#E8D3C0 30%,#fff)!important}
.cbc-pd-cp{position:relative;display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:14px;margin:0 0 14px;padding:16px 18px;border-radius:16px;background:linear-gradient(120deg,color-mix(in srgb,#E8D3C0 55%,#fff),#fff);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--label-background) 55%,transparent);overflow:hidden}
.cbc-pd-cp:before,.cbc-pd-cp:after{content:"";position:absolute;top:50%;width:16px;height:16px;margin-top:-8px;border-radius:50%;background:var(--main-background);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--label-background) 55%,transparent)}
.cbc-pd-cp:before{left:-8px}.cbc-pd-cp:after{right:-8px}
.cbc-pd-cp i{width:42px;height:42px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--main-foreground);color:var(--label-background)}
.cbc-pd-cp i svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.cbc-pd-cp b{display:block;font:700 15px/1.25 var(--body-font);color:var(--main-foreground)}
.cbc-pd-cp small{display:block;margin-top:3px;font:400 12.5px/1.4 var(--body-font);color:color-mix(in srgb,var(--main-foreground) 70%,transparent)}
.cbc-pd-cp small strong{color:var(--main-foreground);font-weight:700}
.cbc-pd-cp button{display:flex;flex-direction:column;align-items:center;gap:3px;padding:9px 14px;border:1px dashed color-mix(in srgb,var(--main-foreground) 45%,transparent);border-radius:12px;background:#fff;cursor:pointer;font-family:var(--body-font);color:var(--main-foreground);transition:background .2s}
.cbc-pd-cp button:hover{background:var(--main-background)}
.cbc-pd-cp button span{font:800 12.5px/1 var(--body-font);letter-spacing:.08em;text-transform:uppercase}
.cbc-pd-cp button em{font:600 9.5px/1 var(--body-font);font-style:normal;letter-spacing:.14em;text-transform:uppercase;color:#A97C50}
.cbc-pd-tr{margin:0 0 18px;padding:4px 18px;border-radius:16px;background:#fff;box-shadow:0 0 0 1px color-mix(in srgb,#C9AD95 35%,transparent)}
.cbc-pd-tr div{display:grid;grid-template-columns:22px 1fr;gap:12px;align-items:center;padding:12px 0;box-shadow:0 1px 0 color-mix(in srgb,#C9AD95 25%,transparent)}
.cbc-pd-tr div:last-child{box-shadow:none}
.cbc-pd-tr svg{width:22px;height:22px;fill:none;stroke:#A97C50;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.cbc-pd-tr b{display:block;font:700 13.5px/1.25 var(--body-font);color:var(--main-foreground)}
.cbc-pd-tr small{display:block;font:400 12.5px/1.35 var(--body-font);color:color-mix(in srgb,var(--main-foreground) 65%,transparent)}
@media (max-width:767px){.cbc-pd-cp{grid-template-columns:auto 1fr;padding:16px}.cbc-pd-cp button{grid-column:1/-1;flex-direction:row;justify-content:center;gap:10px;padding:11px}}
.cbc-pd-bar{position:fixed;left:0;right:0;bottom:0;z-index:1030;display:flex;align-items:center;gap:12px;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:color-mix(in srgb,var(--main-background) 92%,transparent);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 -1px 0 color-mix(in srgb,#C9AD95 40%,transparent);transform:translateY(110%);transition:transform .3s}
.cbc-pd-bar.on{transform:none}
.cbc-pd-bar img{width:46px;height:46px;border-radius:12px;object-fit:contain;background:#EFE3D7;mix-blend-mode:multiply;padding:3px}
.cbc-pd-bar div{flex:1;min-width:0}
.cbc-pd-bar b{display:block;font:600 12.5px/1.25 var(--body-font);color:var(--main-foreground);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cbc-pd-bar span{display:block;font:700 15px/1.2 var(--body-font);color:var(--main-foreground)}
.cbc-pd-bar button{flex:none;height:46px;padding:0 22px;border:0;border-radius:999px;background:var(--main-foreground);color:#fff;font:700 11px/1 var(--body-font);letter-spacing:.14em;text-transform:uppercase}
@media (min-width:768px){.cbc-pd-bar{display:none}}
@media (max-width:767px){
  .js-product-container h1.js-product-name{font-size:25px!important}
  .js-product-container .js-price-display{font-size:26px!important}
  .template-product .js-swiper-product{border-radius:0}
  .template-product .products-section-title{font-size:24px!important}
  .template-product .js-btn-fixed-bottom,.template-product .btn-whatsapp{bottom:80px!important}
}
`;
  var CARD = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3' y='5.5' width='18' height='13' rx='2.5'/%3E%3Cpath d='M3 10h18M7 15h3'/%3E%3C/svg%3E\")";
  var GEM = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 3 21 12 12 21 3 12Z'/%3E%3Cpath d='M12 8.5 15.5 12 12 15.5 8.5 12Z'/%3E%3C/svg%3E\")";
  css += '.js-product-container .js-max-installments-container{--cbc-m:' + CARD + '}.js-product-container .js-product-discount-container{--cbc-m:' + GEM + '}';
  var st = document.createElement('style'); st.id = 'cbc-prod-css'; st.textContent = css; document.head.appendChild(st);
  function esc(s) { var d = document.createElement('div'); d.textContent = s == null ? '' : String(s); return d.innerHTML; }

  /* categoria acima do nome, vinda do breadcrumb */
  var h1 = pc.querySelector('.js-product-name');
  var crumbs = [].slice.call(pc.querySelectorAll('.breadcrumbs a.crumb'));
  var cat = crumbs.length > 1 ? crumbs[crumbs.length - 1].textContent.trim() : '';
  if (false && h1 && cat && !pc.querySelector('.cbc-pd-eb')) { /* desligado: repetia a categoria que já aparece no caminho */ var eb = document.createElement('span'); eb.className = 'cbc-pd-eb'; eb.textContent = cat; h1.parentNode.insertBefore(eb, h1); }

  /* cupom e selos vêm do banner informativo do painel (home): se a cliente trocar o nome do cupom, a porcentagem ou os selos, a página acompanha */
  function brl(n) { return 'R$ ' + Number(n).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function num(t) { var m = String(t || '').replace(/[^\d,.]/g, '').replace(/\./g, '').replace(',', '.'); return parseFloat(m) || 0; }
  var ICO = {
    cupom: '<svg viewBox="0 0 24 24"><path d="M4 7.5A1.5 1.5 0 0 1 5.5 6h13A1.5 1.5 0 0 1 20 7.5V10a2 2 0 0 0 0 4v2.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 16.5V14a2 2 0 0 0 0-4z"/><path d="M14 6v12" stroke-dasharray="1.5 2"/></svg>',
    envio: '<svg viewBox="0 0 24 24"><path d="M3 7.5h11v8.5H3zM14 10.5h4l3 3v2.5h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/></svg>',
    segur: '<svg viewBox="0 0 24 24"><path d="M12 3.5 19 6v5.5c0 4.3-2.9 7.6-7 9-4.1-1.4-7-4.7-7-9V6z"/><path d="m9 12 2 2 4-4"/></svg>',
    origin: '<svg viewBox="0 0 24 24"><circle cx="12" cy="10" r="5.5"/><path d="m9.5 10 1.7 1.7 3.3-3.3M8.5 14.5 7 21l5-2.5 5 2.5-1.5-6.5"/></svg>',
    pix: '<svg viewBox="0 0 24 24"><path d="M12 3 21 12 12 21 3 12Z"/><path d="M12 8.5 15.5 12 12 15.5 8.5 12Z"/></svg>',
    card: '<svg viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 15h3"/></svg>',
    dot: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7.5"/><path d="m9 12 2 2 4-4"/></svg>'
  };
  function icoFor(t) { t = t.toLowerCase(); return /envi|entreg|frete/.test(t) ? ICO.envio : /segur|protegid/.test(t) ? ICO.segur : /origin|garant|proced/.test(t) ? ICO.origin : /pix/.test(t) ? ICO.pix : /parcel|cart[aã]o/.test(t) ? ICO.card : ICO.dot; }
  function getIB() {
    try { var c = JSON.parse(sessionStorage.getItem('cbcIB') || 'null'); if (c && Date.now() - c.t < 18e5) return Promise.resolve(c.v); } catch (e) { }
    return fetch('/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
      var d = new DOMParser().parseFromString(h, 'text/html'), seen = {}, v = [];
      [].forEach.call(d.querySelectorAll('.js-informative-banners .swiper-slide'), function (s) {
        var t = ((s.querySelector('h3') || {}).textContent || '').trim(), p = ((s.querySelector('p') || {}).textContent || '').trim();
        if (t && !seen[t]) { seen[t] = 1; v.push({ t: t, p: p }); }
      });
      try { sessionStorage.setItem('cbcIB', JSON.stringify({ t: Date.now(), v: v })); } catch (e) { }
      return v;
    }).catch(function () { return []; });
  }
  var form2 = pc.querySelector('.js-product-form'), pay = pc.querySelector('.js-product-payments-container');
  getIB().then(function (ib) {
    var cp = ib.filter(function (x) { return /cupom|c[oó]digo/i.test(x.t + ' ' + x.p); })[0];
    if (cp && pay && !pc.querySelector('.cbc-pd-cp')) {
      var all = cp.t + ' ' + cp.p;
      var code = ((all.match(/["“”'‘’]([^"“”'‘’]{3,30})["“”'‘’]/) || [])[1] || (all.match(/\b[A-Z0-9]{4,}\b/) || [])[0] || '').trim();
      var pct = parseFloat(((all.match(/(\d+(?:[.,]\d+)?)\s*%/) || [])[1] || '0').replace(',', '.'));
      if (code) {
        var box = document.createElement('div'); box.className = 'cbc-pd-cp';
        var note = /n[aã]o\s+acumulativ/i.test(all) ? ' Não acumulativo.' : '';
        box.innerHTML = '<i>' + ICO.cupom + '</i><div><b>' + (pct ? pct.toString().replace('.', ',') + '% OFF com cupom' : esc(cp.t)) + '</b><small data-cp></small></div><button type="button"><span>' + esc(code.toUpperCase()) + '</span><em>Copiar código</em></button>';
        pay.parentNode.insertBefore(box, pay.nextSibling);
        var sm = box.querySelector('[data-cp]'), pd = pc.querySelector('.js-price-display');
        var upd = function () { var v = num(pd && pd.textContent); sm.innerHTML = pct && v ? 'Fica <strong>' + brl(v * (1 - pct / 100)) + '</strong> usando o cupom no carrinho.' + note : esc(cp.p); };
        upd(); if (pd) setInterval(upd, 1000);
        var bt = box.querySelector('button'), em = bt.querySelector('em');
        bt.onclick = function () {
          var ok = function () { em.textContent = 'Copiado!'; setTimeout(function () { em.textContent = 'Copiar código'; }, 1800); };
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code.toUpperCase()).then(ok, ok);
          else { var ta = document.createElement('textarea'); ta.value = code.toUpperCase(); document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) { } ta.remove(); ok(); }
        };
      }
    }
    var rest = ib.filter(function (x) { return x !== cp; }).slice(0, 3);
    if (rest.length && form2 && !pc.querySelector('.cbc-pd-tr')) {
      var tr = document.createElement('div'); tr.className = 'cbc-pd-tr';
      tr.innerHTML = rest.map(function (x) { return '<div>' + icoFor(x.t + ' ' + x.p) + '<span><b>' + esc(x.t) + '</b>' + (x.p ? '<small>' + esc(x.p) + '</small>' : '') + '</span></div>'; }).join('');
      /* fica depois da caixa de CEP (que vem logo abaixo do Comprar) */
      var calc = form2.querySelector('.product-shipping-calculator'), anchor = calc ? (calc.closest('.mb-4') || calc) : (form2.querySelector('.row.no-gutters') || form2);
      anchor.parentNode.insertBefore(tr, anchor.nextSibling);
    }
  });

  /* barra fixa no celular quando o botão sai da tela */
  var btn = pc.querySelector('.js-addtocart.btn-add-to-cart');
  if (btn && 'IntersectionObserver' in window) {
    var img = document.querySelector('.js-swiper-product img'), src = img ? (img.getAttribute('data-srcset') || img.getAttribute('srcset') || img.currentSrc || img.src || '') : '';
    src = (src.split(',')[0] || '').trim().split(' ')[0]; if (src.indexOf('//') === 0) src = 'https:' + src;
    var bar = document.createElement('div'); bar.className = 'cbc-pd-bar';
    var price = (pc.querySelector('.js-price-display') || {}).textContent || '';
    bar.innerHTML = (src ? '<img src="' + src + '" alt="">' : '') + '<div><b>' + esc(h1 ? h1.textContent.trim() : '') + '</b><span>' + esc(price.trim()) + '</span></div><button type="button">Comprar</button>';
    document.body.appendChild(bar);
    bar.querySelector('button').onclick = function () { btn.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(function () { btn.click(); }, 350); };
    var foot = document.querySelector('.cf') || document.querySelector('footer');
    var seenBtn = true, seenFoot = false;
    function upd() { bar.classList.toggle('on', !seenBtn && !seenFoot && btn.getBoundingClientRect().top < 0); }
    new IntersectionObserver(function (es) { seenBtn = es[0].isIntersecting; upd(); }).observe(btn);
    if (foot) new IntersectionObserver(function (es) { seenFoot = es[0].isIntersecting; upd(); }).observe(foot);
    /* preço da barra acompanha a variação escolhida */
    var pd = pc.querySelector('.js-price-display');
    if (pd) setInterval(function () { var t = pd.textContent.trim(); var sp = bar.querySelector('span'); if (sp.textContent !== t) sp.textContent = t; }, 800);
  }
})();
