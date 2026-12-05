(function () {
  if (window.__cbcFoot8) return; window.__cbcFoot8 = 1;
  var F = document.querySelector('footer.js-footer'); if (!F) return;
  var prev = document.querySelector('.cf, .cr, .cp, .cx, .cbc-ft, .cbc-f');
  ['cf-css', 'cr-css', 'cp-css', 'cx-css', 'cbc-foot-css', 'cbc-foot2-css'].forEach(function (id) { var e = document.getElementById(id); if (e) e.remove(); });
  var WM = "data:image/svg+xml," + encodeURIComponent(window.__lariWM || '');
  var css = `
footer.js-footer{position:absolute!important;left:0;width:1px!important;height:1px!important;overflow:hidden!important;opacity:0!important;pointer-events:none!important}
.cf{--ink:var(--main-foreground);--paper:var(--main-background);--dk:var(--footer-background);--lt:var(--footer-foreground);--gold:var(--label-background);--acc:var(--accent-color);--tint:color-mix(in srgb,var(--main-background) 50%,var(--nav-desktop-background));margin-top:88px;font-family:var(--body-font);-webkit-font-smoothing:antialiased;color:var(--ink)}
.cf *{box-sizing:border-box}
.cf a{color:inherit;text-decoration:none}
.cf svg{display:block;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.cf-in{max-width:1280px;margin:0 auto;padding:0 40px}
.cf-k{display:inline-flex;align-items:center;gap:8px;margin:0;font:700 11px/1 var(--body-font);letter-spacing:.18em;text-transform:uppercase}

/* ---------- 1. newsletter vitrine ---------- */
.cf-nl{position:relative;z-index:2;margin-bottom:-120px}
.cf-hero{position:relative;overflow:hidden;display:grid;grid-template-columns:1.15fr .85fr;align-items:center;gap:40px;min-height:340px;padding:56px 64px;border-radius:28px;color:var(--lt);
  background:radial-gradient(55% 90% at 78% 30%,color-mix(in srgb,var(--gold) 42%,transparent),transparent 70%),radial-gradient(35% 70% at 8% 110%,color-mix(in srgb,var(--gold) 22%,transparent),transparent 70%),linear-gradient(135deg,color-mix(in srgb,var(--dk) 88%,#000),var(--dk));
  box-shadow:0 50px 90px -50px color-mix(in srgb,var(--dk) 90%,transparent)}
.cf-hero:before{content:"";position:absolute;inset:10px;border-radius:20px;border:1px solid color-mix(in srgb,var(--gold) 28%,transparent);pointer-events:none}
.cf-hero .cf-k{padding:8px 14px;border-radius:999px;background:var(--gold);color:var(--dk)}
.cf-nl-t{font-family:var(--heading-font);font-size:44px;font-weight:500;line-height:1.08;letter-spacing:-.015em;margin:18px 0 12px;color:var(--lt);max-width:15ch}
.cf-nl-s{font-size:15px;line-height:1.6;margin:0 0 26px;color:color-mix(in srgb,var(--lt) 78%,transparent);max-width:44ch}
.cf-nl-f{width:min(480px,100%)}
.cf-nl form{margin:0!important;padding:0!important;width:100%!important;max-width:none!important}
.cf-nl .newsletter-form{display:flex!important;flex-wrap:nowrap!important;align-items:center;gap:6px;margin:0!important;padding:6px!important;border-radius:999px;background:var(--paper);box-shadow:0 18px 40px -18px rgba(0,0,0,.45);transition:box-shadow .2s}
.cf-nl .newsletter-form:focus-within{box-shadow:0 0 0 4px color-mix(in srgb,var(--gold) 45%,transparent),0 18px 40px -18px rgba(0,0,0,.45)}
.cf-nl .newsletter-form > [class*="col"]{padding:0!important;margin:0!important;max-width:none!important;width:auto!important;flex:0 0 auto!important;position:static!important}
.cf-nl .newsletter-form > [class*="col"]:first-child{flex:1 1 auto!important;min-width:0!important;display:flex;align-items:center}
.cf-nl .newsletter-form > [class*="col"]:first-child:before{content:"";flex:none;width:18px;height:18px;margin-left:16px;background:var(--ink);opacity:.55;-webkit-mask:var(--mi) center/contain no-repeat;mask:var(--mi) center/contain no-repeat}
.cf-nl .form-group{margin:0!important;flex:1;min-width:0}
.cf-nl input[type=email]{width:100%!important;height:48px!important;border:0!important;border-radius:999px!important;background:transparent!important;color:var(--ink)!important;padding:0 14px 0 10px!important;font:400 14px var(--body-font)!important;box-shadow:none!important;outline:0}
.cf-nl input[type=email]::placeholder{color:color-mix(in srgb,var(--ink) 50%,transparent)}
.cf-nl input[type=submit]{height:48px!important;padding:0 28px!important;border:0!important;border-radius:999px!important;background:var(--dk)!important;color:var(--lt)!important;font:700 12px var(--body-font)!important;letter-spacing:.12em;text-transform:uppercase;text-decoration:none!important;cursor:pointer;transition:filter .2s}
.cf-nl input[type=submit]:hover{filter:brightness(1.25)}
.cf-nl .winnie-pooh,.cf-nl [name=winnie-pooh]{position:absolute!important;left:-9999px!important;width:1px!important;height:1px!important}
.cf-nl .alert{margin:14px 0 0;border:0;border-radius:14px;background:color-mix(in srgb,var(--lt) 12%,transparent);color:var(--lt);font-size:14px;padding:14px 18px;max-width:480px}
.cf-nl.done .newsletter-form{display:none!important}
.cf-perks{display:flex;flex-wrap:wrap;gap:8px 20px;margin:18px 0 0;padding:0;list-style:none;font-size:12.5px;color:color-mix(in srgb,var(--lt) 80%,transparent)}
.cf-perks li{display:flex;align-items:center;gap:7px}
.cf-perks svg{width:15px;height:15px;color:var(--gold)}
.cf-emb{position:relative;justify-self:center;width:230px;aspect-ratio:1;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--paper);
  box-shadow:0 0 0 14px color-mix(in srgb,var(--gold) 16%,transparent),0 0 0 34px color-mix(in srgb,var(--gold) 8%,transparent),0 0 0 58px color-mix(in srgb,var(--gold) 4%,transparent),0 30px 80px -10px color-mix(in srgb,var(--gold) 55%,transparent)}
.cf-emb img{width:82%;height:82%;object-fit:contain;border-radius:50%}
.cf-emb b{font-family:var(--heading-font);font-size:26px;color:var(--ink);text-align:center;padding:20px}

/* ---------- 2. corpo claro com onda ---------- */
.cf-wave{display:block;width:100%;height:70px;color:var(--tint)}
.cf-wave path{fill:currentColor;stroke:none}
.cf-main{background:var(--tint);padding-top:120px}
.cf-grid{display:grid;grid-template-columns:minmax(220px,1.1fr) repeat(var(--cols,3),minmax(0,.8fr)) minmax(300px,1.35fr);gap:44px;padding:40px 0 48px}
.cf-h{font:700 11.5px/1.2 var(--body-font);letter-spacing:.16em;text-transform:uppercase;color:var(--acc);margin:0 0 18px;display:flex;align-items:center;justify-content:space-between}
.cf-h svg{display:none}
.cf-c ul{list-style:none;margin:0;padding:0}
.cf-c li{margin:0}
.cf-c li a{display:inline-flex;align-items:center;padding:6px 0;font-size:14.5px;font-weight:500;line-height:1.45;color:var(--ink);transition:color .2s}
.cf-c li a:hover{color:var(--acc);text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px}
.cf-brand > a{display:inline-block;margin-bottom:22px}
.cf-brand > a img{width:96px;height:96px;object-fit:contain;border-radius:50%;background:var(--paper);display:block;box-shadow:0 0 0 1px color-mix(in srgb,var(--ink) 10%,transparent),0 14px 30px -16px color-mix(in srgb,var(--ink) 60%,transparent)}
.cf-brand > a b{font-family:var(--heading-font);font-size:24px}
.cf-soc{display:flex;gap:10px;margin-bottom:26px}
.cf-soc a{width:42px;height:42px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--paper);box-shadow:0 0 0 1px color-mix(in srgb,var(--ink) 12%,transparent);transition:background .2s,color .2s,transform .2s}
.cf-soc a:hover{background:var(--dk);color:var(--lt);transform:translateY(-2px)}
.cf-soc svg{width:18px;height:18px}
.cf-mini{font:700 10.5px/1 var(--body-font);letter-spacing:.16em;text-transform:uppercase;color:color-mix(in srgb,var(--ink) 55%,transparent);margin:0 0 12px}
.cf-seal-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.cf-seal-row .footer-logo{height:44px;display:flex!important;align-items:center;margin:0!important;padding:0 12px!important;border-radius:10px;background:#fff;box-shadow:0 0 0 1px color-mix(in srgb,var(--ink) 8%,transparent)}
.cf-seal-row img{height:28px!important;width:auto!important;max-width:none!important;max-height:none!important;display:block}

/* atendimento: cards */
.cf-at{display:flex;flex-direction:column;gap:10px}
.cf-card{display:flex;align-items:center;gap:14px;padding:12px 16px 12px 12px;border-radius:14px;background:color-mix(in srgb,var(--paper) 45%,#fff);box-shadow:0 0 0 1px color-mix(in srgb,var(--ink) 8%,transparent),0 10px 24px -18px color-mix(in srgb,var(--ink) 50%,transparent);transition:transform .2s,box-shadow .2s;min-width:0}
a.cf-card:hover{transform:translateY(-2px);box-shadow:0 0 0 1px color-mix(in srgb,var(--ink) 14%,transparent),0 16px 30px -18px color-mix(in srgb,var(--ink) 60%,transparent)}
.cf-ic{flex:none;width:40px;height:40px;border-radius:11px;display:flex;align-items:center;justify-content:center;background:var(--dk);color:var(--lt)}
.cf-ic svg{width:19px;height:19px}
.cf-card small{display:block;font:700 10px/1 var(--body-font);letter-spacing:.14em;text-transform:uppercase;color:color-mix(in srgb,var(--ink) 55%,transparent);margin-bottom:5px}
.cf-card span{display:block;font-size:14.5px;font-weight:600;color:var(--ink);overflow-wrap:anywhere;line-height:1.3}
.cf-card > div{min-width:0;flex:1}
.cf-trk{flex-direction:column;align-items:stretch;gap:12px;padding:14px}
.cf-trk-h{display:flex;align-items:center;gap:14px}
.cf-trk form{display:flex;align-items:center;gap:6px;margin:0;padding:4px;border-radius:999px;background:var(--paper);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ink) 14%,transparent);transition:box-shadow .2s}
.cf-trk form:focus-within{box-shadow:inset 0 0 0 1px var(--ink),0 0 0 3px color-mix(in srgb,var(--gold) 35%,transparent)}
.cf-trk input{flex:1;min-width:0;height:38px;border:0;background:transparent;color:var(--ink);padding:0 14px;font:600 13px var(--body-font);letter-spacing:.06em;text-transform:uppercase;outline:0}
.cf-trk input::placeholder{text-transform:none;letter-spacing:0;font-weight:400;color:color-mix(in srgb,var(--ink) 50%,transparent)}
.cf-trk button{flex:none;height:38px;padding:0 18px;border:0;border-radius:999px;background:var(--dk);color:var(--lt);font:700 11px var(--body-font);letter-spacing:.12em;text-transform:uppercase;cursor:pointer;transition:filter .2s}
.cf-trk button:hover{filter:brightness(1.25)}
.cf-trk.err form{box-shadow:inset 0 0 0 1px var(--danger)}
.cf-pay{margin-top:22px}
.cf-logos{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px}
.cf-logos img{height:36px!important;width:auto!important;padding:6px 10px!important;border-radius:8px;background:#fff;box-shadow:0 0 0 1px color-mix(in srgb,var(--ink) 8%,transparent);object-fit:contain}

/* ---------- 3. legal ---------- */
.cf-legal .cf-in{display:flex;align-items:center;justify-content:space-between;gap:12px 24px;flex-wrap:wrap;padding-top:20px;padding-bottom:22px;border-top:1px solid color-mix(in srgb,var(--ink) 12%,transparent);font-size:12px}
.cf-legal{background:var(--tint)}
.cf-lt{display:flex;align-items:center;gap:6px 18px;flex-wrap:wrap;color:color-mix(in srgb,var(--ink) 70%,transparent)}
.cf .footer-legal{display:flex;align-items:center;gap:6px 18px;flex-wrap:wrap;margin:0;padding:0;background:none;color:inherit;font-size:inherit;width:auto!important;max-width:none!important}
.cf .footer-legal,.cf .footer-legal *{padding-left:0!important;padding-right:0!important}
.cf .footer-legal *{color:inherit!important;margin:0!important}
.cf .footer-legal svg,.cf .footer-legal svg path{fill:currentColor!important;stroke:none!important}
.cf-cnpj b{font-weight:600;color:var(--ink)}
.cf-rt{display:flex;align-items:center;gap:20px}
#lari-wm.vf-by{display:inline-flex;align-items:center;gap:9px;opacity:.75;transition:opacity .2s;font:600 9.5px/1 var(--body-font);letter-spacing:.2em;text-transform:uppercase;color:var(--ink)!important}
#lari-wm.vf-by:hover{opacity:1}
#lari-wm .lw{display:block;width:44px;height:36px;background:currentColor;-webkit-mask:url("${WM}") center/contain no-repeat;mask:url("${WM}") center/contain no-repeat}

@media (max-width:1100px){
  .cf-hero{padding:48px 44px}
  .cf-nl-t{font-size:38px}
  .cf-emb{width:190px}
  .cf-grid{grid-template-columns:repeat(3,1fr)}
  .cf-brand{grid-column:1/-1}
  .cf-at-c{grid-column:1/-1}
}
@media (max-width:767px){
  .cf{margin-top:56px}
  .cf-in{padding:0 16px}
  .cf-nl{margin-bottom:-90px}
  .cf-hero{grid-template-columns:1fr;gap:0;padding:34px 24px 30px;border-radius:22px;min-height:0;text-align:left}
  .cf-hero:before{inset:7px;border-radius:16px}
  .cf-emb{display:none}
  .cf-nl-t{font-size:31px;margin:16px 0 10px}
  .cf-nl-s{font-size:14px;margin-bottom:20px}
  .cf-nl input[type=email]{font-size:16px!important}
  .cf-nl input[type=submit]{padding:0 20px!important}
  .cf-nl .newsletter-form > [class*="col"]:first-child:before{margin-left:12px}
  .cf-perks{gap:8px 14px}
  .cf-wave{height:40px}
  .cf-main{padding-top:90px}
  .cf-main .cf-in{padding:0 20px}
  .cf-grid{display:block;padding:24px 0 12px}
  .cf-brand{display:flex;flex-wrap:wrap;align-items:center;gap:14px 20px;margin-bottom:24px}
  .cf-brand > a{margin:0}
  .cf-brand > a img{width:76px;height:76px}
  .cf-soc{margin:0}
  .cf-brand .cf-seals{flex-basis:100%}
  .cf-c.acc{border-top:1px solid color-mix(in srgb,var(--ink) 12%,transparent)}
  .cf-c.acc .cf-h{margin:0;padding:19px 0;cursor:pointer}
  .cf-c.acc .cf-h svg{display:block;width:13px;height:13px;transition:transform .25s}
  .cf-c.acc.open .cf-h svg{transform:rotate(45deg)}
  .cf-acc{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s ease}
  .cf-c.acc.open .cf-acc{grid-template-rows:1fr}
  .cf-acc > ul{overflow:hidden}
  .cf-c.acc.open .cf-acc > ul{padding-bottom:14px}
  .cf-at-c{border-top:1px solid color-mix(in srgb,var(--ink) 12%,transparent);padding-top:22px;margin-top:0}
  .cf-trk input{font-size:16px}
  .cf-legal .cf-in{flex-direction:column;align-items:flex-start;padding:20px 20px calc(84px + env(safe-area-inset-bottom))}
  .cf-rt{flex-wrap:wrap}
}

.cf-emb{display:none!important}
.cf-hero{grid-template-columns:1fr minmax(360px,480px);min-height:0;padding:52px 64px;gap:28px 64px}
.cf-hero > div{display:contents}
.cf-hero .cf-k{grid-column:1;align-self:end;justify-self:start}
.cf-nl-t{grid-column:1;margin:0;font-size:40px;max-width:16ch;align-self:start}
.cf-nl-s{grid-column:1}
.cf-nl-f{grid-column:2;grid-row:1 / span 2;align-self:center;width:100%}
.cf-perks{grid-column:2;margin:0;align-self:start}
.cf-nl-f{align-self:end}
@media (max-width:900px){.cf-hero{grid-template-columns:1fr;padding:34px 24px 30px;gap:0}.cf-hero > *{grid-column:1!important;grid-row:auto!important}.cf-nl-t{margin:16px 0 20px;font-size:31px}.cf-perks{margin-top:16px}}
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
  var root = prev || F;

  /* ---------- dados do painel ---------- */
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
  var mi = "url(\"data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m4.5 7 7.5 6 7.5-6"/></svg>') + "\")";
  var R = document.createElement('div'); R.className = 'cf';
  R.style.setProperty('--mi', mi);
  R.innerHTML =
    (nlForm ? '<section class="cf-nl"><div class="cf-in"><div class="cf-hero"><div>' +
      '<p class="cf-k">Newsletter</p>' +
      (function () { var t = nlT ? nlT.textContent.trim() : '', s = nlS ? nlS.textContent.trim() : ''; if (/^newsletter$/i.test(t) && s) { t = s; s = ''; } return '<p class="cf-nl-t">' + esc(t) + '</p>' + (s ? '<p class="cf-nl-s">' + esc(s) + '</p>' : ''); })() +
      '<div class="cf-nl-f"></div>' +
      '<ul class="cf-perks"><li>' + I.check + 'Ofertas exclusivas</li><li>' + I.check + 'Lançamentos em primeira mão</li><li>' + I.check + 'Sem spam</li></ul>' +
      '</div><div class="cf-emb" aria-hidden="true">' + (logoSrc ? '<img src="' + esc(logoSrc) + '" alt="">' : '<b>' + esc(storeName) + '</b>') + '</div></div></div></section>' : '') +
    '<svg class="cf-wave" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 48C240 14 480 6 720 26s480 40 720 8V70H0Z"/></svg>' +
    '<section class="cf-main"><div class="cf-in"><div class="cf-grid">' +
      '<div class="cf-c cf-brand"><a href="/" aria-label="' + esc(storeName) + '">' + (logoSrc ? '<img src="' + esc(logoSrc) + '" alt="' + esc(storeName) + '">' : '<b>' + esc(storeName) + '</b>') + '</a></div>' +
      menuCols.map(function (c) { return col(c.title, c.links.map(link).join('')); }).join('') +
      col('Minha conta', account) +
      '<div class="cf-c cf-at-c"><p class="cf-h">' + esc(contactCol && contactCol.title ? contactCol.title : 'Atendimento') + '</p><div class="cf-at">' +
        (contactCol ? contactCol.links.map(card).join('') : '') +
        '<div class="cf-card cf-trk"><div class="cf-trk-h"><i class="cf-ic">' + I.truck + '</i><div><small>Rastreio</small><span>Acompanhe seu pedido</span></div></div>' +
          '<form novalidate><input type="text" autocomplete="off" spellcheck="false" placeholder="Código de rastreio" aria-label="Código de rastreio"><button type="submit">Rastrear</button></form></div>' +
      '</div><div class="cf-pay"></div></div>' +
    '</div></div></section>' +
    '<section class="cf-legal"><div class="cf-in"><div class="cf-lt"></div><div class="cf-rt"><a id="lari-wm" class="vf-by" href="https://wa.me/message/IGGSZJCTRU67K1" target="_blank" rel="noopener" aria-label="Criado por Sites com a Lari - falar no WhatsApp"><span>Criado por</span><span class="lw"></span></a></div></div></section>';
  R.querySelector('.cf-grid').style.setProperty('--cols', menuCols.length + 1);

  var brand = R.querySelector('.cf-brand');
  if (social.length) brand.insertAdjacentHTML('beforeend', '<div class="cf-soc">' + social.map(function (a) {
    var h = a.href, ico = /instagram/.test(h) ? I.ig : /facebook/.test(h) ? I.fb : /tiktok/.test(h) ? I.tt : /youtube/.test(h) ? I.yt : /pinterest/.test(h) ? I.pt : /wa\.me|whatsapp/.test(h) ? I.wa : I.link;
    return '<a href="' + esc(h) + '" target="_blank" rel="noopener" aria-label="' + esc(a.getAttribute('aria-label') || a.hostname.replace('www.', '').split('.')[0]) + '">' + ico + '</a>';
  }).join('') + '</div>');
  if (seals.length) {
    var sg = document.createElement('div'); sg.className = 'cf-seals'; sg.innerHTML = '<p class="cf-mini">Site seguro</p><div class="cf-seal-row"></div>';
    seals.forEach(function (sl) { [].forEach.call(sl.querySelectorAll('img'), function (im) { var ds = im.getAttribute('data-src'); if (ds) im.src = ds; im.classList.remove('lazyload'); }); sg.lastChild.appendChild(sl); });
    brand.appendChild(sg);
  }
  var pay = R.querySelector('.cf-pay');
  payGroups.forEach(function (g) { var d = document.createElement('div'); d.innerHTML = '<p class="cf-mini">' + esc(g.label) + '</p><div class="cf-logos"></div>'; g.imgs.forEach(function (im) { d.lastChild.appendChild(im); }); pay.appendChild(d); });
  if (!payGroups.length) pay.remove();

  if (nlForm) {
    [].forEach.call(nlForm.querySelectorAll('.cp-btn, .cx-flask, .cr-send'), function (e) { e.remove(); });
    var sub = nlForm.querySelector('input[type=submit]'); if (sub && /enviar/i.test(sub.value)) sub.value = 'Quero receber';
    R.querySelector('.cf-nl-f').appendChild(nlForm);
    var em0 = nlForm.querySelector('input[type=email]'); if (em0) em0.placeholder = 'Seu melhor e-mail';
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
