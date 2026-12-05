(function () {
  if (window.__cbcFoot10) return; window.__cbcFoot10 = 1;
  var F = document.querySelector('footer.js-footer'); if (!F) return;
  var prev = document.querySelector('.cf, .cr, .cp, .cx, .cbc-ft, .cbc-f');
  ['cf-css', 'cr-css', 'cp-css', 'cx-css', 'cbc-foot-css', 'cbc-foot2-css'].forEach(function (id) { var e = document.getElementById(id); if (e) e.remove(); });
  var WM = "data:image/svg+xml," + encodeURIComponent(window.__lariWM || '');
  /* paleta da marca: off-white #F5EFE8, bege rosado #E8D3C0, bege nude #C9AD95, caramelo #A97C50, marrom #6B4A32, dourado #D4A75C, rosé #B5898B
     (off-white, bege rosado, marrom e dourado vêm das cores do painel) */
  var css = `
footer.js-footer{position:absolute!important;left:0;width:1px!important;height:1px!important;overflow:hidden!important;opacity:0!important;pointer-events:none!important}
.cf{--ow:var(--main-background);--br:var(--nav-desktop-background);--ink:var(--main-foreground);--gold:var(--label-background);--nude:color-mix(in srgb,var(--br) 75%,var(--ink));--cara:color-mix(in srgb,var(--accent-color) 70%,var(--gold));--rose:#B5898B;--gl:color-mix(in srgb,var(--gold) 45%,#fff);--gd:color-mix(in srgb,var(--gold) 75%,var(--ink));
  --goldg:linear-gradient(90deg,transparent,var(--gd) 18%,var(--gold) 38%,var(--gl) 50%,var(--gold) 62%,var(--gd) 82%,transparent);
  position:relative;overflow:hidden;margin-top:96px;color:var(--ink);font-family:var(--body-font);-webkit-font-smoothing:antialiased;
  background:linear-gradient(180deg,var(--ow) 0%,color-mix(in srgb,var(--ow) 45%,var(--br)) 55%,var(--br) 100%)}
.cf *{box-sizing:border-box}
.cf a{color:inherit;text-decoration:none}
.cf svg{display:block;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.cf-in{position:relative;z-index:1;max-width:1280px;margin:0 auto;padding:0 40px}
/* curvas douradas (mesmo gesto da arte da marca) */
.cf-sw{position:absolute;pointer-events:none;z-index:0;width:720px;height:300px}
.cf-sw path{fill:none;stroke-linecap:round}
.cf-sw-l{left:-120px;bottom:40px}
.cf-sw-r{right:-160px;top:40px;transform:scaleX(-1) rotate(180deg)}
/* florão: fio dourado + flor no centro */
.cf-orn{display:flex;align-items:center;justify-content:center;gap:14px;margin:0 auto;width:min(420px,80%)}
.cf-orn:before,.cf-orn:after{content:"";flex:1;height:1px;background:linear-gradient(90deg,transparent,var(--gold))}
.cf-orn:after{background:linear-gradient(90deg,var(--gold),transparent)}
.cf-orn svg{width:16px;height:16px;flex:none;color:var(--gold);fill:currentColor;stroke:none}
.cf-topline{height:1px;background:var(--goldg)}

/* 1. newsletter centralizada */
.cf-nl{text-align:center;padding:72px 0 60px;max-width:720px;margin:0 auto}
.cf-k{display:inline-block;margin:0 0 14px;font:600 11px/1 var(--body-font);letter-spacing:.24em;text-transform:uppercase;color:var(--cara)}
.cf-nl-t{font-family:var(--heading-font);font-size:40px;font-weight:500;line-height:1.15;letter-spacing:-.01em;margin:0 0 18px;color:var(--ink)}
.cf-nl-s{font-size:15px;line-height:1.6;margin:16px 0 0;color:color-mix(in srgb,var(--ink) 75%,transparent)}
.cf-nl-f{width:min(520px,100%);margin:28px auto 0}
.cf-nl form{margin:0!important;padding:0!important;width:100%!important;max-width:none!important}
.cf-nl .newsletter-form{display:flex!important;flex-wrap:nowrap!important;align-items:center;gap:6px;margin:0!important;padding:6px!important;border-radius:999px;background:#fff;box-shadow:0 0 0 1px color-mix(in srgb,var(--nude) 60%,transparent),0 18px 36px -24px color-mix(in srgb,var(--ink) 60%,transparent);transition:box-shadow .25s}
.cf-nl .newsletter-form:focus-within{box-shadow:0 0 0 1px var(--gold),0 0 0 5px color-mix(in srgb,var(--gold) 22%,transparent),0 18px 36px -24px color-mix(in srgb,var(--ink) 60%,transparent)}
.cf-nl .newsletter-form > [class*="col"]{padding:0!important;margin:0!important;max-width:none!important;width:auto!important;flex:0 0 auto!important;position:static!important}
.cf-nl .newsletter-form > [class*="col"]:first-child{flex:1 1 auto!important;min-width:0!important}
.cf-nl .form-group{margin:0!important}
.cf-nl input[type=email]{width:100%!important;height:48px!important;border:0!important;border-radius:999px!important;background:transparent!important;color:var(--ink)!important;padding:0 20px!important;font:400 15px var(--body-font)!important;box-shadow:none!important;outline:0;text-align:left}
.cf-nl input[type=email]::placeholder{color:color-mix(in srgb,var(--ink) 48%,transparent)}
.cf-nl input[type=submit]{height:48px!important;padding:0 30px!important;border:0!important;border-radius:999px!important;background:var(--ink)!important;color:var(--ow)!important;font:600 12px var(--body-font)!important;letter-spacing:.16em;text-transform:uppercase;text-decoration:none!important;cursor:pointer;transition:background .25s}
.cf-nl input[type=submit]:hover{background:var(--cara)!important}
.cf-nl .winnie-pooh,.cf-nl [name=winnie-pooh]{position:absolute!important;left:-9999px!important;width:1px!important;height:1px!important}
.cf-nl .alert{margin:16px auto 0;border:0;border-radius:14px;background:#fff;color:var(--ink);font-size:14px;padding:14px 18px;max-width:520px}
.cf-nl.done .newsletter-form{display:none!important}
.cf-perks{display:flex;justify-content:center;flex-wrap:wrap;gap:6px 22px;margin:18px 0 0;padding:0;list-style:none;font-size:12.5px;color:color-mix(in srgb,var(--ink) 72%,transparent)}
.cf-perks li{display:flex;align-items:center;gap:8px}
.cf-perks li:before{content:"";width:5px;height:5px;border-radius:50%;background:var(--rose)}

/* 2. colunas */
.cf-grid{display:grid;grid-template-columns:minmax(250px,1.25fr) repeat(var(--cols,3),minmax(0,1fr)) minmax(290px,1.3fr);gap:44px;padding:52px 0 44px;border-top:1px solid color-mix(in srgb,var(--nude) 55%,transparent)}
.cf-h{position:relative;font:500 19px/1.2 var(--heading-font);color:var(--ink);margin:0 0 22px;padding-bottom:12px;display:flex;align-items:center;justify-content:space-between}
.cf-h:after{content:"";position:absolute;left:0;bottom:0;width:28px;height:1px;background:linear-gradient(90deg,var(--gd),var(--gold),var(--gl))}
.cf-h svg{display:none}
.cf-c ul{list-style:none;margin:0;padding:0}
.cf-c li a{display:inline-block;padding:6px 0;font-size:14.5px;line-height:1.4;color:color-mix(in srgb,var(--ink) 80%,transparent);transition:color .25s}
.cf-c li a:hover{color:var(--cara)}
.cf-ct{list-style:none;margin:0 0 22px;padding:0}
.cf-ct a{display:flex;align-items:center;gap:12px;padding:6px 0;font-size:14.5px;color:var(--ink);transition:color .25s}
.cf-ct a:hover{color:var(--cara)}
.cf-ct i{flex:none;width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#fff;color:var(--rose);box-shadow:0 0 0 1px color-mix(in srgb,var(--rose) 30%,transparent)}
.cf-ct svg{width:17px;height:17px}
.cf-soc{display:flex;gap:10px;flex-wrap:wrap}
.cf-soc a{width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:transparent;color:var(--ink);box-shadow:0 0 0 1px color-mix(in srgb,var(--nude) 80%,transparent);transition:background .25s,color .25s,box-shadow .25s}
.cf-soc a:hover{background:var(--rose);color:#fff;box-shadow:0 0 0 1px var(--rose)}
.cf-soc svg{width:18px;height:18px}
.cf-trk p.cf-tx{font-size:14px;line-height:1.55;margin:-6px 0 14px;color:color-mix(in srgb,var(--ink) 70%,transparent)}
.cf-trk form{display:flex;align-items:center;gap:6px;margin:0;padding:5px;border-radius:999px;background:#fff;box-shadow:0 0 0 1px color-mix(in srgb,var(--nude) 60%,transparent);transition:box-shadow .25s}
.cf-trk form:focus-within{box-shadow:0 0 0 1px var(--gold),0 0 0 4px color-mix(in srgb,var(--gold) 22%,transparent)}
.cf-trk input{flex:1;min-width:0;height:40px;border:0;background:transparent;color:var(--ink);padding:0 16px;font:600 13px var(--body-font);letter-spacing:.08em;text-transform:uppercase;outline:0}
.cf-trk input::placeholder{text-transform:none;letter-spacing:0;font-weight:400;color:color-mix(in srgb,var(--ink) 48%,transparent)}
.cf-trk button{flex:none;height:40px;padding:0 20px;border:0;border-radius:999px;background:var(--ink);color:var(--ow);font:600 11px var(--body-font);letter-spacing:.14em;text-transform:uppercase;cursor:pointer;transition:background .25s}
.cf-trk button:hover{background:var(--cara)}
.cf-trk.err form{box-shadow:0 0 0 1px var(--danger)}
.cf-trk small{display:block;margin-top:12px;font-size:12.5px;color:color-mix(in srgb,var(--ink) 65%,transparent)}
.cf-trk small a{color:var(--ink);text-decoration:underline;text-underline-offset:3px}

/* 3. confiança */
.cf-tr{display:flex;align-items:center;justify-content:space-between;gap:20px 40px;flex-wrap:wrap;padding:24px 0;border-top:1px solid color-mix(in srgb,var(--nude) 55%,transparent)}
.cf-tg{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.cf-tg > span{font:600 10.5px/1.3 var(--body-font);letter-spacing:.2em;text-transform:uppercase;color:var(--cara)}
.cf-logos{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.cf-logos img{height:30px!important;width:auto!important;padding:4px 8px!important;border-radius:6px;background:#fff;box-shadow:0 0 0 1px color-mix(in srgb,var(--nude) 45%,transparent);object-fit:contain}
.cf-seal-row{display:flex;align-items:center;gap:8px}
.cf-seal-row .footer-logo{height:38px;display:flex!important;align-items:center;margin:0!important;padding:0 10px!important;border-radius:6px;background:#fff;box-shadow:0 0 0 1px color-mix(in srgb,var(--nude) 45%,transparent)}
.cf-seal-row img{height:26px!important;width:auto!important;max-width:none!important;max-height:none!important;display:block}

/* 4. legal */
.cf-legal{position:relative;z-index:1}
.cf-legal .cf-in{display:flex;align-items:center;justify-content:space-between;gap:10px 24px;flex-wrap:wrap;padding-top:18px;padding-bottom:20px;font-size:12px}
.cf-legal:before{content:"";display:block;height:1px;background:var(--goldg);opacity:.9}
.cf-lt{display:flex;align-items:center;gap:6px 18px;flex-wrap:wrap;color:color-mix(in srgb,var(--ink) 72%,transparent)}
.cf .footer-legal{display:flex;align-items:center;gap:6px 18px;flex-wrap:wrap;margin:0;padding:0;background:none;color:inherit;font-size:inherit;width:auto!important;max-width:none!important}
.cf .footer-legal,.cf .footer-legal *{padding-left:0!important;padding-right:0!important}
.cf .footer-legal .row{display:flex!important;flex-wrap:wrap;align-items:center;gap:6px 22px}
.cf .footer-legal .row > *{flex:0 0 auto!important;width:auto!important;max-width:none!important}
.cf .footer-legal *{color:inherit!important;margin:0!important}
.cf .footer-legal svg,.cf .footer-legal svg path{fill:currentColor!important;stroke:none!important}
.cf-cnpj b{font-weight:600;color:var(--ink)}
#lari-wm.vf-by{display:inline-flex;align-items:center;gap:9px;opacity:.8;transition:opacity .2s;font:600 9.5px/1 var(--body-font);letter-spacing:.2em;text-transform:uppercase;color:var(--ink)!important}
#lari-wm.vf-by:hover{opacity:1}
#lari-wm .lw{display:block;width:44px;height:36px;background:currentColor;-webkit-mask:url("${WM}") center/contain no-repeat;mask:url("${WM}") center/contain no-repeat}

@media (max-width:1100px){
  .cf-grid{grid-template-columns:repeat(3,1fr)}
  .cf-at-c,.cf-trk{grid-column:span 3}
}
@media (max-width:767px){
  .cf{margin-top:56px}
  .cf-in{padding:0 20px}
  .cf-sw{width:420px;height:180px}
  .cf-sw-r{display:none}
  .cf-nl{padding:52px 0 44px}
  .cf-nl-t{font-size:29px}
  .cf-nl input[type=email]{font-size:16px!important;padding:0 14px!important}
  .cf-nl input[type=submit]{padding:0 20px!important}
  .cf-perks{gap:6px 16px}
  .cf-grid{display:block;padding:32px 0 8px}
  .cf-at-c{margin-bottom:26px}
  .cf-c.acc{border-top:1px solid color-mix(in srgb,var(--nude) 55%,transparent)}
  .cf-c.acc .cf-h{margin:0;padding:18px 0;cursor:pointer}
  .cf-c.acc .cf-h:after{display:none}
  .cf-c.acc .cf-h svg{display:block;width:13px;height:13px;color:var(--cara);transition:transform .25s}
  .cf-c.acc.open .cf-h svg{transform:rotate(45deg)}
  .cf-acc{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s ease}
  .cf-c.acc.open .cf-acc{grid-template-rows:1fr}
  .cf-acc > ul{overflow:hidden}
  .cf-c.acc.open .cf-acc > ul{padding-bottom:14px}
  .cf-trk{border-top:1px solid color-mix(in srgb,var(--nude) 55%,transparent);padding:24px 0 26px}
  .cf-trk input{font-size:16px}
  .cf-tr{flex-direction:column;align-items:flex-start;gap:18px}
  .cf-tg{flex-direction:column;align-items:flex-start;gap:10px}
  .cf-legal .cf-in{flex-direction:column;align-items:flex-start;padding:20px 20px calc(84px + env(safe-area-inset-bottom))}
}
.cf-nl input[type=submit]{overflow:hidden}

.cf .cf-ct a{display:flex!important;align-items:center;gap:12px;padding:5px 0;color:var(--ink)}
.cf .cf-ct a:hover{color:var(--cara)}

/* v10.1: ícones e tamanhos padronizados */
.cf .cf-ct{margin:0}
.cf .cf-ct li + li{margin-top:4px}
.cf .cf-ct i{width:38px;height:38px;background:#fff;color:var(--ink);box-shadow:0 0 0 1px var(--nude);transition:background .25s,color .25s,box-shadow .25s}
.cf .cf-ct svg{width:18px;height:18px}
.cf .cf-ct a:hover i{background:var(--rose);color:#fff;box-shadow:0 0 0 1px var(--rose)}
.cf .cf-ct-soc{margin-top:4px}
.cf-logos img{height:34px!important;padding:5px 9px!important}
.cf-seal-row .footer-logo{height:34px!important;padding:0 9px!important}
.cf-seal-row img{height:24px!important}
.cf-tr{gap:18px 36px}
/* links: fio dourado que corre no hover */
.cf .cf-c ul:not(.cf-ct) li a{background:linear-gradient(90deg,var(--gold),var(--gl)) no-repeat 0 100%/0 1px;transition:color .25s,background-size .35s ease}
.cf .cf-c ul:not(.cf-ct) li a:hover{background-size:100% 1px;color:var(--ink)}
.cf-trk small a{text-decoration:none;background:linear-gradient(90deg,var(--gold),var(--gl)) no-repeat 0 100%/100% 1px}
/* voltar ao topo */
.cf-rt{display:flex;align-items:center;gap:28px}
.cf-up{display:inline-flex;align-items:center;gap:10px;padding:0;border:0;background:none;cursor:pointer;font:600 9.5px/1 var(--body-font);letter-spacing:.2em;text-transform:uppercase;color:var(--ink);opacity:.8;transition:opacity .2s}
.cf-up svg{width:30px;height:30px;padding:7px;border-radius:50%;box-shadow:0 0 0 1px var(--nude);background:#fff;transition:transform .3s,background .25s,color .25s}
.cf-up:hover{opacity:1}
.cf-up:hover svg{transform:translateY(-3px);background:var(--rose);color:#fff}
/* entrada suave */
.cf-rv{opacity:0;transform:translateY(14px);transition:opacity .7s ease,transform .7s cubic-bezier(.2,.7,.2,1)}
.cf-rv.in{opacity:1;transform:none}
@media (max-width:767px){.cf-rt{width:100%;justify-content:space-between}.cf-up span{display:none}}

/* v10.2: acabamento */
.cf .cf-ct a{gap:14px;padding:6px 0}
.cf .cf-ct span{display:flex;flex-direction:column;gap:3px;line-height:1.25}
.cf .cf-ct small{font:600 9.5px/1 var(--body-font);letter-spacing:.18em;text-transform:uppercase;color:var(--cara)}
.cf-perks li:before{display:none}
.cf-perks svg{width:11px;height:11px;color:var(--gold);fill:currentColor;stroke:none}
.cf-nl .newsletter-form > [class*="col"]:first-child{display:flex;align-items:center}
.cf-nl .newsletter-form > [class*="col"]:first-child:before{content:"";flex:none;width:18px;height:18px;margin-left:18px;background:var(--cara);-webkit-mask:var(--mi) center/contain no-repeat;mask:var(--mi) center/contain no-repeat}
.cf-nl .form-group{flex:1;min-width:0}
.cf-nl input[type=email]{padding:0 16px 0 12px!important}
.cf-tr{display:grid;grid-template-columns:auto auto auto;justify-content:space-between;align-items:center}
.cf-tr > .cf-tg + .cf-tg{padding-left:36px;border-left:1px solid color-mix(in srgb,var(--nude) 70%,transparent)}
.cf-topline{position:relative;overflow:hidden}
.cf-topline:after{content:"";position:absolute;top:0;bottom:0;width:180px;left:-200px;background:linear-gradient(90deg,transparent,#fff,transparent);opacity:.9;animation:cfShine 7s ease-in-out infinite}
@keyframes cfShine{0%{left:-200px}55%,100%{left:calc(100% + 20px)}}
@media (prefers-reduced-motion:reduce){.cf-topline:after{animation:none;display:none}}
@media (max-width:1100px){.cf-tr{grid-template-columns:1fr;justify-content:start;gap:16px}.cf-tr > .cf-tg + .cf-tg{padding-left:0;border-left:0}}
@media (max-width:767px){.cf-nl .newsletter-form > [class*="col"]:first-child:before{margin-left:14px}}

@media (min-width:1101px){.cf-tr{grid-template-columns:1fr auto auto;gap:0 36px}}@media (min-width:1300px){.cf-tr > .cf-tg{flex-wrap:nowrap}.cf-tr .cf-logos{flex-wrap:nowrap}}
`;
  var st = document.createElement('style'); st.id = 'cf-css'; st.textContent = css; document.head.appendChild(st);
  var I = {
    wa: '<svg viewBox="0 0 24 24"><path d="M12 3.6a8.4 8.4 0 0 0-7.2 12.7L3.6 20.4l4.2-1.1A8.4 8.4 0 1 0 12 3.6Z"/><path fill="currentColor" stroke="none" d="M9.1 7.9c.3-.3.8-.3 1 .1l.8 1.8c.1.3.1.6-.2.8l-.6.6c.6 1.2 1.6 2.2 2.8 2.8l.6-.6c.2-.3.5-.3.8-.2l1.8.8c.4.2.4.7.1 1-.8.9-2 1.2-3.1.8a8 8 0 0 1-4.9-4.9c-.4-1.1-.1-2.3.9-3Z"/></svg>',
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
  I.arrow = '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  I.up = '<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
  var FLOR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c.9 3.6 2.4 5.1 6 6-3.6.9-5.1 2.4-6 6-.9-3.6-2.4-5.1-6-6 3.6-.9 5.1-2.4 6-6Z"/><path d="M12 14.5c.5 2 1.3 2.8 3.3 3.3-2 .5-2.8 1.3-3.3 3.3-.5-2-1.3-2.8-3.3-3.3 2-.5 2.8-1.3 3.3-3.3Z" opacity=".55"/></svg>';
  var SWOOSH = function (cls) { return '<svg class="cf-sw ' + cls + '" viewBox="0 0 720 300" aria-hidden="true"><defs><linearGradient id="cfg' + cls + '" x1="0" x2="1"><stop offset="0" stop-color="#D4A75C" stop-opacity="0"/><stop offset=".35" stop-color="#C9973F"/><stop offset=".6" stop-color="#F3DDA6"/><stop offset="1" stop-color="#D4A75C" stop-opacity="0"/></linearGradient></defs><path d="M0 250C180 150 380 140 720 200" stroke="url(#cfg' + cls + ')" stroke-width="2.2"/><path d="M0 285C220 190 420 185 720 240" stroke="url(#cfg' + cls + ')" stroke-width="1" opacity=".7"/></svg>'; };
  function contact(a) {
    var h = a.href || '', t = a.textContent.replace(/\s+/g, ' ').trim(), ico = I.link, val = t, ext = '', lab = 'Contato';
    if (/wa\.me|whatsapp/.test(h)) { ico = I.wa; lab = 'WhatsApp'; if (/^\+?\d[\d\s()-]{7,}$/.test(t)) val = fmtPhone(t); ext = ' target="_blank" rel="noopener"'; }
    else if (/^tel:/.test(h)) { ico = I.tel; lab = 'Telefone'; val = fmtPhone(t) || t; }
    else if (/^mailto:/.test(h)) { ico = I.mail; lab = 'E-mail'; val = t.toLowerCase(); }
    else if (/maps\.|goo\.gl\/maps|maps\.app/.test(h)) { ico = I.pin; lab = 'Endereço'; ext = ' target="_blank" rel="noopener"'; }
    return '<li><a href="' + esc(h) + '"' + ext + '><i>' + ico + '</i><span><small>' + lab + '</small>' + esc(val) + '</span></a></li>';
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
  var nt = nlT ? nlT.textContent.trim() : '', ns = nlS ? nlS.textContent.trim() : '';
  if (/^newsletter$/i.test(nt) && ns) { nt = ns; ns = ''; }
  var socHtml = social.length ? '<ul class="cf-ct cf-ct-soc">' + social.map(function (a) {
    var h = a.href, ico = /instagram/.test(h) ? I.ig : /facebook/.test(h) ? I.fb : /tiktok/.test(h) ? I.tt : /youtube/.test(h) ? I.yt : /pinterest/.test(h) ? I.pt : /wa\.me|whatsapp/.test(h) ? I.wa : I.link;
    var seg = (a.pathname || '').split('/').filter(Boolean)[0] || '', net = a.hostname.replace('www.', '').split('.')[0];
    var lab = seg && !/^(p|reel|watch|channel|user)$/.test(seg) ? '@' + seg.replace(/^@/, '') : net.charAt(0).toUpperCase() + net.slice(1);
    return '<li><a href="' + esc(h) + '" target="_blank" rel="noopener" aria-label="' + esc(net) + '"><i>' + ico + '</i><span><small>' + esc(net.charAt(0).toUpperCase() + net.slice(1)) + '</small>' + esc(lab) + '</span></a></li>';
  }).join('') + '</ul>' : '';
  var R = document.createElement('div'); R.className = 'cf';
  R.style.setProperty('--mi', "url(\"data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m4.5 7 7.5 6 7.5-6"/></svg>') + "\")");
  R.innerHTML =
    '<div class="cf-topline"></div>' + SWOOSH('cf-sw-l') + SWOOSH('cf-sw-r') +
    '<div class="cf-in">' +
      (nlForm ? '<section class="cf-nl"><p class="cf-k">Newsletter</p><p class="cf-nl-t">' + esc(nt) + '</p><div class="cf-orn">' + FLOR + '</div>' + (ns ? '<p class="cf-nl-s">' + esc(ns) + '</p>' : '') +
        '<div class="cf-nl-f"></div><ul class="cf-perks"><li>' + FLOR + 'Ofertas exclusivas</li><li>' + FLOR + 'Lançamentos em primeira mão</li><li>' + FLOR + 'Sem spam</li></ul></section>' : '') +
      '<div class="cf-grid">' +
        '<div class="cf-c cf-at-c"><p class="cf-h">' + esc(contactCol && contactCol.title ? contactCol.title : 'Atendimento') + '</p>' + (contactCol ? '<ul class="cf-ct">' + contactCol.links.map(contact).join('') + '</ul>' : '') + socHtml + '</div>' +
        menuCols.map(function (c) { return col(c.title, c.links.map(link).join('')); }).join('') +
        col('Minha conta', account) +
        '<div class="cf-c cf-trk"><p class="cf-h">Rastreie seu pedido</p><p class="cf-tx">Digite o código enviado para o seu e-mail.</p>' +
          '<form novalidate><input type="text" autocomplete="off" spellcheck="false" placeholder="Código de rastreio" aria-label="Código de rastreio"><button type="submit">Rastrear</button></form>' +
          '<small>Tem cadastro? <a href="/account/orders/">Veja seus pedidos</a></small></div>' +
      '</div>' +
      '<div class="cf-tr"></div>' +
    '</div>' +
    '<section class="cf-legal"><div class="cf-in"><div class="cf-lt"></div><div class="cf-rt"><button type="button" class="cf-up" aria-label="Voltar ao topo"><span>Voltar ao topo</span>' + I.up + '</button><a id="lari-wm" class="vf-by" href="https://wa.me/message/IGGSZJCTRU67K1" target="_blank" rel="noopener" aria-label="Criado por Sites com a Lari - falar no WhatsApp"><span>Criado por</span><span class="lw"></span></a></div></div></section>';
  R.querySelector('.cf-grid').style.setProperty('--cols', menuCols.length + 1);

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
    [].forEach.call(nlForm.querySelectorAll('.cf-line'), function (e) { e.classList.remove('cf-line'); });
    var sub = nlForm.querySelector('input[type=submit]'); if (sub && /enviar/i.test(sub.value)) sub.value = 'Assinar';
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
  R.querySelector('.cf-up').addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var rv = [].slice.call(R.querySelectorAll('.cf-nl, .cf-grid > *, .cf-tr'));
    rv.forEach(function (e, k) { e.classList.add('cf-rv'); e.style.transitionDelay = (k % 6) * 60 + 'ms'; });
    var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(function (e) { io.observe(e); });
  }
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
