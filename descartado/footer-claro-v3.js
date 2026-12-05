(function () {
  if (window.__cbcFoot3) return; window.__cbcFoot3 = 1;
  var F = document.querySelector('footer.js-footer'); if (!F) return;
  /* versões anteriores ao vivo: recolhe as peças nativas e remove */
  var prev = document.querySelector('.cbc-ft, .cbc-f');
  ['cbc-foot-css', 'cbc-foot2-css'].forEach(function (id) { var e = document.getElementById(id); if (e) e.remove(); });

  var WM = "data:image/svg+xml," + encodeURIComponent(window.__lariWM || '');
  var css = `
footer.js-footer{position:absolute!important;left:0;width:1px!important;height:1px!important;overflow:hidden!important;opacity:0!important;pointer-events:none!important}
.cx{position:relative;margin-top:90px;background:var(--main-background);color:var(--main-foreground);font-family:var(--body-font);-webkit-font-smoothing:antialiased;overflow:hidden}
.cx *{box-sizing:border-box}
.cx a{color:inherit;text-decoration:none}
.cx svg{display:block;fill:none;stroke:currentColor;stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round}
.cx:before{content:"";position:absolute;inset:0;background:radial-gradient(60% 50% at 50% 0%,color-mix(in srgb,var(--label-background) 14%,transparent),transparent 70%);pointer-events:none}
.cx-in{position:relative;max-width:1180px;margin:0 auto;padding:0 40px}
/* selo: logo pousada num fio dourado */
.cx-seal{display:flex;align-items:center;gap:28px;padding-top:0}
.cx-seal:before,.cx-seal:after{content:"";flex:1;height:1px;background:linear-gradient(90deg,transparent,var(--label-background))}
.cx-seal:after{background:linear-gradient(90deg,var(--label-background),transparent)}
.cx-seal a{flex:none;display:block;width:84px;height:84px;margin-top:-42px;border-radius:50%;background:var(--main-background);box-shadow:0 0 0 1px color-mix(in srgb,var(--label-background) 60%,transparent),0 0 0 7px var(--main-background),0 0 0 8px color-mix(in srgb,var(--label-background) 25%,transparent);transition:transform .6s cubic-bezier(.2,.7,.2,1)}
.cx-seal a:hover{transform:rotate(-8deg)}
.cx-seal img{width:100%;height:100%;object-fit:contain;border-radius:50%;padding:5px}
.cx-seal-n{display:flex;align-items:center;justify-content:center;height:100%;font-family:var(--heading-font);font-size:13px;text-align:center}

/* newsletter: uma linha e um frasco que enche */
.cx-nl{text-align:center;padding:46px 0 56px;max-width:600px;margin:0 auto}
.cx-nl-t{font-family:var(--heading-font);font-size:34px;font-weight:400;letter-spacing:-.01em;line-height:1.15;margin:0}
.cx-nl-s{font-size:14px;line-height:1.6;color:var(--main-foreground-opacity-60);margin:10px 0 30px}
.cx-nl form{margin:0!important;max-width:none!important;width:100%!important;padding:0!important;flex:none!important}
.cx-nl .newsletter-form{display:flex!important;align-items:center;margin:0!important;position:relative;border-bottom:1px solid var(--main-foreground-opacity-20)}
.cx-nl .newsletter-form:after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:1px;background:var(--label-background);transform:scaleX(0);transition:transform .6s cubic-bezier(.2,.7,.2,1)}
.cx-nl .newsletter-form:focus-within:after{transform:scaleX(1)}
.cx-nl .newsletter-form > [class*="col"]{padding:0!important;margin:0!important;max-width:none!important;position:static!important;flex:none}
.cx-nl .newsletter-form > [class*="col"]:first-child{flex:1}
.cx-nl .form-group{margin:0!important}
.cx-nl input[type=email]{width:100%!important;height:56px!important;border:0!important;border-radius:0!important;background:transparent!important;color:var(--main-foreground)!important;padding:0 64px 0 4px!important;font:400 16px var(--body-font)!important;box-shadow:none!important;outline:0}
.cx-nl input[type=email]::placeholder{color:var(--main-foreground-opacity-40)}
.cx-nl input[type=submit]{position:absolute!important;right:0;top:50%;width:46px!important;height:46px!important;margin-top:-23px;padding:0!important;border:0!important;border-radius:50%!important;background:transparent!important;color:transparent!important;font-size:0!important;cursor:pointer;z-index:3}
.cx-nl .winnie-pooh,.cx-nl [name=winnie-pooh]{position:absolute!important;left:-9999px!important;width:1px!important;height:1px!important}
.cx-flask{position:absolute;right:0;top:50%;width:46px;height:46px;margin-top:-23px;border-radius:50%;box-shadow:inset 0 0 0 1px var(--main-foreground-opacity-30);overflow:hidden;pointer-events:none;z-index:2;transition:box-shadow .4s,transform .3s}
.cx-flask i{position:absolute;left:-25%;right:-25%;bottom:0;height:var(--fill,0%);background:var(--label-background);transition:height .9s cubic-bezier(.3,1.1,.4,1)}
.cx-flask i:before,.cx-flask i:after{content:"";position:absolute;left:0;width:200%;height:14px;top:-7px;border-radius:40%;background:var(--label-background);animation:cxWave 3s linear infinite}
.cx-flask i:after{opacity:.5;animation-duration:4.6s;top:-9px}
@keyframes cxWave{from{transform:translateX(-50%) rotate(0)}to{transform:translateX(0) rotate(360deg)}}
.cx-flask svg{position:absolute;left:50%;top:50%;width:18px;height:18px;margin:-9px 0 0 -9px;color:var(--main-foreground);transition:color .4s,transform .4s}
.cx-nl.full .cx-flask{box-shadow:inset 0 0 0 1px var(--label-background)}
.cx-nl.full .cx-flask svg{color:var(--main-background)}
.cx-nl.full input[type=submit]:hover + .cx-flask,.cx-nl.full .newsletter-form:hover .cx-flask{transform:scale(1.06)}
.cx-nl .alert{margin:16px 0 0;border:0;border-radius:0;background:none;color:var(--accent-color);font-size:14px;font-family:var(--heading-font);font-style:italic}
.cx-nl.done .newsletter-form{display:none!important}
.cx-nl.done .cx-nl-s{display:none}

/* colunas */
.cx-grid{display:grid;grid-template-columns:repeat(var(--cols,3),1fr) 1.25fr;gap:48px;padding:48px 0;border-top:1px solid var(--main-foreground-opacity-10)}
.cx-c h4{font-family:var(--body-font);font-size:10.5px;font-weight:600;letter-spacing:.28em;text-transform:uppercase;color:var(--main-foreground-opacity-50);margin:0 0 22px;display:flex;align-items:center;justify-content:space-between}
.cx-c h4 svg{display:none}
.cx-c ul{list-style:none;margin:0;padding:0}
.cx-c li{margin:0 0 12px}
.cx-c li a{display:inline-flex;align-items:center;gap:0;font-size:14.5px;transition:color .3s,gap .35s}
.cx-c li a:before{content:"";width:0;height:1px;background:var(--label-background);transition:width .35s cubic-bezier(.2,.7,.2,1)}
.cx-c li a:hover{color:var(--accent-color);gap:10px}
.cx-c li a:hover:before{width:14px}
.cx-c li a.ico{gap:10px}
.cx-c li a.ico:before{display:none}
.cx-c li a svg{width:17px;height:17px;flex:none;color:var(--label-background)}
.cx-soc{display:flex;gap:8px;margin-top:20px}
.cx-soc a{width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 0 0 1px var(--main-foreground-opacity-20);transition:background .3s,color .3s,box-shadow .3s}
.cx-soc a:hover{background:var(--main-foreground);color:var(--main-background);box-shadow:none}
.cx-soc svg{width:16px;height:16px}
/* rastreio aberto */
.cx-trk p{font-size:13.5px;line-height:1.55;color:var(--main-foreground-opacity-60);margin:-8px 0 16px}
.cx-trk form{position:relative;margin:0;display:flex;align-items:center;border:1px solid var(--main-foreground-opacity-20);border-radius:999px;background:color-mix(in srgb,var(--main-background) 60%,#fff);transition:border-color .3s,box-shadow .3s}
.cx-trk form:focus-within{border-color:var(--label-background);box-shadow:0 0 0 4px color-mix(in srgb,var(--label-background) 18%,transparent)}
.cx-trk form > svg{width:18px;height:18px;margin-left:18px;color:var(--label-background);flex:none}
.cx-trk input{flex:1;min-width:0;height:50px;border:0;background:transparent;color:var(--main-foreground);padding:0 10px;font:500 13.5px var(--body-font);letter-spacing:.1em;text-transform:uppercase;outline:0}
.cx-trk input::placeholder{text-transform:none;letter-spacing:0;color:var(--main-foreground-opacity-40)}
.cx-trk button{flex:none;height:40px;margin-right:5px;padding:0 18px;border:0;border-radius:999px;background:var(--button-background);color:var(--button-foreground);font:600 12px var(--body-font);letter-spacing:.08em;text-transform:uppercase;cursor:pointer;transition:filter .25s}
.cx-trk button:hover{filter:brightness(1.12)}
.cx-trk.err form{border-color:var(--danger);animation:cxShake .4s}
@keyframes cxShake{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.cx-trk small{display:block;margin-top:12px;font-size:12.5px;color:var(--main-foreground-opacity-50)}
.cx-trk small a{color:var(--main-foreground);border-bottom:1px solid var(--label-background)}
/* pagamento e envio do painel */
.cx-pay{display:flex;align-items:center;justify-content:center;gap:14px 40px;flex-wrap:wrap;padding:26px 0;border-top:1px solid var(--main-foreground-opacity-10)}
.cx-pay-g{display:flex;align-items:center;gap:14px;flex-wrap:wrap;justify-content:center}
.cx-pay-g span{font-size:10.5px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;color:var(--main-foreground-opacity-50)}
.cx-pay-g div{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.cx-pay img{height:26px;width:auto;padding:4px 7px;border-radius:6px;background:#fff;box-shadow:0 0 0 1px var(--main-foreground-opacity-10);filter:grayscale(1) opacity(.7);transition:filter .35s}
.cx-pay img:hover{filter:none}
/* faixa final */
.cx-bot{display:flex;align-items:center;justify-content:space-between;gap:14px 30px;flex-wrap:wrap;padding:22px 0 28px;border-top:1px solid var(--main-foreground-opacity-10);font-size:12px;color:var(--main-foreground-opacity-60)}
.cx-legal{display:flex;align-items:center;gap:6px 20px;flex-wrap:wrap}
.cx .footer-legal{display:flex;align-items:center;gap:6px 18px;flex-wrap:wrap;margin:0;padding:0;background:none;color:inherit;font-size:inherit}
.cx .footer-legal *{color:inherit!important;margin:0!important}
.cx .footer-legal svg,.cx .footer-legal svg path{fill:currentColor!important;stroke:none!important}
.cx-cnpj b{font-weight:600;letter-spacing:.05em;color:var(--main-foreground)}
#lari-wm.vf-by{display:inline-flex;align-items:center;gap:10px;opacity:.65;transition:opacity .3s;font:500 10px/1 var(--body-font);letter-spacing:.22em;text-transform:uppercase;color:var(--main-foreground)!important}
#lari-wm.vf-by:hover{opacity:1}
#lari-wm .lw{display:block;width:55px;height:46px;background:currentColor;-webkit-mask:url("${WM}") center/contain no-repeat;mask:url("${WM}") center/contain no-repeat;transition:transform .4s}
#lari-wm:hover .lw{transform:translateY(-2px) rotate(-3deg)}
/* entrada suave ao chegar no rodapé */
.cx [data-in]{opacity:0;transform:translateY(14px);transition:opacity .8s,transform .8s cubic-bezier(.2,.7,.2,1)}
.cx.vis [data-in]{opacity:1;transform:none}
.cx.vis [data-in="2"]{transition-delay:.12s}.cx.vis [data-in="3"]{transition-delay:.24s}.cx.vis [data-in="4"]{transition-delay:.36s}

@media (max-width:1000px){
  .cx-grid{grid-template-columns:repeat(2,1fr)}
  .cx-trk{grid-column:1/-1}
}
@media (max-width:767px){
  .cx{margin-top:60px}
  .cx-in{padding:0 22px}
  .cx-seal{gap:18px}
  .cx-seal a{width:72px;height:72px;margin-top:-36px}
  .cx-nl{padding:34px 0 40px}
  .cx-nl-t{font-size:26px}
  .cx-nl-s{font-size:13.5px;margin-bottom:22px}
  .cx-grid{display:block;padding:8px 0 30px}
  .cx-c{border-bottom:1px solid var(--main-foreground-opacity-10)}
  .cx-c h4{margin:0;padding:20px 0;cursor:pointer}
  .cx-c h4 svg{display:block;width:13px;height:13px;color:var(--main-foreground);transition:transform .3s}
  .cx-c.open h4 svg{transform:rotate(45deg)}
  .cx-c .cx-acc{display:grid;grid-template-rows:0fr;transition:grid-template-rows .35s cubic-bezier(.2,.7,.2,1)}
  .cx-c.open .cx-acc{grid-template-rows:1fr}
  .cx-c .cx-acc > div{overflow:hidden}
  .cx-c.open .cx-acc > div{padding-bottom:16px}
  .cx-trk{border:0;padding-top:28px}
  .cx-trk h4{padding:0;margin:0 0 18px;cursor:default}
  .cx-trk h4 svg{display:none}
  .cx-trk input{font-size:16px}
  .cx-bot{flex-direction:column;text-align:center;padding:22px 0 calc(92px + env(safe-area-inset-bottom))}
  .cx-legal,.cx .footer-legal{justify-content:center}
}
.cx{overflow:visible;padding-top:58px}
.cx-seal a{margin-top:0}
.cx-seal{margin-top:-100px}
.cx-flask i{opacity:0;transition:height .9s cubic-bezier(.3,1.1,.4,1),opacity .3s}
.cx-nl.hasv .cx-flask i{opacity:1}
@media (max-width:767px){.cx{padding-top:48px}.cx-seal{margin-top:-84px}.cx-seal a{margin-top:0}}
.cx{background:linear-gradient(180deg,var(--main-background) 0%,var(--main-background) 38%,color-mix(in srgb,var(--main-background) 55%,var(--newsletter-background)) 100%)}
.cx-curves{position:absolute;left:-40px;right:-40px;top:250px;width:calc(100% + 80px);height:300px;color:var(--label-background);fill:none;stroke-width:1.1;pointer-events:none;z-index:0}
.cx-seal,.cx-nl,.cx-grid,.cx-pay,.cx-bot{position:relative;z-index:1}
.cx-nl{max-width:680px;padding:40px 0 64px}
.cx-nl-k{display:inline-flex;align-items:center;gap:14px;font-size:10.5px;font-weight:600;letter-spacing:.32em;text-transform:uppercase;color:var(--accent-color);margin:0 0 14px}
.cx-nl-k:before,.cx-nl-k:after{content:"";width:34px;height:1px;background:var(--label-background)}
.cx-nl-t{font-size:48px;line-height:1.05}
.cx-nl-s{font-size:15px;margin:12px 0 34px}
.cx-nl .newsletter-form{background:color-mix(in srgb,var(--main-background) 50%,#fff);border:1px solid color-mix(in srgb,var(--label-background) 45%,transparent);border-radius:999px;padding:6px 6px 6px 26px;box-shadow:0 18px 40px -26px rgba(74,48,32,.35)}
.cx-nl .newsletter-form:after{display:none}
.cx-nl .newsletter-form:focus-within{border-color:var(--label-background);box-shadow:0 0 0 5px color-mix(in srgb,var(--label-background) 16%,transparent),0 18px 40px -26px rgba(74,48,32,.35)}
.cx-nl input[type=email]{height:52px!important}
.cx-nl input[type=submit],.cx-flask{right:6px;width:52px!important;height:52px!important;margin-top:-26px}
.cx-flask{background:color-mix(in srgb,var(--main-background) 70%,#fff)}
.cx-grid{border:1px solid color-mix(in srgb,var(--label-background) 35%,transparent);border-radius:30px;padding:46px 50px;gap:0;background:color-mix(in srgb,var(--main-background) 45%,#fff);box-shadow:0 30px 60px -44px rgba(74,48,32,.4);overflow:hidden;margin-bottom:34px}
.cx-c{padding:0 34px}
.cx-c:first-child{padding-left:0}
.cx-c + .cx-c{border-left:1px solid color-mix(in srgb,var(--label-background) 30%,transparent)}
.cx-c h4{color:var(--accent-color)}
.cx-trk{padding-right:0}
.cx-trk h4{display:flex;align-items:center;gap:12px;justify-content:flex-start}
.cx-trk-ico{width:34px;height:34px;border-radius:50%;background:var(--label-background);color:#fff;display:flex;align-items:center;justify-content:center;flex:none}
.cx-trk-ico svg{width:17px;height:17px;display:block!important}
.cx-trk p{margin:0 0 16px}
.cx-trk button{padding:0 16px;font-size:11.5px}
.cx-trk form > svg{margin-left:16px}
.cx-ghost{position:absolute;right:-70px;bottom:-90px;width:300px;height:300px;object-fit:contain;opacity:.06;filter:grayscale(1);pointer-events:none}
.cx-pay{border-top:0;padding-top:0}
@media (min-width:1001px){.cx-grid{grid-template-columns:repeat(var(--cols,3),auto) minmax(330px,1fr)}.cx-c li a{white-space:nowrap}}
@media (max-width:1000px){.cx-c + .cx-c{border-left:0}.cx-c{padding:0}.cx-grid{gap:36px 40px}}
@media (max-width:767px){.cx-curves{height:220px;top:200px}.cx-nl-t{font-size:32px}.cx-nl .newsletter-form{padding-left:18px}.cx-grid{border-radius:22px;padding:6px 20px 24px;margin:0 0 26px}.cx-c{padding:0;border-left:0!important}.cx-trk{padding-top:24px}.cx-trk h4{justify-content:center}.cx-ghost{width:200px;height:200px;right:-50px;bottom:-60px}}
@media (prefers-reduced-motion:reduce){.cx [data-in]{opacity:1;transform:none;transition:none}.cx-flask i:before,.cx-flask i:after{animation:none}}
`;
  var st = document.createElement('style'); st.id = 'cx-css'; st.textContent = css; document.head.appendChild(st);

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
    box: '<svg viewBox="0 0 24 24"><path d="M3.8 7.6 12 3.5l8.2 4.1v8.8L12 20.5l-8.2-4.1z"/><path d="M3.8 7.6 12 11.7l8.2-4.1M12 11.7v8.8"/></svg>',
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
    return '<li><a' + (ico ? ' class="ico"' : '') + ' href="' + esc(h) + '"' + attrs + '>' + ico + '<span>' + esc(label) + '</span></a></li>';
  }
  var root = prev || F;

  /* ---------- tudo lido do painel ---------- */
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
  /* selos de pagamento e envio: aparecem sozinhos quando ativados no painel */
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
  var R = document.createElement('div'); R.className = 'cx';
  var socHTML = social.length ? '<div class="cx-soc">' + social.map(function (a) {
    var h = a.href, ico = /instagram/.test(h) ? I.ig : /facebook/.test(h) ? I.fb : /tiktok/.test(h) ? I.tt : /youtube/.test(h) ? I.yt : /pinterest/.test(h) ? I.pt : /wa\.me|whatsapp/.test(h) ? I.wa : I.link;
    return '<a href="' + esc(h) + '" target="_blank" rel="noopener" aria-label="' + esc(a.getAttribute('aria-label') || a.hostname.replace('www.', '').split('.')[0]) + '">' + ico + '</a>';
  }).join('') + '</div>' : '';
  R.innerHTML = '<div class="cx-in">' +
    '<svg class="cx-curves" viewBox="0 0 1440 420" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="cxg" x1="0" x2="1"><stop offset="0" stop-color="currentColor" stop-opacity="0"/><stop offset=".35" stop-color="currentColor" stop-opacity=".9"/><stop offset=".65" stop-color="currentColor" stop-opacity=".9"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><path d="M-20 300C260 210 470 120 760 170s520 140 700 40" stroke="url(#cxg)"/><path d="M-20 330C300 250 500 160 780 205s500 120 680 30" stroke="url(#cxg)" opacity=".55"/><path d="M-20 360C320 300 540 220 800 250s480 90 660 20" stroke="url(#cxg)" opacity=".3"/></svg>' +
    '<div class="cx-seal" data-in="1"><a href="/" aria-label="' + esc(storeName) + '">' + (logoSrc ? '<img src="' + esc(logoSrc) + '" alt="' + esc(storeName) + '">' : '<span class="cx-seal-n">' + esc(storeName) + '</span>') + '</a></div>' +
    (nlForm ? '<div class="cx-nl" data-in="2"><p class="cx-nl-k">' + esc(storeName) + '</p><h3 class="cx-nl-t">' + esc(nlT ? nlT.textContent.trim() : '') + '</h3>' + (nlS ? '<p class="cx-nl-s">' + esc(nlS.textContent.trim()) + '</p>' : '') + '<div class="cx-nl-f"></div></div>' : '') +
    '<div class="cx-grid" data-in="3">' +
      cols.map(function (c, i) { return '<div class="cx-c"><h4>' + esc(c.title) + I.plus + '</h4><div class="cx-acc"><div><ul>' + [].map.call(c.links, item).join('') + '</ul>' + (i === cols.length - 1 ? socHTML : '') + '</div></div></div>'; }).join('') +
      '<div class="cx-c cx-trk"><h4><span class="cx-trk-ico"><svg viewBox="0 0 24 24"><path d="M2.8 6.5h11v9.5h-11z"/><path d="M13.8 9.5h4l3.4 3.6V16h-7.4"/><circle cx="7" cy="17.3" r="1.8"/><circle cx="17.4" cy="17.3" r="1.8"/></svg></span>Rastreie seu pedido</h4><p>Cole o código que chegou no seu e-mail e acompanhe a entrega.</p>' +
        '<form novalidate>' + I.box + '<input type="text" autocomplete="off" spellcheck="false" placeholder="Código de rastreio" aria-label="Código de rastreio"><button type="submit">Rastrear</button></form>' +
        '<small>Não tem o código? <a href="/account/orders/">Ver meus pedidos</a></small></div>' +
      (logoSrc ? '<img class="cx-ghost" src="' + esc(logoSrc) + '" alt="" aria-hidden="true">' : '') +
    '</div>' +
    '<div class="cx-pay" data-in="4"></div>' +
    '<div class="cx-bot"><div class="cx-legal"></div><a id="lari-wm" class="vf-by" href="https://wa.me/message/IGGSZJCTRU67K1" target="_blank" rel="noopener" aria-label="Criado por Sites com a Lari - falar no WhatsApp"><span>Criado por</span><span class="lw"></span></a></div>' +
  '</div>';
  R.querySelector('.cx-grid').style.setProperty('--cols', cols.length || 1);

  if (nlForm) {
    var box = R.querySelector('.cx-nl-f'); box.appendChild(nlForm);
    var nf = nlForm.querySelector('.newsletter-form') || nlForm;
    nf.insertAdjacentHTML('beforeend', '<span class="cx-flask" aria-hidden="true"><i></i>' + I.arrow + '</span>');
  }
  var pay = R.querySelector('.cx-pay');
  function group(label, imgs) { if (!imgs.length) return; var g = document.createElement('div'); g.className = 'cx-pay-g'; g.innerHTML = '<span>' + label + '</span><div></div>'; imgs.forEach(function (im) { g.lastChild.appendChild(im); }); pay.appendChild(g); }
  group('Pagamento', payImgs); group('Envio', shipImgs);
  if (!pay.children.length) pay.remove();
  var lg = R.querySelector('.cx-legal');
  if (legal) lg.appendChild(legal);
  if (cnpj) { if (cnpjNode && cnpjNode !== legal) cnpjNode.style.display = 'none'; lg.insertAdjacentHTML('beforeend', '<span class="cx-cnpj">CNPJ <b>' + cnpj + '</b></span>'); }
  F.parentNode.insertBefore(R, F);
  if (slot) R.appendChild(slot);
  if (prev) prev.remove();

  /* aparece suave quando chega no rodapé */
  if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { R.classList.add('vis'); io.disconnect(); } }, { threshold: .12 }); io.observe(R); } else R.classList.add('vis');

  /* acordeão no celular */
  [].forEach.call(R.querySelectorAll('.cx-c:not(.cx-trk) h4'), function (h) { h.addEventListener('click', function () { if (matchMedia('(max-width:767px)').matches) h.parentNode.classList.toggle('open'); }); });

  /* rastreio: abre direto o resultado no Rastreaê (Nuvem Envio) */
  var trk = R.querySelector('.cx-trk'), tf = trk.querySelector('form'), ti = tf.querySelector('input');
  tf.addEventListener('submit', function (e) {
    e.preventDefault();
    var code = ti.value.replace(/\s+/g, '').toUpperCase();
    if (code.length < 6) { trk.classList.remove('err'); void trk.offsetWidth; trk.classList.add('err'); ti.focus(); return; }
    trk.classList.remove('err');
    window.open('https://rastreae.com.br/resultado/' + encodeURIComponent(code), '_blank', 'noopener');
  });

  /* newsletter: o frasco enche conforme o e-mail fica válido; ao enviar, vira check */
  if (nlForm) {
    var NL = R.querySelector('.cx-nl'), em = nlForm.querySelector('input[type=email]'), fl = NL.querySelector('.cx-flask');
    if (em) {
      if (!em.placeholder || /cadastre/i.test(em.placeholder)) em.placeholder = 'Seu melhor e-mail';
      var upd = function () {
        var v = em.value.trim(), p = 0;
        if (v) p = 12; if (/@/.test(v)) p = 45; if (/@[^@\s]+\.[^@\s]{2,}$/.test(v)) p = 120;
        fl.style.setProperty('--fill', p + '%'); NL.classList.toggle('full', p >= 100); NL.classList.toggle('hasv', !!v);
      };
      em.addEventListener('input', upd); upd();
    }
    function done() { var ok = NL.querySelector('.alert-success') || (nlBox && nlBox.querySelector('.alert-success')); if (ok) { NL.classList.add('done'); if (!NL.contains(ok)) NL.appendChild(ok); } }
    done(); new MutationObserver(done).observe(NL, { childList: true, subtree: true });
    nlForm.addEventListener('submit', function () { if (em && em.checkValidity()) { fl.querySelector('svg').outerHTML = I.check; } });
  }
})();
