(function () {
  if (window.__cbcFoot9) return; window.__cbcFoot9 = 1;
  var F = document.querySelector('footer.js-footer'); if (!F) return;
  var prev = document.querySelector('.cf, .cr, .cp, .cx, .cbc-ft, .cbc-f');
  ['cf-css', 'cr-css', 'cp-css', 'cx-css', 'cbc-foot-css', 'cbc-foot2-css'].forEach(function (id) { var e = document.getElementById(id); if (e) e.remove(); });
  var WM = "data:image/svg+xml," + encodeURIComponent(window.__lariWM || '');
  var css = `
footer.js-footer{position:absolute!important;left:0;width:1px!important;height:1px!important;overflow:hidden!important;opacity:0!important;pointer-events:none!important}
.cf{--dk:var(--footer-background);--lt:var(--footer-foreground);--gold:var(--label-background);--line:color-mix(in srgb,var(--gold) 30%,transparent);--soft:color-mix(in srgb,var(--lt) 68%,transparent);
  position:relative;overflow:hidden;margin-top:96px;color:var(--lt);font-family:var(--body-font);-webkit-font-smoothing:antialiased;
  background:linear-gradient(180deg,color-mix(in srgb,var(--dk) 92%,#000) 0%,var(--dk) 45%,color-mix(in srgb,var(--dk) 86%,#000) 100%)}
/* fachos de luz dourada (mesma linguagem do banner da marca) */
.cf:before,.cf:after{content:"";position:absolute;top:-40%;width:55%;height:130%;pointer-events:none;filter:blur(18px);opacity:.55}
.cf:before{left:-8%;background:conic-gradient(from 155deg at 20% 0%,transparent 0deg,color-mix(in srgb,var(--gold) 26%,transparent) 14deg,transparent 30deg)}
.cf:after{right:-8%;background:conic-gradient(from 175deg at 80% 0%,transparent 0deg,color-mix(in srgb,var(--gold) 20%,transparent) 14deg,transparent 30deg)}
.cf > *{position:relative;z-index:1}
.cf *{box-sizing:border-box}
.cf a{color:inherit;text-decoration:none}
.cf svg{display:block;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.cf-in{max-width:1280px;margin:0 auto;padding:0 40px}
.cf-top-line{height:1px;background:linear-gradient(90deg,transparent,var(--gold),transparent);opacity:.7}
.cf-k,.cf-h{font:600 11px/1.2 var(--body-font);letter-spacing:.22em;text-transform:uppercase;color:var(--gold);margin:0 0 20px;display:flex;align-items:center;justify-content:space-between}
.cf-h svg{display:none}

/* campo de linha + seta (linguagem única para newsletter e rastreio) */
.cf-line{position:relative;display:flex;align-items:center;gap:12px;border-bottom:1px solid color-mix(in srgb,var(--lt) 30%,transparent);transition:border-color .3s}
.cf-line:after{content:"";position:absolute;left:0;bottom:-1px;height:1px;width:100%;background:var(--gold);transform:scaleX(0);transform-origin:left;transition:transform .45s cubic-bezier(.2,.7,.2,1)}
.cf-line:focus-within:after{transform:scaleX(1)}
.cf-line input{flex:1;min-width:0;height:52px;border:0!important;background:transparent!important;color:var(--lt)!important;padding:0!important;font:400 16px var(--body-font)!important;box-shadow:none!important;outline:0;border-radius:0!important}
.cf-line input::placeholder{color:color-mix(in srgb,var(--lt) 45%,transparent);letter-spacing:0;text-transform:none}
.cf-go{flex:none;width:44px;height:44px;border-radius:50%;border:1px solid var(--gold)!important;background:transparent!important;color:var(--gold)!important;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0!important;transition:background .25s,color .25s}
.cf-go:hover,.cf-line:focus-within .cf-go{background:var(--gold)!important;color:var(--dk)!important}
.cf-go svg{width:18px;height:18px}

/* 1. abertura: newsletter + navegação */
.cf-hd{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:64px 96px;padding:80px 0 64px}
.cf-nl-t{font-family:var(--heading-font);font-size:40px;font-weight:400;line-height:1.12;letter-spacing:-.01em;margin:0 0 10px;color:var(--lt);max-width:16ch}
.cf-nl-s{font-size:15px;line-height:1.6;margin:0 0 26px;color:var(--soft);max-width:42ch}
.cf-nl form{margin:24px 0 0!important;padding:0!important;width:min(460px,100%)!important;max-width:none!important}
.cf-nl .newsletter-form{display:flex!important;flex-wrap:nowrap!important;align-items:center;margin:0!important}
.cf-nl .newsletter-form > [class*="col"]{padding:0!important;margin:0!important;max-width:none!important;width:auto!important;flex:0 0 auto!important;position:static!important}
.cf-nl .newsletter-form > [class*="col"]:first-child{flex:1 1 auto!important;min-width:0!important}
.cf-nl .form-group{margin:0!important}
.cf-nl input[type=submit]{position:absolute;opacity:0;pointer-events:none;width:1px;height:1px}
.cf-nl .winnie-pooh,.cf-nl [name=winnie-pooh]{position:absolute!important;left:-9999px!important;width:1px!important;height:1px!important}
.cf-nl .alert{margin:18px 0 0;border:0;border-radius:0;border-left:2px solid var(--gold);background:transparent;color:var(--lt);font-size:14px;padding:4px 0 4px 14px}
.cf-nl.done form{display:none!important}
.cf-perks{display:flex;flex-wrap:wrap;gap:6px 18px;margin:16px 0 0;padding:0;list-style:none;font-size:12px;letter-spacing:.04em;color:var(--soft)}
.cf-perks li{display:flex;align-items:center;gap:8px}
.cf-perks li:before{content:"";width:4px;height:4px;border-radius:50%;background:var(--gold)}
.cf-nav{display:grid;grid-template-columns:repeat(var(--cols,3),minmax(0,1fr));gap:40px}
.cf-c ul{list-style:none;margin:0;padding:0}
.cf-c li a{display:inline-block;padding:7px 0;font-size:14.5px;line-height:1.4;color:var(--soft);transition:color .25s}
.cf-c li a:hover{color:var(--lt)}

/* 2. serviços */
.cf-sv{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.cf-sv > div{padding:40px 48px 44px 0}
.cf-sv > div + div{padding-left:48px;border-left:1px solid var(--line)}
.cf-sv p.cf-tx{font-size:14px;line-height:1.55;margin:-6px 0 4px;color:var(--soft)}
.cf-ct{list-style:none;margin:0;padding:0}
.cf-ct a{display:flex;align-items:center;gap:12px;padding:7px 0;font-size:15px;color:var(--lt);transition:color .25s}
.cf-ct a:hover{color:var(--gold)}
.cf-ct svg{width:18px;height:18px;color:var(--gold);flex:none}
.cf-trk.err .cf-line{border-color:var(--danger)}
.cf-trk input{text-transform:uppercase!important;letter-spacing:.08em!important}
.cf-soc{display:flex;gap:10px;flex-wrap:wrap}
.cf-soc a{width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:1px solid color-mix(in srgb,var(--lt) 28%,transparent);transition:border-color .25s,color .25s,background .25s}
.cf-soc a:hover{border-color:var(--gold);color:var(--gold)}
.cf-soc svg{width:19px;height:19px}

/* 3. confiança */
.cf-tr{display:flex;align-items:center;justify-content:space-between;gap:24px 48px;flex-wrap:wrap;padding:30px 0}
.cf-tg{display:flex;align-items:center;gap:16px;flex-wrap:wrap}
.cf-tg > span{font:600 10.5px/1.3 var(--body-font);letter-spacing:.2em;text-transform:uppercase;color:color-mix(in srgb,var(--lt) 55%,transparent)}
.cf-logos{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.cf-logos img{height:28px!important;width:auto!important;padding:4px 7px!important;border-radius:5px;background:#fff;object-fit:contain}
.cf-seal-row{display:flex;align-items:center;gap:8px}
.cf-seal-row .footer-logo{height:36px;display:flex!important;align-items:center;margin:0!important;padding:0 10px!important;border-radius:6px;background:#fff}
.cf-seal-row img{height:24px!important;width:auto!important;max-width:none!important;max-height:none!important;display:block}

/* 4. legal */
.cf-legal{background:color-mix(in srgb,var(--dk) 70%,#000)}
.cf-legal .cf-in{display:flex;align-items:center;justify-content:space-between;gap:10px 24px;flex-wrap:wrap;padding-top:18px;padding-bottom:18px;font-size:12px}
.cf-lt{display:flex;align-items:center;gap:6px 18px;flex-wrap:wrap;color:color-mix(in srgb,var(--lt) 60%,transparent)}
.cf .footer-legal{display:flex;align-items:center;gap:6px 18px;flex-wrap:wrap;margin:0;padding:0;background:none;color:inherit;font-size:inherit;width:auto!important;max-width:none!important}
.cf .footer-legal,.cf .footer-legal *{padding-left:0!important;padding-right:0!important}
.cf .footer-legal *{color:inherit!important;margin:0!important}
.cf .footer-legal svg,.cf .footer-legal svg path{fill:currentColor!important;stroke:none!important}
.cf-cnpj b{font-weight:600;color:var(--lt)}
#lari-wm.vf-by{display:inline-flex;align-items:center;gap:9px;opacity:.7;transition:opacity .2s;font:600 9.5px/1 var(--body-font);letter-spacing:.2em;text-transform:uppercase;color:var(--lt)!important}
#lari-wm.vf-by:hover{opacity:1}
#lari-wm .lw{display:block;width:44px;height:36px;background:currentColor;-webkit-mask:url("${WM}") center/contain no-repeat;mask:url("${WM}") center/contain no-repeat}

@media (max-width:1100px){
  .cf-hd{grid-template-columns:1fr;gap:56px}
  .cf-sv > div{padding-right:28px}
  .cf-sv > div + div{padding-left:28px}
}
@media (max-width:767px){
  .cf{margin-top:56px}
  .cf:before{width:120%;left:-40%}
  .cf:after{display:none}
  .cf-in{padding:0 20px}
  .cf-hd{padding:52px 0 8px;gap:40px}
  .cf-nl-t{font-size:30px}
  .cf-nav{display:block}
  .cf-c.acc{border-top:1px solid var(--line)}
  .cf-c.acc:last-child{border-bottom:1px solid var(--line)}
  .cf-c.acc .cf-h{margin:0;padding:20px 0;cursor:pointer}
  .cf-c.acc .cf-h svg{display:block;width:13px;height:13px;transition:transform .25s}
  .cf-c.acc.open .cf-h svg{transform:rotate(45deg)}
  .cf-acc{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s ease}
  .cf-c.acc.open .cf-acc{grid-template-rows:1fr}
  .cf-acc > ul{overflow:hidden}
  .cf-c.acc.open .cf-acc > ul{padding-bottom:14px}
  .cf-sv{grid-template-columns:1fr;border-top:0;margin-top:32px}
  .cf-sv > div,.cf-sv > div + div{padding:30px 0;border-left:0;border-top:1px solid var(--line)}
  .cf-sv > div:first-child{border-top:0;padding-top:8px}
  .cf-tr{flex-direction:column;align-items:flex-start;gap:22px;padding:28px 0 32px}
  .cf-tg{flex-direction:column;align-items:flex-start;gap:12px}
  .cf-legal .cf-in{flex-direction:column;align-items:flex-start;padding:20px 20px calc(84px + env(safe-area-inset-bottom))}
}

.cf .footer-legal .row{display:flex!important;flex-wrap:wrap;align-items:center;gap:6px 22px}
.cf .footer-legal .row > *{flex:0 0 auto!important;width:auto!important;max-width:none!important}

.cf-nl input[type=submit]{width:1px!important;height:1px!important;padding:0!important;border:0!important;overflow:hidden}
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

  I.check = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m8.2 12.2 2.6 2.6 5-5.2"/></svg>';
  I.truck = '<svg viewBox="0 0 24 24"><path d="M3 6.5h11v9H3zM14 9.5h3.6l3 3.2v2.8H14"/><circle cx="7" cy="17" r="1.8"/><circle cx="17" cy="17" r="1.8"/></svg>';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmtPhone(d) { d = d.replace(/\D/g, ''); if (d.indexOf('55') === 0 && d.length > 11) d = d.slice(2); if (d.length === 11) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7); if (d.length === 10) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 6) + '-' + d.slice(6); return d; }
  function fmtCnpj(d) { d = d.replace(/\D/g, ''); return d.length === 14 ? d.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5') : d; }
  function isContact(a) { return /wa\.me|whatsapp|^tel:|^mailto:|maps\.|goo\.gl\/maps|maps\.app/.test(a.href || ''); }
  function link(a) { return '<li><a href="' + esc(a.href) + '"' + (a.target === '_blank' ? ' target="_blank" rel="noopener"' : '') + '>' + esc(a.textContent.replace(/\s+/g, ' ').trim()) + '</a></li>'; }
  function card(a) {
    var h = a.href || '', t = a.textContent.replace(/\s+/g, ' ').trim(), ico = I.link, lab = 'Contato', val = t, ext = '';
    if (/wa\.me|whatsapp/.test(h)) { ico = I.wa; lab = 'WhatsApp'; if (/^\+?\d[\d\s()-]{7,}$/.test(t)) val = fmtPhone(t); ext = ' target="_blank" rel="noopener"'; }
    else if (/^tel:/.test(h)) { ico = I.tel; lab = 'Telefone'; val = fmtPhone(t) || t; }
    else if (/^mailto:/.test(h)) { ico = I.mail; lab = 'E-mail'; val = t.toLowerCase(); }
    else if (/maps\.|goo\.gl\/maps|maps\.app/.test(h)) { ico = I.pin; lab = 'Endereço'; ext = ' target="_blank" rel="noopener"'; }
    return '<a class="cf-card" href="' + esc(h) + '"' + ext + '><i class="cf-ic">' + ico + '</i><div><small>' + lab + '</small><span>' + esc(val) + '</span></div></a>';
  }
  I.arrow = '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  function contact(a) {
    var h = a.href || '', t = a.textContent.replace(/\s+/g, ' ').trim(), ico = I.link, val = t, ext = '';
    if (/wa\.me|whatsapp/.test(h)) { ico = I.wa; if (/^\+?\d[\d\s()-]{7,}$/.test(t)) val = fmtPhone(t); ext = ' target="_blank" rel="noopener"'; }
    else if (/^tel:/.test(h)) { ico = I.tel; val = fmtPhone(t) || t; }
    else if (/^mailto:/.test(h)) { ico = I.mail; val = t.toLowerCase(); }
    else if (/maps\.|goo\.gl\/maps|maps\.app/.test(h)) { ico = I.pin; ext = ' target="_blank" rel="noopener"'; }
    return '<li><a href="' + esc(h) + '"' + ext + '>' + ico + '<span>' + esc(val) + '</span></a></li>';
  }
  var root = prev || F;
  var all = [].map.call(F.querySelectorAll('.js-accordion-private-container'), function (c) {
    var tt = c.querySelector('.font-big, h4, .h5'), ls = [].slice.call(c.querySelectorAll('.js-accordion-private-content a'));
    return { title: tt ? tt.textContent.trim() : '', links: ls, contact: ls.length && ls.every(isContact) };
  }).filter(function (c) { return c.links.length; });
  var contactCol = all.filter(function (c) { return c.contact; })[0];
  var menuCols = all.filter(function (c) { return !c.contact; });
  var social = [].filter.call(F.querySelectorAll('a.social-icon, .social-icon a, a[class*="social"]'), function (a) { return a.href; });
  var nlBox = F.querySelector('.js-newsletter');
  var nlForm = document.querySelector('.js-newsletter form') || (prev && prev.querySelector('.cf-nl form, form:not([novalidate])'));
  var nlT = nlBox && nlBox.querySelector('.h1-md, .h2, h2, h3'), nlS = nlBox && nlBox.querySelector('.font-small, p');
  var legal = document.querySelector('.js-footer-legal');
  var slot = document.querySelector('.js-nubesdk-slot');
  var logoImg = document.querySelector('.cbc-brand img') || document.querySelector('.logo-img');
  var logoSrc = logoImg ? (logoImg.currentSrc || logoImg.src) : '';
  var storeName = (window.LS && LS.store && LS.store.name) || (logoImg && logoImg.alt) || '';
  var accLink = document.querySelector('.cbc-acc, .js-head-main a[href*="/account"]');
  var logged = accLink && !/login/.test(accLink.getAttribute('href') || '');
  var cnpj = '', cnpjNode = null;
  if (legal) { var wk = document.createTreeWalker(legal, NodeFilter.SHOW_TEXT), n; while ((n = wk.nextNode())) { var m = n.nodeValue.match(/\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}/); if (m) { cnpj = fmtCnpj(m[0]); cnpjNode = n.parentElement; break; } } }
  /* pagamento/envio: blocos nativos (só existem quando os meios estão ativos no painel) */
  var payGroups = [].slice.call(F.querySelectorAll('.footer-payments-shipping-logos')).map(function (b) {
    var lab = b.querySelector('span'), ims = [].slice.call(b.querySelectorAll('img'));
    ims.forEach(function (im) { var ds = im.getAttribute('data-src'); if (ds) im.src = ds; im.classList.remove('lazyload'); im.removeAttribute('width'); im.removeAttribute('height'); });
    var t = lab ? lab.textContent.trim() : '';
    return { label: /envio/i.test(t) ? 'Formas de envio' : /pag/i.test(t) ? 'Formas de pagamento' : t, imgs: ims };
  }).filter(function (g) { return g.imgs.length; });
  var seals = [].filter.call(F.querySelectorAll('.footer-logo:not(.powered-by-logo), .custom-seal'), function (e, i, a) { return ![].some.call(a, function (o) { return o !== e && o.contains(e); }); });

  /* ---------- monta ---------- */
  function col(title, html) { return '<div class="cf-c acc"><p class="cf-h">' + esc(title) + I.plus + '</p><div class="cf-acc"><ul>' + html + '</ul></div></div>'; }
  var account = '<li><a href="' + (logged ? '/account/' : '/account/login/') + '">' + (logged ? 'Minha conta' : 'Entrar ou cadastrar') + '</a></li><li><a href="/account/orders/">Meus pedidos</a></li>';
  var nt = nlT ? nlT.textContent.trim() : '', ns = nlS ? nlS.textContent.trim() : '', nk = 'Newsletter';
  if (/^newsletter$/i.test(nt) && ns) { nt = ns; ns = ''; }
  var R = document.createElement('div'); R.className = 'cf';
  R.innerHTML =
    '<div class="cf-top-line"></div>' +
    '<div class="cf-in">' +
      '<div class="cf-hd">' +
        (nlForm ? '<section class="cf-nl"><p class="cf-k">' + nk + '</p><p class="cf-nl-t">' + esc(nt) + '</p>' + (ns ? '<p class="cf-nl-s">' + esc(ns) + '</p>' : '') +
          '<div class="cf-nl-f"></div><ul class="cf-perks"><li>Ofertas exclusivas</li><li>Lançamentos em primeira mão</li><li>Sem spam</li></ul></section>' : '<div></div>') +
        '<nav class="cf-nav">' + menuCols.map(function (c) { return col(c.title, c.links.map(link).join('')); }).join('') + col('Minha conta', account) + '</nav>' +
      '</div>' +
      '<div class="cf-sv">' +
        '<div><p class="cf-h">' + esc(contactCol && contactCol.title ? contactCol.title : 'Atendimento') + '</p><ul class="cf-ct">' + (contactCol ? contactCol.links.map(contact).join('') : '') + '</ul></div>' +
        '<div class="cf-trk"><p class="cf-h">Rastreie seu pedido</p><p class="cf-tx">Use o código enviado para o seu e-mail.</p>' +
          '<form class="cf-line" novalidate><input type="text" autocomplete="off" spellcheck="false" placeholder="Código de rastreio" aria-label="Código de rastreio"><button class="cf-go" type="submit" aria-label="Rastrear">' + I.arrow + '</button></form></div>' +
        '<div class="cf-sc"><p class="cf-h">Siga a gente</p></div>' +
      '</div>' +
      '<div class="cf-tr"></div>' +
    '</div>' +
    '<section class="cf-legal"><div class="cf-in"><div class="cf-lt"></div><a id="lari-wm" class="vf-by" href="https://wa.me/message/IGGSZJCTRU67K1" target="_blank" rel="noopener" aria-label="Criado por Sites com a Lari - falar no WhatsApp"><span>Criado por</span><span class="lw"></span></a></div></section>';
  R.querySelector('.cf-nav').style.setProperty('--cols', menuCols.length + 1);

  var sc = R.querySelector('.cf-sc');
  if (social.length) sc.insertAdjacentHTML('beforeend', '<div class="cf-soc">' + social.map(function (a) {
    var h = a.href, ico = /instagram/.test(h) ? I.ig : /facebook/.test(h) ? I.fb : /tiktok/.test(h) ? I.tt : /youtube/.test(h) ? I.yt : /pinterest/.test(h) ? I.pt : /wa\.me|whatsapp/.test(h) ? I.wa : I.link;
    return '<a href="' + esc(h) + '" target="_blank" rel="noopener" aria-label="' + esc(a.getAttribute('aria-label') || a.hostname.replace('www.', '').split('.')[0]) + '">' + ico + '</a>';
  }).join('') + '</div>'); else sc.remove();

  var tr = R.querySelector('.cf-tr');
  payGroups.forEach(function (g) { var d = document.createElement('div'); d.className = 'cf-tg'; d.innerHTML = '<span>' + esc(g.label.replace('Formas de ', '')) + '</span><div class="cf-logos"></div>'; g.imgs.forEach(function (im) { d.lastChild.appendChild(im); }); tr.appendChild(d); });
  if (seals.length) {
    var sg = document.createElement('div'); sg.className = 'cf-tg'; sg.innerHTML = '<span>Site seguro</span><div class="cf-seal-row"></div>';
    seals.forEach(function (sl) { [].forEach.call(sl.querySelectorAll('img'), function (im) { var ds = im.getAttribute('data-src'); if (ds) im.src = ds; im.classList.remove('lazyload'); }); sg.lastChild.appendChild(sl); });
    tr.appendChild(sg);
  }
  if (!tr.children.length) tr.remove();

  if (nlForm) {
    [].forEach.call(nlForm.querySelectorAll('.cp-btn, .cx-flask, .cr-send, .cf-go'), function (e) { e.remove(); });
    R.querySelector('.cf-nl-f').appendChild(nlForm);
    var em0 = nlForm.querySelector('input[type=email]'), sub = nlForm.querySelector('input[type=submit]');
    if (em0) {
      em0.placeholder = 'Seu melhor e-mail';
      var wrap = em0.closest('.form-group') || em0.parentNode;
      wrap.classList.add('cf-line');
      var go = document.createElement('button'); go.type = 'button'; go.className = 'cf-go'; go.setAttribute('aria-label', sub ? sub.value : 'Assinar'); go.innerHTML = I.arrow;
      go.addEventListener('click', function () { if (sub) sub.click(); else if (nlForm.requestSubmit) nlForm.requestSubmit(); });
      wrap.appendChild(go);
    }
  }
  var lt = R.querySelector('.cf-lt');
  if (legal) lt.appendChild(legal);
  if (cnpj) { if (cnpjNode && cnpjNode !== legal) cnpjNode.style.display = 'none'; lt.insertAdjacentHTML('beforeend', '<span class="cf-cnpj">CNPJ <b>' + cnpj + '</b></span>'); }
  F.parentNode.insertBefore(R, F);
  if (slot) R.appendChild(slot);
  if (prev) prev.remove();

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

  if (nlForm) {
    var NL = R.querySelector('.cf-nl');
    var done = function () { var ok = NL.querySelector('.alert-success') || (nlBox && nlBox.querySelector('.alert-success')); if (ok) { NL.classList.add('done'); if (!NL.contains(ok)) NL.querySelector('.cf-nl-f').appendChild(ok); } };
    done(); new MutationObserver(done).observe(NL, { childList: true, subtree: true });
  }
})();
