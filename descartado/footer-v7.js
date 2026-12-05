(function () {
  if (window.__cbcFoot7) return; window.__cbcFoot7 = 1;
  var F = document.querySelector('footer.js-footer'); if (!F) return;
  var prev = document.querySelector('.cf, .cr, .cp, .cx, .cbc-ft, .cbc-f');
  ['cf-css', 'cr-css', 'cp-css', 'cx-css', 'cbc-foot-css', 'cbc-foot2-css'].forEach(function (id) { var e = document.getElementById(id); if (e) e.remove(); });

  var WM = "data:image/svg+xml," + encodeURIComponent(window.__lariWM || '');
  /* largura idêntica ao cabeçalho (1280 / 40px) para tudo alinhar na mesma grade */
  var css = `
footer.js-footer{position:absolute!important;left:0;width:1px!important;height:1px!important;overflow:hidden!important;opacity:0!important;pointer-events:none!important}
.cf{--fg:var(--footer-foreground);--bg:var(--footer-background);--gold:var(--label-background);margin-top:96px;font-family:var(--body-font);-webkit-font-smoothing:antialiased;color:var(--main-foreground)}
.cf *{box-sizing:border-box}
.cf a{color:inherit;text-decoration:none}
.cf svg{display:block;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.cf-in{max-width:1280px;margin:0 auto;padding:0 40px}

/* 1. cartão flutuante: newsletter + rastreio (profundidade sobre o marrom) */
.cf-top{position:relative;z-index:2;margin-bottom:-88px}
.cf-card{display:grid;grid-template-columns:1fr 1fr;background:var(--main-background);border:1px solid color-mix(in srgb,var(--main-foreground) 10%,transparent);border-radius:20px;box-shadow:0 40px 80px -40px color-mix(in srgb,var(--bg) 70%,transparent),0 2px 6px color-mix(in srgb,var(--bg) 8%,transparent);overflow:hidden}
.cf-card > *{padding:38px 44px 40px;min-width:0}
.cf-card > * + *{border-left:1px solid color-mix(in srgb,var(--main-foreground) 10%,transparent)}
.cf-k{display:flex;align-items:center;gap:10px;margin:0 0 14px;font:700 11px/1 var(--body-font);letter-spacing:.18em;text-transform:uppercase;color:var(--accent-color)}
.cf-k i{width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--gold) 22%,transparent);color:var(--main-foreground)}
.cf-k svg{width:16px;height:16px}
.cf-t{font-family:var(--heading-font);font-size:26px;font-weight:500;line-height:1.2;letter-spacing:-.01em;margin:0;color:var(--main-foreground)}
.cf-s{font-size:14px;line-height:1.55;margin:8px 0 22px;color:color-mix(in srgb,var(--main-foreground) 65%,transparent)}
.cf-pill,.cf-nl .newsletter-form{display:flex!important;align-items:center;gap:6px;margin:0!important;padding:5px!important;border:1px solid color-mix(in srgb,var(--main-foreground) 16%,transparent);border-radius:999px;background:color-mix(in srgb,var(--main-background) 40%,#fff);transition:border-color .2s,box-shadow .2s}
.cf-pill:focus-within,.cf-nl .newsletter-form:focus-within{border-color:var(--main-foreground);box-shadow:0 0 0 4px color-mix(in srgb,var(--gold) 20%,transparent)}
.cf-nl form{margin:0!important;padding:0!important;width:100%!important;max-width:none!important}
.cf-nl .newsletter-form > [class*="col"]{padding:0!important;margin:0!important;max-width:none!important;position:static!important;flex:none}
.cf-nl .newsletter-form > [class*="col"]:first-child{flex:1;min-width:0}
.cf-nl .form-group{margin:0!important}
.cf-pill input,.cf-nl input[type=email]{flex:1;min-width:0;width:100%!important;height:44px!important;border:0!important;border-radius:999px!important;background:transparent!important;color:var(--main-foreground)!important;padding:0 18px!important;font:400 14px var(--body-font)!important;box-shadow:none!important;outline:0}
.cf-pill input{font-weight:600!important;letter-spacing:.06em;text-transform:uppercase}
.cf-pill input::placeholder,.cf-nl input[type=email]::placeholder{color:color-mix(in srgb,var(--main-foreground) 45%,transparent);text-transform:none;letter-spacing:0;font-weight:400}
.cf-pill button,.cf-nl input[type=submit]{flex:none;height:44px!important;padding:0 26px!important;border:0!important;border-radius:999px!important;background:var(--button-background)!important;color:var(--button-foreground)!important;font:700 12px var(--body-font)!important;letter-spacing:.12em;text-transform:uppercase;text-decoration:none!important;cursor:pointer;transition:filter .2s,transform .2s}
.cf-pill button:hover,.cf-nl input[type=submit]:hover{filter:brightness(1.15)}
.cf-nl .winnie-pooh,.cf-nl [name=winnie-pooh]{position:absolute!important;left:-9999px!important;width:1px!important;height:1px!important}
.cf-nl .alert{margin:0;border:0;border-radius:12px;background:color-mix(in srgb,var(--gold) 18%,transparent);color:var(--main-foreground);font-size:14px;padding:14px 18px}
.cf-nl.done .newsletter-form{display:none!important}
.cf-trk.err .cf-pill{border-color:var(--danger)}
.cf-trk small{display:block;margin-top:12px;font-size:12.5px;color:color-mix(in srgb,var(--main-foreground) 60%,transparent)}
.cf-trk small a{color:var(--main-foreground);font-weight:600;text-decoration:underline;text-underline-offset:3px}

/* 2. corpo marrom (cores do rodapé no painel) */
.cf-main{background:var(--bg);color:var(--fg);padding-top:88px}
.cf-grid{display:grid;grid-template-columns:minmax(240px,1.35fr) repeat(var(--cols,3),minmax(0,1fr));gap:48px;padding:72px 0 56px}
.cf-h{font-family:var(--heading-font);font-size:18px;font-weight:500;letter-spacing:0;color:var(--fg);margin:0 0 20px;display:flex;align-items:center;justify-content:space-between}
.cf-h svg{display:none}
.cf-c ul{list-style:none;margin:0;padding:0}
.cf-c li{margin:0}
.cf-c li a{display:inline-flex;align-items:center;gap:12px;padding:6px 0;font-size:14px;line-height:1.5;color:color-mix(in srgb,var(--fg) 70%,transparent);transition:color .2s,transform .2s}
.cf-c:not(.cf-brand) li a:hover{color:var(--fg);transform:translateX(3px)}
.cf-brand li a:hover{color:var(--fg)}
.cf-c li a svg{width:17px;height:17px;flex:none;color:var(--gold)}
.cf-brand > a{display:inline-block;margin-bottom:26px}
.cf-brand img{width:88px;height:88px;object-fit:contain;border-radius:50%;background:var(--main-background);display:block;box-shadow:0 0 0 6px color-mix(in srgb,var(--fg) 8%,transparent)}
.cf-brand b{display:block;font-family:var(--heading-font);font-size:22px;color:var(--fg)}
.cf-brand .cf-h{font-family:var(--body-font);font-size:11px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--gold);margin-bottom:12px}

/* 3. confiança */
.cf-trust{display:flex;align-items:flex-start;gap:28px 56px;flex-wrap:wrap;padding:32px 0 40px;border-top:1px solid color-mix(in srgb,var(--gold) 35%,transparent)}
.cf-tg{display:flex;flex-direction:column;gap:14px}
.cf-tg .cf-h{margin:0;font-family:var(--body-font);font-size:11px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:color-mix(in srgb,var(--fg) 60%,transparent)}
.cf-tg.cf-social{margin-left:auto}
.cf-logos{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.cf-logos img{height:30px;width:auto;border-radius:6px;background:#fff;padding:4px 7px}
.cf-seal-row{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.cf-seal-row .footer-logo{margin:0!important;padding:0!important;display:block}
.cf-seal-row img{display:block;height:auto;max-height:56px;width:auto;max-width:170px;object-fit:contain}
.cf-soc{display:flex;gap:10px}
.cf-soc a{width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:1px solid color-mix(in srgb,var(--fg) 25%,transparent);transition:background .2s,color .2s,border-color .2s}
.cf-soc a:hover{background:var(--gold);border-color:var(--gold);color:var(--bg)}
.cf-soc svg{width:18px;height:18px}

/* 4. legal */
.cf-legal{background:color-mix(in srgb,var(--bg) 80%,#000);color:var(--fg)}
.cf-legal .cf-in{display:flex;align-items:center;justify-content:space-between;gap:10px 24px;flex-wrap:wrap;padding-top:18px;padding-bottom:18px;font-size:12px}
.cf-lt{display:flex;align-items:center;gap:6px 18px;flex-wrap:wrap;color:color-mix(in srgb,var(--fg) 65%,transparent)}
.cf .footer-legal{display:flex;align-items:center;gap:6px 18px;flex-wrap:wrap;margin:0;padding:0;background:none;color:inherit;font-size:inherit}
.cf .footer-legal *{color:inherit!important;margin:0!important}
.cf .footer-legal svg,.cf .footer-legal svg path{fill:currentColor!important;stroke:none!important}
.cf-cnpj b{font-weight:600;color:var(--fg)}
#lari-wm.vf-by{display:inline-flex;align-items:center;gap:9px;opacity:.7;transition:opacity .2s;font:600 9.5px/1 var(--body-font);letter-spacing:.2em;text-transform:uppercase;color:var(--fg)!important}
#lari-wm.vf-by:hover{opacity:1}
#lari-wm .lw{display:block;width:44px;height:36px;background:currentColor;-webkit-mask:url("${WM}") center/contain no-repeat;mask:url("${WM}") center/contain no-repeat}

@media (min-width:1101px){.cf-c li a{white-space:nowrap}}
@media (max-width:1100px){
  .cf-card > *{padding:32px 30px 34px}
  .cf-grid{grid-template-columns:repeat(3,1fr)}
  .cf-brand{grid-column:1/-1;display:flex;align-items:center;gap:32px}
  .cf-brand > a{margin:0}
  .cf-tg.cf-social{margin-left:0}
}
@media (max-width:767px){
  .cf{margin-top:56px}
  .cf-in{padding:0 16px}
  .cf-top{margin-bottom:-64px}
  .cf-card{grid-template-columns:1fr;border-radius:18px}
  .cf-card > *{padding:26px 22px 28px}
  .cf-card > * + *{border-left:0;border-top:1px solid color-mix(in srgb,var(--main-foreground) 10%,transparent)}
  .cf-t{font-size:22px}
  .cf-s{margin-bottom:18px}
  .cf-pill input,.cf-nl input[type=email]{font-size:16px!important;padding:0 14px!important}
  .cf-pill button,.cf-nl input[type=submit]{padding:0 20px!important}
  .cf-main{padding-top:64px}
  .cf-main .cf-in{padding:0 20px}
  .cf-grid{display:block;padding:36px 0 8px}
  .cf-brand{display:block;margin-bottom:26px}
  .cf-brand > a{margin-bottom:22px}
  .cf-brand img{width:76px;height:76px}
  .cf-c.acc{border-top:1px solid color-mix(in srgb,var(--fg) 14%,transparent)}
  .cf-c.acc .cf-h{margin:0;padding:18px 0;cursor:pointer;font-size:17px}
  .cf-c.acc .cf-h svg{display:block;width:13px;height:13px;color:var(--gold);transition:transform .25s}
  .cf-c.acc.open .cf-h svg{transform:rotate(45deg)}
  .cf-acc{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s ease}
  .cf-c.acc.open .cf-acc{grid-template-rows:1fr}
  .cf-acc > ul{overflow:hidden}
  .cf-c.acc.open .cf-acc > ul{padding-bottom:14px}
  .cf-trust{flex-direction:column;gap:24px;padding-top:28px}
  .cf-legal .cf-in{flex-direction:column;align-items:flex-start;padding:20px 20px calc(84px + env(safe-area-inset-bottom))}
}

.cf-card{background:color-mix(in srgb,var(--main-background) 55%,#fff)}
.cf-pill,.cf-nl .newsletter-form{background:var(--main-background)}
.cf-seal-row .footer-logo{background:#fff;border-radius:8px;padding:6px 10px!important}
.cf-seal-row img{max-height:40px}
.cf .footer-legal,.cf .footer-legal *{padding-left:0!important;padding-right:0!important}
.cf .footer-legal{width:auto!important;max-width:none!important}

.cf-nl .newsletter-form{flex-wrap:nowrap!important}
.cf-nl .newsletter-form > [class*="col"]{width:auto!important;flex:0 0 auto!important;margin-bottom:0!important}
.cf-nl .newsletter-form > [class*="col"]:first-child{flex:1 1 auto!important;min-width:0!important}

.cf-logos img{height:40px!important;width:auto!important;padding:7px 12px!important;border-radius:8px!important;background:#fff;object-fit:contain}
.cf-seal-row .footer-logo{height:40px;display:flex!important;align-items:center;padding:0 12px!important;border-radius:8px;background:#fff}
.cf-seal-row img{height:26px!important;max-height:none!important;width:auto!important;max-width:none!important}
`;
  var st = document.createElement('style'); st.id = 'cf-css'; st.textContent = css; document.head.appendChild(st);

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
    truck: '<svg viewBox="0 0 24 24"><path d="M3 6.5h11v9H3zM14 9.5h3.6l3 3.2v2.8H14"/><circle cx="7" cy="17" r="1.8"/><circle cx="17" cy="17" r="1.8"/></svg>',
    shield: '<svg viewBox="0 0 24 24"><path d="M12 3.2 19 6v5.6c0 4.4-3 7.8-7 9.2-4-1.4-7-4.8-7-9.2V6z"/><path d="m9 12 2.2 2.2L15.4 10"/></svg>',
    plus: '<svg viewBox="0 0 14 14"><path d="M7 2v10M2 7h10"/></svg>'
  };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmtPhone(d) { d = d.replace(/\D/g, ''); if (d.indexOf('55') === 0 && d.length > 11) d = d.slice(2); if (d.length === 11) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7); if (d.length === 10) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 6) + '-' + d.slice(6); return d; }
  function fmtCnpj(d) { d = d.replace(/\D/g, ''); return d.length === 14 ? d.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5') : d; }
  function isContact(a) { return /wa\.me|whatsapp|^tel:|^mailto:|maps\.|goo\.gl\/maps|maps\.app/.test(a.href || ''); }
  function item(a) {
    var h = a.href || '', t = a.textContent.replace(/\s+/g, ' ').trim(), ico = '', label = t, attrs = '';
    if (/wa\.me|whatsapp/.test(h)) { ico = I.wa; if (/^\+?\d[\d\s()-]{7,}$/.test(t)) label = fmtPhone(t); attrs = ' target="_blank" rel="noopener"'; }
    else if (/^tel:/.test(h)) { ico = I.tel; label = fmtPhone(t) || t; }
    else if (/^mailto:/.test(h)) { ico = I.mail; label = t.toLowerCase(); }
    else if (/maps\.|goo\.gl\/maps|maps\.app/.test(h)) { ico = I.pin; attrs = ' target="_blank" rel="noopener"'; }
    return '<li><a href="' + esc(h) + '"' + attrs + '>' + ico + '<span>' + esc(label) + '</span></a></li>';
  }
  var root = prev || F;

  /* ---------- painel ---------- */
  var all = [].map.call(F.querySelectorAll('.js-accordion-private-container'), function (c) {
    var tt = c.querySelector('.font-big, h4, .h5'), ls = [].slice.call(c.querySelectorAll('.js-accordion-private-content a'));
    return { title: tt ? tt.textContent.trim() : '', links: ls, contact: ls.length && ls.every(isContact) };
  }).filter(function (c) { return c.links.length; });
  var contactCol = all.filter(function (c) { return c.contact; })[0];
  var menuCols = all.filter(function (c) { return !c.contact; });
  var social = [].filter.call(F.querySelectorAll('a.social-icon, .social-icon a, a[class*="social"]'), function (a) { return a.href; });
  var nlBox = F.querySelector('.js-newsletter');
  var nlForm = document.querySelector('.js-newsletter form') || (prev && prev.querySelector('form:not([novalidate])'));
  var nlT = nlBox && nlBox.querySelector('.h1-md, .h2, h2, h3'), nlS = nlBox && nlBox.querySelector('.font-small, p');
  var legal = document.querySelector('.js-footer-legal');
  var slot = document.querySelector('.js-nubesdk-slot');
  function logos(kind) {
    var sel = kind === 'pay' ? '[class*="payment"] img, img[class*="payment"], [data-store*="payment"] img' : '[class*="shipping"] img, img[class*="shipping"], [data-store*="shipping"] img';
    return [].slice.call(root.querySelectorAll(sel)).concat([].slice.call(F.querySelectorAll(sel))).filter(function (v, i, a) { return a.indexOf(v) === i; });
  }
  var payImgs = logos('pay'), shipImgs = logos('ship');
  var logoImg = document.querySelector('.cbc-brand img') || document.querySelector('.logo-img');
  var logoSrc = logoImg ? (logoImg.currentSrc || logoImg.src) : '';
  var storeName = (window.LS && LS.store && LS.store.name) || (logoImg && logoImg.alt) || '';
  var accLink = document.querySelector('.cbc-acc, .js-head-main a[href*="/account"]');
  var logged = accLink && !/login/.test(accLink.getAttribute('href') || '');
  var cnpj = '', cnpjNode = null;
  if (legal) { var wk = document.createTreeWalker(legal, NodeFilter.SHOW_TEXT), n; while ((n = wk.nextNode())) { var m = n.nodeValue.match(/\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}/); if (m) { cnpj = fmtCnpj(m[0]); cnpjNode = n.parentElement; break; } } }

  /* ---------- monta ---------- */
  function col(title, html) { return '<div class="cf-c acc"><p class="cf-h">' + esc(title) + I.plus + '</p><div class="cf-acc"><ul>' + html + '</ul></div></div>'; }
  var account = '<li><a href="' + (logged ? '/account/' : '/account/login/') + '"><span>' + (logged ? 'Minha conta' : 'Entrar ou cadastrar') + '</span></a></li>' +
    '<li><a href="/account/orders/"><span>Meus pedidos</span></a></li>';
  var R = document.createElement('div'); R.className = 'cf';
  R.innerHTML =
    '<div class="cf-top"><div class="cf-in"><div class="cf-card">' +
    (nlForm ? '<section class="cf-nl"><p class="cf-k"><i>' + I.mail + '</i>Novidades</p><p class="cf-t">' + esc(nlT ? nlT.textContent.trim() : '') + '</p>' + (nlS ? '<p class="cf-s">' + esc(nlS.textContent.trim()) + '</p>' : '') + '<div class="cf-nl-f"></div></section>' : '') +
    '<section class="cf-trk"><p class="cf-k"><i>' + I.truck + '</i>Entrega</p><p class="cf-t">Acompanhe seu pedido</p><p class="cf-s">Digite o código de rastreio enviado para o seu e-mail.</p>' +
      '<form class="cf-pill" novalidate><input type="text" autocomplete="off" spellcheck="false" placeholder="Código de rastreio" aria-label="Código de rastreio"><button type="submit">Rastrear</button></form>' +
      '<small>Tem cadastro? <a href="/account/orders/">Veja seus pedidos</a></small></section>' +
    '</div></div></div>' +
    '<section class="cf-main"><div class="cf-in">' +
      '<div class="cf-grid">' +
        '<div class="cf-c cf-brand"><a href="/" aria-label="' + esc(storeName) + '">' + (logoSrc ? '<img src="' + esc(logoSrc) + '" alt="' + esc(storeName) + '">' : '<b>' + esc(storeName) + '</b>') + '</a>' +
          (contactCol ? '<div><p class="cf-h">' + esc(contactCol.title) + '</p><ul>' + contactCol.links.map(item).join('') + '</ul></div>' : '') +
        '</div>' +
        menuCols.map(function (c) { return col(c.title, c.links.map(item).join('')); }).join('') +
        col('Minha conta', account) +
      '</div>' +
      '<div class="cf-trust"></div>' +
    '</div></section>' +
    '<section class="cf-legal"><div class="cf-in"><div class="cf-lt"></div><a id="lari-wm" class="vf-by" href="https://wa.me/message/IGGSZJCTRU67K1" target="_blank" rel="noopener" aria-label="Criado por Sites com a Lari - falar no WhatsApp"><span>Criado por</span><span class="lw"></span></a></div></section>';
  R.querySelector('.cf-grid').style.setProperty('--cols', menuCols.length + 1);

  if (nlForm) {
    [].forEach.call(nlForm.querySelectorAll('.cp-btn, .cx-flask, .cr-send'), function (e) { e.remove(); });
    var sub = nlForm.querySelector('input[type=submit]'); if (sub && /enviar/i.test(sub.value)) sub.value = 'Assinar';
    R.querySelector('.cf-nl-f').appendChild(nlForm);
    var em0 = nlForm.querySelector('input[type=email]'); if (em0 && (!em0.placeholder || /cadastre/i.test(em0.placeholder))) em0.placeholder = 'Digite seu e-mail';
  }
  var trust = R.querySelector('.cf-trust');
  function group(label, imgs) { if (!imgs.length) return; var g = document.createElement('div'); g.className = 'cf-tg'; g.innerHTML = '<p class="cf-h">' + label + '</p><div class="cf-logos"></div>'; imgs.forEach(function (im) { g.lastChild.appendChild(im); }); trust.appendChild(g); }
  /* blocos nativos de pagamento/envio (aparecem quando os meios estão ativos no painel) */
  var pblocks = [].slice.call(F.querySelectorAll('.footer-payments-shipping-logos'));
  if (pblocks.length) {
    pblocks.forEach(function (b) {
      var lab = b.querySelector('span'), ims = [].slice.call(b.querySelectorAll('img'));
      ims.forEach(function (im) { var ds = im.getAttribute('data-src'); if (ds) im.src = ds; im.classList.remove('lazyload'); im.removeAttribute('width'); im.removeAttribute('height'); });
      var t = lab ? lab.textContent.trim() : '';
      group(/envio/i.test(t) ? 'Formas de envio' : /pag/i.test(t) ? 'Formas de pagamento' : t, ims);
    });
  } else { group('Formas de pagamento', payImgs); group('Formas de envio', shipImgs); }
  /* selos de segurança cadastrados no painel (rodapé do tema) */
  var seals = [].filter.call(F.querySelectorAll('.footer-logo:not(.powered-by-logo), .custom-seal'), function (e, i, a) { return ![].some.call(a, function (o) { return o !== e && o.contains(e); }); });
  if (seals.length) {
    var sg = document.createElement('div'); sg.className = 'cf-tg cf-seals'; sg.innerHTML = '<p class="cf-h">Segurança</p><div class="cf-seal-row"></div>';
    seals.forEach(function (sl) { [].forEach.call(sl.querySelectorAll('img'), function (im) { var ds = im.getAttribute('data-src'); if (ds) { im.src = ds; } im.classList.remove('lazyload'); }); sg.lastChild.appendChild(sl); });
    trust.appendChild(sg);
  }
  if (social.length) trust.insertAdjacentHTML('beforeend', '<div class="cf-tg cf-social"><p class="cf-h">Redes sociais</p><div class="cf-soc">' + social.map(function (a) {
    var h = a.href, ico = /instagram/.test(h) ? I.ig : /facebook/.test(h) ? I.fb : /tiktok/.test(h) ? I.tt : /youtube/.test(h) ? I.yt : /pinterest/.test(h) ? I.pt : /wa\.me|whatsapp/.test(h) ? I.wa : I.link;
    return '<a href="' + esc(h) + '" target="_blank" rel="noopener" aria-label="' + esc(a.getAttribute('aria-label') || a.hostname.replace('www.', '').split('.')[0]) + '">' + ico + '</a>';
  }).join('') + '</div></div>');
  var lt = R.querySelector('.cf-lt');
  if (legal) lt.appendChild(legal);
  if (cnpj) { if (cnpjNode && cnpjNode !== legal) cnpjNode.style.display = 'none'; lt.insertAdjacentHTML('beforeend', '<span class="cf-cnpj">CNPJ <b>' + cnpj + '</b></span>'); }
  F.parentNode.insertBefore(R, F);
  if (slot) R.appendChild(slot);
  if (prev) prev.remove();

  /* acordeão no celular */
  [].forEach.call(R.querySelectorAll('.cf-c.acc .cf-h'), function (h) { h.addEventListener('click', function () { if (matchMedia('(max-width:767px)').matches) h.parentNode.classList.toggle('open'); }); });

  /* rastreio → Rastreaê (Nuvem Envio) */
  var trk = R.querySelector('.cf-trk'), tf = trk.querySelector('form'), ti = tf.querySelector('input');
  tf.addEventListener('submit', function (e) {
    e.preventDefault();
    var code = ti.value.replace(/\s+/g, '').toUpperCase();
    if (code.length < 6) { trk.classList.add('err'); ti.focus(); return; }
    trk.classList.remove('err');
    window.open('https://rastreae.com.br/resultado/' + encodeURIComponent(code), '_blank', 'noopener');
  });
  ti.addEventListener('input', function () { trk.classList.remove('err'); });

  /* newsletter: mensagem de sucesso nativa no lugar do formulário */
  if (nlForm) {
    var NL = R.querySelector('.cf-nl');
    var done = function () { var ok = NL.querySelector('.alert-success') || (nlBox && nlBox.querySelector('.alert-success')); if (ok) { NL.classList.add('done'); if (!NL.contains(ok)) NL.appendChild(ok); } };
    done(); new MutationObserver(done).observe(NL, { childList: true, subtree: true });
  }
})();
