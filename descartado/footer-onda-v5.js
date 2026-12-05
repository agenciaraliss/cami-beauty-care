(function () {
  if (window.__cbcFoot5) return; window.__cbcFoot5 = 1;
  var F = document.querySelector('footer.js-footer'); if (!F) return;
  var prev = document.querySelector('.cp, .cx, .cbc-ft, .cbc-f');
  ['cp-css', 'cx-css', 'cbc-foot-css', 'cbc-foot2-css'].forEach(function (id) { var e = document.getElementById(id); if (e) e.remove(); });

  var WM = "data:image/svg+xml," + encodeURIComponent(window.__lariWM || '');
  var css = `
footer.js-footer{position:absolute!important;left:0;width:1px!important;height:1px!important;overflow:hidden!important;opacity:0!important;pointer-events:none!important}
.cr{position:relative;margin-top:110px;background:var(--footer-background);color:var(--footer-foreground);font-family:var(--body-font);font-size:13px;-webkit-font-smoothing:antialiased}
.cr *{box-sizing:border-box}
.cr a{color:inherit;text-decoration:none}
.cr svg{display:block;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}
.cr-wave{position:absolute;left:0;right:0;bottom:calc(100% - 1px);width:100%;height:48px;color:var(--footer-background)}
.cr-wave path{fill:currentColor;stroke:none}
.cr-in{max-width:1180px;margin:0 auto;padding:0 40px}
.cr-top{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:26px 0 30px;border-bottom:1px solid var(--footer-foreground-opacity-10)}
.cr-logo img{width:64px;height:64px;object-fit:contain;border-radius:50%;background:var(--main-background);padding:3px;box-shadow:0 0 0 1px var(--label-background)}
.cr-logo b{font-family:var(--heading-font);font-size:20px}
.cr-soc{display:flex;align-items:center;gap:10px}
.cr-soc span{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--footer-foreground-opacity-60);margin-right:4px}
.cr-soc a{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 0 0 1px var(--footer-foreground-opacity-20);transition:background .3s,color .3s,box-shadow .3s}
.cr-soc a:hover{background:var(--label-background);color:var(--footer-background);box-shadow:none}
.cr-soc svg{width:16px;height:16px}
.cr-grid{display:grid;grid-template-columns:1.25fr repeat(var(--cols,2),.9fr) 1.35fr;gap:44px;padding:36px 0 34px}
.cr-h{font-size:13px;font-weight:600;color:var(--footer-foreground);margin:0 0 16px;display:flex;align-items:center;justify-content:space-between;gap:10px}
.cr-h svg{display:none}
.cr-c ul{list-style:none;margin:0;padding:0}
.cr-c li{margin:0 0 9px}
.cr-c li a{display:inline-flex;align-items:flex-start;gap:9px;color:var(--footer-foreground-opacity-80);line-height:1.45;transition:color .25s}
.cr-c li a:hover{color:var(--label-background)}
.cr-c li a svg{width:16px;height:16px;flex:none;margin-top:1px;color:var(--label-background)}
/* rastreio: link de destaque + caixa aberta */
.cr-trk{margin:0 0 22px;padding:0 0 20px;border-bottom:1px solid var(--footer-foreground-opacity-10)}
.cr-trk-t{display:flex;align-items:center;gap:10px;margin:0 0 4px;font-weight:600;font-size:13px}
.cr-trk-t svg{width:22px;height:22px;color:var(--label-background)}
.cr-trk small{display:block;color:var(--footer-foreground-opacity-60);font-size:11.5px;margin:0 0 12px 32px}
.cr-trk form{display:flex;align-items:center;gap:8px;margin:0;border-bottom:1px solid var(--footer-foreground-opacity-20);transition:border-color .3s}
.cr-trk form:focus-within{border-color:var(--label-background)}
.cr-trk input{flex:1;min-width:0;height:38px;border:0;background:transparent;color:var(--footer-foreground);padding:0;font:600 12.5px var(--body-font);letter-spacing:.08em;text-transform:uppercase;outline:0}
.cr-trk input::placeholder{text-transform:none;letter-spacing:0;font-weight:400;color:var(--footer-foreground-opacity-50)}
.cr-trk button{flex:none;width:30px;height:30px;border-radius:50%;border:1px solid var(--footer-foreground-opacity-20);background:none;color:var(--footer-foreground);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:background .3s,color .3s,border-color .3s}
.cr-trk button:hover{background:var(--label-background);border-color:transparent;color:var(--footer-background)}
.cr-trk button svg{width:13px;height:13px;stroke-width:1.8}
.cr-trk.err form{border-color:var(--danger);animation:crShake .4s}
@keyframes crShake{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.cr-trk a.cr-orders{display:inline-block;margin-top:10px;font-size:11.5px;color:var(--footer-foreground-opacity-60);text-decoration:underline;text-underline-offset:3px}
.cr-trk a.cr-orders:hover{color:var(--label-background)}
/* newsletter como coluna */
.cr-nl p.cr-nl-s{color:var(--footer-foreground-opacity-60);line-height:1.5;margin:-8px 0 16px}
.cr-nl form{margin:0!important;max-width:none!important;width:100%!important;padding:0!important;flex:none!important}
.cr-nl .newsletter-form{display:flex!important;align-items:center;gap:10px;margin:0!important;position:relative;border-bottom:1px solid var(--footer-foreground-opacity-20);transition:border-color .3s}
.cr-nl .newsletter-form:focus-within{border-color:var(--label-background)}
.cr-nl .newsletter-form > [class*="col"]{padding:0!important;margin:0!important;max-width:none!important;position:static!important;flex:none}
.cr-nl .newsletter-form > [class*="col"]:first-child{flex:1}
.cr-nl .form-group{margin:0!important}
.cr-nl input[type=email]{width:100%!important;height:42px!important;border:0!important;border-radius:0!important;background:transparent!important;color:var(--footer-foreground)!important;padding:0!important;font:400 13.5px var(--body-font)!important;box-shadow:none!important;outline:0}
.cr-nl input[type=email]::placeholder{color:var(--footer-foreground-opacity-50)}
.cr-nl input[type=submit]{position:relative!important;z-index:3;width:84px!important;height:32px!important;padding:0!important;border:0!important;border-radius:999px!important;background:transparent!important;color:transparent!important;font-size:0!important;cursor:pointer}
.cr-nl .winnie-pooh,.cr-nl [name=winnie-pooh]{position:absolute!important;left:-9999px!important;width:1px!important;height:1px!important}
.cr-send{position:absolute;right:0;top:50%;margin-top:-16px;width:84px;height:32px;border-radius:999px;box-shadow:inset 0 0 0 1px var(--footer-foreground-opacity-50);overflow:hidden;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:600;pointer-events:none;z-index:2;transition:box-shadow .3s,color .3s}
.cr-send i{position:absolute;left:0;bottom:0;width:100%;height:var(--fill,0%);background:var(--label-background);opacity:0;transition:height .7s cubic-bezier(.3,1.1,.4,1),opacity .3s}
.cr-nl.hasv .cr-send i{opacity:1}
.cr-send span{position:relative;z-index:1}
.cr-nl.full .cr-send{box-shadow:none;color:var(--footer-background)}
.cr-nl .alert{margin:12px 0 0;padding:10px 14px;border:0;border-radius:10px;background:var(--footer-foreground-opacity-10);color:var(--footer-foreground);font-size:12.5px}
.cr-nl.done .newsletter-form{display:none!important}
/* pagamento, envio, segurança */
.cr-pay{display:flex;align-items:center;gap:14px 34px;flex-wrap:wrap;padding:20px 0;border-top:1px solid var(--footer-foreground-opacity-10)}
.cr-pg{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.cr-pg > span{font-size:11.5px;color:var(--footer-foreground-opacity-60);white-space:nowrap}
.cr-pg img{height:22px;width:auto;border-radius:3px;background:#fff;padding:2px 3px}
.cr-safe{display:inline-flex;align-items:center;gap:7px;font-size:11.5px;color:var(--footer-foreground-opacity-80)}
.cr-safe svg{width:15px;height:15px;color:var(--label-background)}
/* créditos */
.cr-bot{display:flex;align-items:center;justify-content:space-between;gap:12px 24px;flex-wrap:wrap;padding:16px 0 20px;border-top:1px solid var(--footer-foreground-opacity-10);font-size:11.5px;color:var(--footer-foreground-opacity-60)}
.cr-lt{display:flex;align-items:center;gap:6px 16px;flex-wrap:wrap}
.cr .footer-legal{display:flex;align-items:center;gap:6px 16px;flex-wrap:wrap;margin:0;padding:0;background:none;color:inherit;font-size:inherit}
.cr .footer-legal *{color:inherit!important;margin:0!important}
.cr .footer-legal svg,.cr .footer-legal svg path{fill:currentColor!important;stroke:none!important}
.cr-cnpj b{font-weight:600;color:var(--footer-foreground-opacity-80)}
#lari-wm.vf-by{display:inline-flex;align-items:center;gap:9px;opacity:.7;transition:opacity .3s;font:500 9.5px/1 var(--body-font);letter-spacing:.22em;text-transform:uppercase;color:var(--footer-foreground)!important}
#lari-wm.vf-by:hover{opacity:1}
#lari-wm .lw{display:block;width:46px;height:38px;background:currentColor;-webkit-mask:url("${WM}") center/contain no-repeat;mask:url("${WM}") center/contain no-repeat;transition:transform .4s}
#lari-wm:hover .lw{transform:translateY(-2px) rotate(-3deg)}
.cr{background:radial-gradient(120% 90% at 0% 0%,rgba(255,255,255,.07),transparent 55%),radial-gradient(90% 80% at 100% 100%,rgba(0,0,0,.18),transparent 60%),var(--footer-background)}
.cr:before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.05;mix-blend-mode:overlay;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.cr-in{position:relative}
.cr-wave .cr-wl{fill:none!important;stroke:var(--label-background)!important;stroke-width:1.6;opacity:1;vector-effect:non-scaling-stroke}
.cr-top{border-bottom:0;position:relative}
.cr-top:after,.cr-pay:before,.cr-bot:before{content:"";position:absolute;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,color-mix(in srgb,var(--label-background) 55%,transparent) 20%,color-mix(in srgb,var(--label-background) 55%,transparent) 80%,transparent)}
.cr-top:after{bottom:0}
.cr-pay,.cr-bot{position:relative;border-top:0}
.cr-pay:before,.cr-bot:before{top:0;opacity:.6}
.cr-logo img{width:70px;height:70px;box-shadow:0 0 0 1px var(--label-background),0 0 0 6px var(--footer-background),0 0 0 7px color-mix(in srgb,var(--label-background) 35%,transparent),0 12px 24px -10px rgba(0,0,0,.5)}
.cr-grid{gap:56px;padding:44px 0 40px}
.cr-h{font-family:var(--heading-font);font-size:15px;font-weight:600;letter-spacing:.01em;margin:0 0 20px;padding-bottom:12px;position:relative}
.cr-h:after{content:"";position:absolute;left:0;bottom:0;width:26px;height:1.5px;background:var(--label-background)}
.cr-c li{margin:0 0 11px}
.cr-c li a{font-size:13.5px;letter-spacing:.01em}
.cr-c li a:not(:has(svg)){position:relative;transition:color .25s,padding .3s}
.cr-c li a:not(:has(svg)):before{content:"";position:absolute;left:0;top:50%;width:0;height:1px;background:var(--label-background);transition:width .3s}
.cr-c li a:not(:has(svg)):hover{padding-left:14px}
.cr-c li a:not(:has(svg)):hover:before{width:9px}
.cr-nl p.cr-nl-s{margin:-6px 0 18px;font-size:13px}
.cr-soc span{font-size:10.5px;letter-spacing:.2em}
.cr-trk{background:linear-gradient(160deg,rgba(255,255,255,.1),rgba(255,255,255,.03));border:1px solid color-mix(in srgb,var(--label-background) 45%,transparent);border-radius:18px;padding:22px 22px 18px;margin:0 0 30px;box-shadow:0 18px 34px -24px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.08)}
.cr-trk-t{font-family:var(--heading-font);font-size:16px;gap:12px;margin:0 0 6px}
.cr-ti{width:40px;height:40px;border-radius:50%;background:var(--label-background);color:var(--footer-background);display:flex;align-items:center;justify-content:center;flex:none;box-shadow:0 6px 14px -6px rgba(0,0,0,.5)}
.cr-ti svg{width:21px!important;height:21px!important;color:var(--footer-background)!important}
.cr-trk small{margin:0 0 16px 52px;font-size:12px;line-height:1.45}
.cr-trk form{background:rgba(0,0,0,.14);border:1px solid var(--footer-foreground-opacity-20);border-radius:999px;padding:4px 4px 4px 18px}
.cr-trk form:focus-within{border-color:var(--label-background);box-shadow:0 0 0 3px color-mix(in srgb,var(--label-background) 22%,transparent)}
.cr-trk button{width:auto;height:34px;padding:0 14px;gap:6px;border:0;border-radius:999px;background:var(--label-background);color:var(--footer-background);font:700 11px var(--body-font);letter-spacing:.12em;text-transform:uppercase}
.cr-trk button:before{content:"Rastrear"}
.cr-trk button:hover{filter:brightness(1.08);background:var(--label-background);color:var(--footer-background)}
.cr-trk a.cr-orders{margin-top:12px}
@media (min-width:1001px){.cr-c li a{white-space:nowrap}.cr-grid{grid-template-columns:minmax(300px,1.2fr) repeat(var(--cols,2),auto) minmax(260px,1.1fr)}}
@media (max-width:767px){.cr-trk{margin:18px 0 26px}.cr-trk small{margin-left:52px}}
@media (max-width:1000px){.cr-grid{grid-template-columns:repeat(2,1fr)}}
@media (max-width:767px){
  .cr{margin-top:70px}
  .cr-wave{height:28px}
  .cr-in{padding:0 20px}
  .cr-top{flex-direction:column;gap:16px;padding:20px 0 22px}
  .cr-grid{display:block;padding:8px 0 20px}
  .cr-fale{padding:18px 0 4px}
  .cr-c.acc{border-bottom:1px solid var(--footer-foreground-opacity-10)}
  .cr-c.acc .cr-h{margin:0;padding:16px 0;cursor:pointer}
  .cr-c.acc .cr-h svg{display:block;width:12px;height:12px;transition:transform .3s}
  .cr-c.acc.open .cr-h svg{transform:rotate(45deg)}
  .cr-acc{display:grid;grid-template-rows:0fr;transition:grid-template-rows .35s cubic-bezier(.2,.7,.2,1)}
  .cr-c.acc.open .cr-acc{grid-template-rows:1fr}
  .cr-acc > ul{overflow:hidden}
  .cr-c.acc.open .cr-acc > ul{padding-bottom:12px}
  .cr-nl{padding-top:22px}
  .cr-nl input[type=email],.cr-trk input{font-size:16px!important}
  .cr-pay{flex-direction:column;align-items:flex-start;gap:14px}
  .cr-bot{flex-direction:column;align-items:flex-start;padding-bottom:calc(86px + env(safe-area-inset-bottom))}
}
`;
  var st = document.createElement('style'); st.id = 'cr-css'; st.textContent = css; document.head.appendChild(st);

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
    truck: '<svg viewBox="0 0 24 24"><path d="M2.8 6.5h11v9.5h-11z"/><path d="M13.8 9.5h4l3.4 3.6V16h-7.4"/><circle cx="7" cy="17.3" r="1.8"/><circle cx="17.4" cy="17.3" r="1.8"/></svg>',
    lock: '<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><path d="M12 14.5v2.5"/></svg>',
    arrow: '<svg viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4"/></svg>',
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

  /* ---------- tudo vem do painel ---------- */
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
  var cnpj = '', cnpjNode = null;
  if (legal) { var wk = document.createTreeWalker(legal, NodeFilter.SHOW_TEXT), n; while ((n = wk.nextNode())) { var m = n.nodeValue.match(/\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}/); if (m) { cnpj = fmtCnpj(m[0]); cnpjNode = n.parentElement; break; } } }

  /* ---------- monta ---------- */
  var R = document.createElement('div'); R.className = 'cr';
  var soc = social.length ? '<div class="cr-soc"><span>Siga a gente</span>' + social.map(function (a) {
    var h = a.href, ico = /instagram/.test(h) ? I.ig : /facebook/.test(h) ? I.fb : /tiktok/.test(h) ? I.tt : /youtube/.test(h) ? I.yt : /pinterest/.test(h) ? I.pt : /wa\.me|whatsapp/.test(h) ? I.wa : I.link;
    return '<a href="' + esc(h) + '" target="_blank" rel="noopener" aria-label="' + esc(a.getAttribute('aria-label') || a.hostname.replace('www.', '').split('.')[0]) + '">' + ico + '</a>';
  }).join('') + '</div>' : '';
  R.innerHTML =
    '<svg class="cr-wave" viewBox="0 0 1440 48" preserveAspectRatio="none" aria-hidden="true"><path d="M0 48V30C180 6 360 0 540 10s360 34 540 30 270-28 360-34v42z"/><path class="cr-wl" d="M0 30C180 6 360 0 540 10s360 34 540 30 270-28 360-34"/></svg>' +
    '<div class="cr-in">' +
      '<div class="cr-top"><a class="cr-logo" href="/" aria-label="' + esc(storeName) + '">' + (logoSrc ? '<img src="' + esc(logoSrc) + '" alt="' + esc(storeName) + '">' : '<b>' + esc(storeName) + '</b>') + '</a>' + soc + '</div>' +
      '<div class="cr-grid">' +
        '<div class="cr-c cr-fale">' +
          '<div class="cr-trk"><p class="cr-trk-t"><span class="cr-ti">' + I.truck + '</span>Rastreie seu pedido</p><small>Acompanhe sua entrega com o código de rastreio</small>' +
            '<form novalidate><input type="text" autocomplete="off" spellcheck="false" placeholder="Digite o código" aria-label="Código de rastreio"><button type="submit" aria-label="Rastrear">' + I.arrow + '</button></form>' +
            '<a class="cr-orders" href="/account/orders/">Ver meus pedidos</a></div>' +
          (contactCol ? '<p class="cr-h">' + esc(contactCol.title) + '</p><ul>' + contactCol.links.map(item).join('') + '</ul>' : '') +
        '</div>' +
        menuCols.map(function (c) { return '<div class="cr-c acc"><p class="cr-h">' + esc(c.title) + I.plus + '</p><div class="cr-acc"><ul>' + c.links.map(item).join('') + '</ul></div></div>'; }).join('') +
        (nlForm ? '<div class="cr-c cr-nl"><p class="cr-h">' + esc(nlT ? nlT.textContent.trim() : '') + '</p>' + (nlS ? '<p class="cr-nl-s">' + esc(nlS.textContent.trim()) + '</p>' : '') + '<div class="cr-nl-f"></div></div>' : '') +
      '</div>' +
      '<div class="cr-pay"></div>' +
      '<div class="cr-bot"><div class="cr-lt"></div><a id="lari-wm" class="vf-by" href="https://wa.me/message/IGGSZJCTRU67K1" target="_blank" rel="noopener" aria-label="Criado por Sites com a Lari - falar no WhatsApp"><span>Criado por</span><span class="lw"></span></a></div>' +
    '</div>';
  R.querySelector('.cr-grid').style.setProperty('--cols', menuCols.length || 1);

  if (nlForm) {
    R.querySelector('.cr-nl-f').appendChild(nlForm);
    [].forEach.call(nlForm.querySelectorAll('.cp-btn, .cx-flask, .cr-send'), function (e) { e.remove(); });
    var nf = nlForm.querySelector('.newsletter-form') || nlForm;
    nf.insertAdjacentHTML('beforeend', '<span class="cr-send" aria-hidden="true"><i></i><span>Enviar</span></span>');
  }
  var pay = R.querySelector('.cr-pay');
  function group(label, imgs) { if (!imgs.length) return; var g = document.createElement('div'); g.className = 'cr-pg'; g.innerHTML = '<span>' + label + '</span>'; imgs.forEach(function (im) { g.appendChild(im); }); pay.appendChild(g); }
  group('Meios de pagamento', payImgs); group('Meios de envio', shipImgs);
  pay.insertAdjacentHTML('beforeend', '<span class="cr-safe">' + I.lock + 'Site protegido com certificado SSL</span>');
  var lt = R.querySelector('.cr-lt');
  if (legal) lt.appendChild(legal);
  if (cnpj) { if (cnpjNode && cnpjNode !== legal) cnpjNode.style.display = 'none'; lt.insertAdjacentHTML('beforeend', '<span class="cr-cnpj">CNPJ <b>' + cnpj + '</b></span>'); }
  F.parentNode.insertBefore(R, F);
  if (slot) R.appendChild(slot);
  if (prev) prev.remove();

  /* acordeão dos menus no celular */
  [].forEach.call(R.querySelectorAll('.cr-c.acc .cr-h'), function (h) { h.addEventListener('click', function () { if (matchMedia('(max-width:767px)').matches) h.parentNode.classList.toggle('open'); }); });

  /* rastreio: abre direto o resultado no Rastreaê (Nuvem Envio) */
  var trk = R.querySelector('.cr-trk'), tf = trk.querySelector('form'), ti = tf.querySelector('input');
  tf.addEventListener('submit', function (e) {
    e.preventDefault();
    var code = ti.value.replace(/\s+/g, '').toUpperCase();
    if (code.length < 6) { trk.classList.remove('err'); void trk.offsetWidth; trk.classList.add('err'); ti.focus(); return; }
    trk.classList.remove('err');
    window.open('https://rastreae.com.br/resultado/' + encodeURIComponent(code), '_blank', 'noopener');
  });

  /* newsletter: o botão enche de dourado conforme o e-mail fica válido */
  if (nlForm) {
    var NL = R.querySelector('.cr-nl'), em = nlForm.querySelector('input[type=email]'), sb = NL.querySelector('.cr-send');
    if (em) {
      if (!em.placeholder || /cadastre/i.test(em.placeholder)) em.placeholder = 'Seu e-mail';
      var upd = function () { var v = em.value.trim(), p = 0; if (v) p = 15; if (/@/.test(v)) p = 50; if (/@[^@\s]+\.[^@\s]{2,}$/.test(v)) p = 100; sb.style.setProperty('--fill', p + '%'); NL.classList.toggle('full', p >= 100); NL.classList.toggle('hasv', !!v); };
      em.addEventListener('input', upd); upd();
    }
    var done = function () { var ok = NL.querySelector('.alert-success') || (nlBox && nlBox.querySelector('.alert-success')); if (ok) { NL.classList.add('done'); if (!NL.contains(ok)) NL.appendChild(ok); } };
    done(); new MutationObserver(done).observe(NL, { childList: true, subtree: true });
  }
})();
