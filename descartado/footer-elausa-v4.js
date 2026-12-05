(function () {
  if (window.__cbcFoot4) return; window.__cbcFoot4 = 1;
  var F = document.querySelector('footer.js-footer'); if (!F) return;
  /* versões anteriores ao vivo: recolhe peças nativas e remove */
  var prev = document.querySelector('.cx, .cbc-ft, .cbc-f');
  ['cx-css', 'cbc-foot-css', 'cbc-foot2-css'].forEach(function (id) { var e = document.getElementById(id); if (e) e.remove(); });

  var WM = "data:image/svg+xml," + encodeURIComponent(window.__lariWM || '');
  var css = `
footer.js-footer{position:absolute!important;left:0;width:1px!important;height:1px!important;overflow:hidden!important;opacity:0!important;pointer-events:none!important}
.cp{margin-top:80px;font-family:var(--body-font);-webkit-font-smoothing:antialiased;color:var(--main-foreground)}
.cp *{box-sizing:border-box}
.cp a{color:inherit;text-decoration:none}
.cp svg{display:block;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}
.cp-in{max-width:1240px;margin:0 auto;padding:0 40px}
.cp-h{font-size:11px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:var(--main-foreground);margin:0 0 20px;display:flex;align-items:center;justify-content:space-between;gap:10px}
.cp-h svg{display:none}

/* ---- faixa da newsletter ---- */
.cp-nl{background:var(--newsletter-background);color:var(--newsletter-foreground)}
.cp-nl .cp-in{display:grid;grid-template-columns:auto 1fr;align-items:center;gap:24px 64px;padding-top:40px;padding-bottom:40px}
.cp-nl-ico{width:58px;height:58px;border-radius:50%;background:var(--main-background);color:var(--accent-color);display:flex;align-items:center;justify-content:center;flex:none;box-shadow:0 0 0 1px color-mix(in srgb,var(--label-background) 50%,transparent)}
.cp-nl-ico svg{width:26px;height:26px}
.cp-nl-tx{display:flex;align-items:center;gap:20px}
.cp-nl-t{font-family:var(--heading-font);font-size:26px;font-weight:600;line-height:1.15;margin:0}
.cp-nl-s{font-size:14px;line-height:1.5;opacity:.8;margin:4px 0 0}
.cp-nl form{margin:0!important;max-width:none!important;width:100%!important;padding:0!important;flex:none!important;justify-self:end;max-width:560px!important}
.cp-nl .newsletter-form{display:flex!important;align-items:center;gap:0;margin:0!important;position:relative;background:var(--main-background);border-radius:999px;padding:5px;box-shadow:0 0 0 1px color-mix(in srgb,var(--newsletter-foreground) 14%,transparent);transition:box-shadow .3s}
.cp-nl .newsletter-form:focus-within{box-shadow:0 0 0 2px var(--accent-color)}
.cp-nl .newsletter-form > [class*="col"]{padding:0!important;margin:0!important;max-width:none!important;position:static!important;flex:none}
.cp-nl .newsletter-form > [class*="col"]:first-child{flex:1}
.cp-nl .form-group{margin:0!important}
.cp-nl input[type=email]{width:100%!important;height:48px!important;border:0!important;border-radius:999px!important;background:transparent!important;color:var(--main-foreground)!important;padding:0 20px!important;font:400 15px var(--body-font)!important;box-shadow:none!important;outline:0}
.cp-nl input[type=email]::placeholder{color:var(--main-foreground-opacity-50)}
.cp-nl input[type=submit]{position:relative!important;z-index:3;width:140px!important;height:48px!important;padding:0!important;border:0!important;border-radius:999px!important;background:transparent!important;color:transparent!important;font-size:0!important;cursor:pointer}
.cp-nl .winnie-pooh,.cp-nl [name=winnie-pooh]{position:absolute!important;left:-9999px!important;width:1px!important;height:1px!important}
/* botão que enche de dourado conforme o e-mail fica válido */
.cp-btn{position:absolute;right:5px;top:5px;width:140px;height:48px;border-radius:999px;background:var(--button-background);color:var(--button-foreground);overflow:hidden;display:flex;align-items:center;justify-content:center;gap:8px;font:700 12.5px var(--body-font);letter-spacing:.14em;text-transform:uppercase;pointer-events:none;z-index:2;transition:transform .25s}
.cp-btn i{position:absolute;left:0;bottom:0;width:100%;height:var(--fill,0%);background:var(--label-background);transition:height .8s cubic-bezier(.3,1.1,.4,1)}
.cp-btn i:before{content:"";position:absolute;left:-50%;top:-6px;width:200%;height:12px;border-radius:45%;background:var(--label-background);animation:cpWave 3s linear infinite}
@keyframes cpWave{from{transform:translateX(0) rotate(0)}to{transform:translateX(25%) rotate(360deg)}}
.cp-btn span,.cp-btn svg{position:relative;z-index:1}
.cp-btn svg{width:15px;height:15px;stroke-width:1.8;transition:transform .3s}
.cp-nl.full .cp-btn{color:var(--button-foreground)}
.cp-nl.full .newsletter-form:hover .cp-btn svg{transform:translateX(3px)}
.cp-nl .alert{grid-column:1/-1;margin:0;border:0;border-radius:12px;background:var(--main-background);color:var(--main-foreground);font-size:14px}
.cp-nl.done .newsletter-form{display:none!important}

/* ---- corpo ---- */
.cp-main{background:var(--main-background);border-top:1px solid var(--main-foreground-opacity-10)}
.cp-grid{display:grid;grid-template-columns:1.1fr repeat(var(--cols,3),auto) minmax(300px,1.15fr);gap:56px;padding:56px 0 48px}
.cp-brand img{width:78px;height:78px;object-fit:contain;border-radius:50%;box-shadow:0 0 0 1px color-mix(in srgb,var(--label-background) 50%,transparent)}
.cp-brand-n{font-family:var(--heading-font);font-size:20px;font-weight:700}
.cp-soc{display:flex;gap:8px;margin-top:20px}
.cp-soc a{width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--main-foreground-opacity-05);box-shadow:inset 0 0 0 1px var(--main-foreground-opacity-10);transition:background .3s,color .3s}
.cp-soc a:hover{background:var(--main-foreground);color:var(--main-background)}
.cp-soc svg{width:17px;height:17px}
.cp-c ul{list-style:none;margin:0;padding:0}
.cp-c li{margin:0 0 11px}
.cp-c li a{display:inline-flex;align-items:center;gap:9px;font-size:14px;color:var(--main-foreground-opacity-80);white-space:nowrap;transition:color .25s}
.cp-c li a:hover{color:var(--accent-color)}
.cp-c li a svg{width:17px;height:17px;flex:none;color:var(--accent-color)}
.cp-trk{background:color-mix(in srgb,var(--main-background) 55%,var(--newsletter-background));border-radius:18px;padding:24px 24px 20px;align-self:start}
.cp-trk .cp-h{margin-bottom:6px}
.cp-trk p{font-size:13px;line-height:1.5;color:var(--main-foreground-opacity-60);margin:0 0 14px}
.cp-trk form{display:flex;align-items:center;margin:0;background:var(--main-background);border-radius:999px;padding:4px;box-shadow:0 0 0 1px var(--main-foreground-opacity-10);transition:box-shadow .3s}
.cp-trk form:focus-within{box-shadow:0 0 0 2px var(--accent-color)}
.cp-trk input{flex:1;min-width:0;height:42px;border:0;background:transparent;color:var(--main-foreground);padding:0 16px;font:600 13px var(--body-font);letter-spacing:.08em;text-transform:uppercase;outline:0}
.cp-trk input::placeholder{text-transform:none;letter-spacing:0;font-weight:400;color:var(--main-foreground-opacity-50)}
.cp-trk button{flex:none;height:42px;padding:0 18px;border:0;border-radius:999px;background:var(--button-background);color:var(--button-foreground);font:700 11.5px var(--body-font);letter-spacing:.12em;text-transform:uppercase;cursor:pointer;display:flex;align-items:center;gap:6px;transition:filter .25s}
.cp-trk button:hover{filter:brightness(1.12)}
.cp-trk button svg{width:14px;height:14px;stroke-width:1.8}
.cp-trk.err form{box-shadow:0 0 0 2px var(--danger);animation:cpShake .4s}
@keyframes cpShake{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.cp-trk small{display:block;margin-top:10px;font-size:12px;color:var(--main-foreground-opacity-60)}
.cp-trk small a{color:var(--main-foreground);font-weight:600;text-decoration:underline;text-underline-offset:3px;text-decoration-color:var(--label-background)}

/* ---- confiança: pagamento, envio, segurança ---- */
.cp-trust{display:flex;align-items:flex-start;gap:28px 56px;flex-wrap:wrap;padding:30px 0 34px;border-top:1px solid var(--main-foreground-opacity-10)}
.cp-tg .cp-h{margin-bottom:14px}
.cp-logos{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.cp-logos img{height:28px;width:auto;padding:4px 7px;border-radius:6px;background:#fff;box-shadow:0 0 0 1px var(--main-foreground-opacity-10)}
.cp-safe{display:inline-flex;align-items:center;gap:12px;padding:8px 16px 8px 10px;border-radius:12px;background:#fff;box-shadow:0 0 0 1px var(--main-foreground-opacity-10)}
.cp-safe span:first-child{width:34px;height:34px;border-radius:50%;background:var(--success);color:#fff;display:flex;align-items:center;justify-content:center}
.cp-safe span:first-child svg{width:17px;height:17px;stroke-width:1.8}
.cp-safe b{display:block;font-size:12.5px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--main-foreground)}
.cp-safe small{display:block;font-size:11.5px;color:var(--main-foreground-opacity-60)}

/* ---- faixa legal ---- */
.cp-legal{background:var(--footer-background);color:var(--footer-foreground)}
.cp-legal .cp-in{display:flex;align-items:center;justify-content:space-between;gap:12px 28px;flex-wrap:wrap;padding-top:18px;padding-bottom:18px;font-size:12px}
.cp-lt{display:flex;align-items:center;gap:6px 18px;flex-wrap:wrap;color:var(--footer-foreground-opacity-80)}
.cp .footer-legal{display:flex;align-items:center;gap:6px 18px;flex-wrap:wrap;margin:0;padding:0;background:none;color:inherit;font-size:inherit}
.cp .footer-legal *{color:inherit!important;margin:0!important}
.cp .footer-legal svg,.cp .footer-legal svg path{fill:currentColor!important;stroke:none!important}
.cp-cnpj b{font-weight:700;color:var(--footer-foreground)}
#lari-wm.vf-by{display:inline-flex;align-items:center;gap:10px;opacity:.75;transition:opacity .3s;font:600 10px/1 var(--body-font);letter-spacing:.22em;text-transform:uppercase;color:var(--footer-foreground)!important}
#lari-wm.vf-by:hover{opacity:1}
#lari-wm .lw{display:block;width:50px;height:42px;background:currentColor;-webkit-mask:url("${WM}") center/contain no-repeat;mask:url("${WM}") center/contain no-repeat;transition:transform .4s}
#lari-wm:hover .lw{transform:translateY(-2px) rotate(-3deg)}

.cp-btn i{opacity:0;transition:height .8s cubic-bezier(.3,1.1,.4,1),opacity .3s}
.cp-nl.hasv .cp-btn i{opacity:1}
@media (min-width:1101px){.cp-grid{grid-template-columns:auto repeat(var(--cols,3),auto) minmax(340px,1fr);gap:52px}}
.cp-trk button{padding:0 16px}
@media (max-width:1100px){
  .cp-grid{grid-template-columns:repeat(3,1fr);gap:40px}
  .cp-brand,.cp-trk{grid-column:1/-1}
  .cp-trk{max-width:520px}
}
@media (max-width:900px){
  .cp-nl .cp-in{grid-template-columns:1fr}
  .cp-nl form{justify-self:stretch;max-width:none!important}
}
@media (max-width:767px){
  .cp{margin-top:50px}
  .cp-in{padding:0 20px}
  .cp-nl .cp-in{padding-top:32px;padding-bottom:32px;text-align:center}
  .cp-nl-tx{flex-direction:column;gap:12px}
  .cp-nl-t{font-size:22px}
  .cp-nl input[type=email]{font-size:16px!important;padding:0 14px!important}
  .cp-nl input[type=submit],.cp-btn{width:112px!important}
  .cp-grid{display:block;padding:30px 0 10px}
  .cp-brand{display:flex;flex-direction:column;align-items:center;margin-bottom:24px}
  .cp-soc{justify-content:center}
  .cp-c{border-top:1px solid var(--main-foreground-opacity-10)}
  .cp-c .cp-h{margin:0;padding:18px 0;cursor:pointer}
  .cp-c .cp-h svg{display:block;width:13px;height:13px;transition:transform .3s}
  .cp-c.open .cp-h svg{transform:rotate(45deg)}
  .cp-acc{display:grid;grid-template-rows:0fr;transition:grid-template-rows .35s cubic-bezier(.2,.7,.2,1)}
  .cp-c.open .cp-acc{grid-template-rows:1fr}
  .cp-acc > ul{overflow:hidden}
  .cp-c.open .cp-acc > ul{padding-bottom:14px}
  .cp-c li a{white-space:normal}
  .cp-trk{margin:20px 0 10px}
  .cp-trk input{font-size:16px}
  .cp-trust{flex-direction:column;align-items:center;text-align:center;gap:22px}
  .cp-tg .cp-h{justify-content:center}
  .cp-logos{justify-content:center}
  .cp-legal .cp-in{flex-direction:column;text-align:center;padding-bottom:calc(86px + env(safe-area-inset-bottom))}
  .cp-lt,.cp .footer-legal{justify-content:center}
}
`;
  var st = document.createElement('style'); st.id = 'cp-css'; st.textContent = css; document.head.appendChild(st);

  var I = {
    wa: '<svg viewBox="0 0 24 24"><path d="M4.5 19.5 5.6 16A7.8 7.8 0 1 1 8.4 18.6z"/><path d="M9.3 8.6c.2-.4.5-.4.7-.4h.5c.2 0 .4.1.5.4l.6 1.4c.1.2 0 .4-.1.6l-.5.6c.6 1.1 1.4 1.9 2.5 2.5l.6-.5c.2-.1.4-.2.6-.1l1.4.6c.3.1.4.3.4.5v.5c0 .2 0 .5-.4.7-.5.3-1.2.5-1.9.3a8 8 0 0 1-5.1-5.1c-.2-.7 0-1.4.3-1.9Z"/></svg>',
    tel: '<svg viewBox="0 0 24 24"><path d="M6.6 3.8h2.6l1.4 3.8-1.9 1.3a10.6 10.6 0 0 0 6.4 6.4l1.3-1.9 3.8 1.4v2.6a1.8 1.8 0 0 1-1.9 1.8A15.6 15.6 0 0 1 4.8 5.7a1.8 1.8 0 0 1 1.8-1.9Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m4.5 7 7.5 6 7.5-6"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.4"/></svg>',
    ig: '<svg viewBox="0 0 24 24"><rect x="3.8" y="3.8" width="16.4" height="16.4" rx="5"/><circle cx="12" cy="12" r="3.8"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/></svg>',
    fb: '<svg viewBox="0 0 24 24"><path d="M14.5 8.5h2V5.2h-2.4c-2.4 0-3.6 1.6-3.6 3.8v2H8.4v3.2h2.1v6.6h3.3v-6.6h2.3l.4-3.2h-2.7V9.4c0-.6.3-.9.7-.9Z"/></svg>',
    tt: '<svg viewBox="0 0 24 24"><path d="M14 4v10.6a3.3 3.3 0 1 1-3.3-3.3"/><path d="M14 4c.4 2.4 2 4 4.5 4.2"/></svg>',
    yt: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="4"/><path d="m10.5 9.6 4 2.4-4 2.4z"/></svg>',
    pt: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M11 9.5c0 3-1.5 7-2 9M10.6 10.8c.8-2 3.8-1.8 3.8.5 0 2-1.4 3.2-2.6 2.6"/></svg>',
    link: '<svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
    env: '<svg viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="m3.8 7 8.2 6.2L20.2 7"/><path d="M18.5 2.5v4M16.5 4.5h4" stroke-width="1.2"/></svg>',
    lock: '<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><path d="M12 14.5v2.5"/></svg>',
    arrow: '<svg viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4"/></svg>',
    check: '<svg viewBox="0 0 16 16"><path d="m3.5 8.5 3 3 6-7"/></svg>',
    plus: '<svg viewBox="0 0 14 14"><path d="M7 2v10M2 7h10"/></svg>'
  };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmtPhone(d) { d = d.replace(/\D/g, ''); if (d.indexOf('55') === 0 && d.length > 11) d = d.slice(2); if (d.length === 11) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7); if (d.length === 10) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 6) + '-' + d.slice(6); return d; }
  function fmtCnpj(d) { d = d.replace(/\D/g, ''); return d.length === 14 ? d.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5') : d; }
  function item(a) {
    var h = a.href || '', t = a.textContent.replace(/\s+/g, ' ').trim(), ico = '', label = t, attrs = '';
    if (/wa\.me|whatsapp/.test(h)) { ico = I.wa; if (/^\+?\d[\d\s()-]{7,}$/.test(t)) label = fmtPhone(t); attrs = ' target="_blank" rel="noopener"'; }
    else if (/^tel:/.test(h)) { ico = I.tel; label = fmtPhone(t) || t; }
    else if (/^mailto:/.test(h)) { ico = I.mail; label = t.toLowerCase(); }
    else if (/maps\.|goo\.gl\/maps|maps\.app/.test(h)) { ico = I.pin; attrs = ' target="_blank" rel="noopener"'; }
    return '<li><a href="' + esc(h) + '"' + attrs + '>' + ico + '<span>' + esc(label) + '</span></a></li>';
  }
  var root = prev || F;

  /* ---------- tudo vem do painel ---------- */
  var cols = [].map.call(F.querySelectorAll('.js-accordion-private-container'), function (c) {
    var tt = c.querySelector('.font-big, h4, .h5');
    return { title: tt ? tt.textContent.trim() : '', links: c.querySelectorAll('.js-accordion-private-content a') };
  }).filter(function (c) { return c.links.length; });
  var social = [].filter.call(F.querySelectorAll('a.social-icon, .social-icon a, a[class*="social"]'), function (a) { return a.href; });
  var nlBox = F.querySelector('.js-newsletter');
  var nlForm = document.querySelector('.js-newsletter form') || (prev && prev.querySelector('form:not([novalidate])'));
  var nlT = nlBox && nlBox.querySelector('.h1-md, .h2, h2, h3'), nlS = nlBox && nlBox.querySelector('.font-small, p');
  var legal = document.querySelector('.js-footer-legal');
  var slot = document.querySelector('.js-nubesdk-slot');
  /* selos de pagamento e envio: entram sozinhos quando os meios forem ativados no painel */
  function logos(kind) {
    var sel = kind === 'pay' ? '[class*="payment"] img, img[class*="payment"], [data-store*="payment"] img' : '[class*="shipping"] img, img[class*="shipping"], [data-store*="shipping"] img';
    return [].slice.call(root.querySelectorAll(sel)).concat([].slice.call(F.querySelectorAll(sel))).filter(function (v, i, a) { return a.indexOf(v) === i; });
  }
  var payImgs = logos('pay'), shipImgs = logos('ship');
  var logoImg = document.querySelector('.cbc-brand img') || document.querySelector('.logo-img');
  var logoSrc = logoImg ? (logoImg.currentSrc || logoImg.src) : '';
  var storeName = (window.LS && LS.store && LS.store.name) || (logoImg && logoImg.alt) || '';
  var cnpj = '', cnpjNode = null;
  if (legal) { var wk = document.createTreeWalker(legal, NodeFilter.SHOW_TEXT), n; while ((n = wk.nextNode())) { var m = n.nodeValue.match(/\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}/); if (m) { cnpj = fmtCnpj(m[0]); cnpjNode = n.parentElement; break; } } }

  /* ---------- monta ---------- */
  var socHTML = social.length ? '<div class="cp-soc">' + social.map(function (a) {
    var h = a.href, ico = /instagram/.test(h) ? I.ig : /facebook/.test(h) ? I.fb : /tiktok/.test(h) ? I.tt : /youtube/.test(h) ? I.yt : /pinterest/.test(h) ? I.pt : /wa\.me|whatsapp/.test(h) ? I.wa : I.link;
    return '<a href="' + esc(h) + '" target="_blank" rel="noopener" aria-label="' + esc(a.getAttribute('aria-label') || a.hostname.replace('www.', '').split('.')[0]) + '">' + ico + '</a>';
  }).join('') + '</div>' : '';
  var R = document.createElement('div'); R.className = 'cp';
  R.innerHTML =
    (nlForm ? '<section class="cp-nl"><div class="cp-in"><div class="cp-nl-tx"><span class="cp-nl-ico">' + I.env + '</span><div><p class="cp-nl-t">' + esc(nlT ? nlT.textContent.trim() : '') + '</p>' + (nlS ? '<p class="cp-nl-s">' + esc(nlS.textContent.trim()) + '</p>' : '') + '</div></div><div class="cp-nl-f"></div></div></section>' : '') +
    '<section class="cp-main"><div class="cp-in">' +
      '<div class="cp-grid">' +
        '<div class="cp-brand"><a href="/" aria-label="' + esc(storeName) + '">' + (logoSrc ? '<img src="' + esc(logoSrc) + '" alt="' + esc(storeName) + '">' : '<span class="cp-brand-n">' + esc(storeName) + '</span>') + '</a>' + socHTML + '</div>' +
        cols.map(function (c) { return '<div class="cp-c"><p class="cp-h">' + esc(c.title) + I.plus + '</p><div class="cp-acc"><ul>' + [].map.call(c.links, item).join('') + '</ul></div></div>'; }).join('') +
        '<div class="cp-trk"><p class="cp-h">Rastreie seu pedido</p><p>Digite o código de rastreio enviado para o seu e-mail.</p>' +
          '<form novalidate><input type="text" autocomplete="off" spellcheck="false" placeholder="Código de rastreio" aria-label="Código de rastreio"><button type="submit">Rastrear' + I.arrow + '</button></form>' +
          '<small>Já tem cadastro? <a href="/account/orders/">Veja seus pedidos</a></small></div>' +
      '</div>' +
      '<div class="cp-trust"></div>' +
    '</div></section>' +
    '<section class="cp-legal"><div class="cp-in"><div class="cp-lt"></div><a id="lari-wm" class="vf-by" href="https://wa.me/message/IGGSZJCTRU67K1" target="_blank" rel="noopener" aria-label="Criado por Sites com a Lari - falar no WhatsApp"><span>Criado por</span><span class="lw"></span></a></div></section>';
  R.querySelector('.cp-grid').style.setProperty('--cols', cols.length || 1);

  if (nlForm) {
    R.querySelector('.cp-nl-f').appendChild(nlForm);
    var nf = nlForm.querySelector('.newsletter-form') || nlForm;
    nf.insertAdjacentHTML('beforeend', '<span class="cp-btn" aria-hidden="true"><i></i><span>Assinar</span>' + I.arrow + '</span>');
  }
  var trust = R.querySelector('.cp-trust');
  function group(label, imgs) { if (!imgs.length) return; var g = document.createElement('div'); g.className = 'cp-tg'; g.innerHTML = '<p class="cp-h">' + label + '</p><div class="cp-logos"></div>'; imgs.forEach(function (im) { g.lastChild.appendChild(im); }); trust.appendChild(g); }
  group('Formas de pagamento', payImgs); group('Formas de envio', shipImgs);
  trust.insertAdjacentHTML('beforeend', '<div class="cp-tg"><p class="cp-h">Compra segura</p><div class="cp-safe"><span>' + I.lock + '</span><span><b>Site protegido</b><small>Certificado SSL</small></span></div></div>');
  var lt = R.querySelector('.cp-lt');
  if (legal) lt.appendChild(legal);
  if (cnpj) { if (cnpjNode && cnpjNode !== legal) cnpjNode.style.display = 'none'; lt.insertAdjacentHTML('beforeend', '<span class="cp-cnpj">CNPJ <b>' + cnpj + '</b></span>'); }
  F.parentNode.insertBefore(R, F);
  if (slot) R.appendChild(slot);
  if (prev) prev.remove();

  /* acordeão no celular */
  [].forEach.call(R.querySelectorAll('.cp-c .cp-h'), function (h) { h.addEventListener('click', function () { if (matchMedia('(max-width:767px)').matches) h.parentNode.classList.toggle('open'); }); });

  /* rastreio: abre direto o resultado no Rastreaê (Nuvem Envio) */
  var trk = R.querySelector('.cp-trk'), tf = trk.querySelector('form'), ti = tf.querySelector('input');
  tf.addEventListener('submit', function (e) {
    e.preventDefault();
    var code = ti.value.replace(/\s+/g, '').toUpperCase();
    if (code.length < 6) { trk.classList.remove('err'); void trk.offsetWidth; trk.classList.add('err'); ti.focus(); return; }
    trk.classList.remove('err');
    window.open('https://rastreae.com.br/resultado/' + encodeURIComponent(code), '_blank', 'noopener');
  });

  /* newsletter: o botão enche de dourado conforme o e-mail fica válido */
  if (nlForm) {
    var NL = R.querySelector('.cp-nl'), em = nlForm.querySelector('input[type=email]'), btn = NL.querySelector('.cp-btn');
    if (em) {
      if (!em.placeholder || /cadastre/i.test(em.placeholder)) em.placeholder = 'Seu melhor e-mail';
      var upd = function () { var v = em.value.trim(), p = 0; if (v) p = 15; if (/@/.test(v)) p = 50; if (/@[^@\s]+\.[^@\s]{2,}$/.test(v)) p = 115; btn.style.setProperty('--fill', p + '%'); NL.classList.toggle('full', p >= 100); NL.classList.toggle('hasv', !!v); };
      em.addEventListener('input', upd); upd();
    }
    var done = function () { var ok = NL.querySelector('.alert-success') || (nlBox && nlBox.querySelector('.alert-success')); if (ok) { NL.classList.add('done'); if (!NL.contains(ok)) NL.querySelector('.cp-in').appendChild(ok); } };
    done(); new MutationObserver(done).observe(NL, { childList: true, subtree: true });
    nlForm.addEventListener('submit', function () { if (em && em.checkValidity()) { var s = btn.querySelector('svg'); if (s) s.outerHTML = I.check; } });
  }
})();
