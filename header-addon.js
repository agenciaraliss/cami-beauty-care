(function () {
  if (window.__cbcAdd) return; window.__cbcAdd = 1;
  var H = document.querySelector('.cbc-h'); if (!H) return;
  var native = document.querySelector('.js-head-main');
  var tree = window.__cbcTree || [];

  var css = `
/* ---- barra de anúncio nativa do painel, trazida pra dentro ---- */
.cbc-h .section-adbar{display:flex!important;justify-content:center;min-height:36px;padding:8px 16px!important;font-size:12px;letter-spacing:.06em;transition:margin .35s,opacity .3s}
.cbc-h .section-adbar a,.cbc-h .section-adbar .svg-icon-text{color:inherit}
/* ---- cabeçalho fixo com espaçador (encolher não pula a página) ---- */
.cbc-h{position:fixed!important;left:0;right:0;top:0}
.cbc-spacer{display:block}
.cbc-top,.cbc-brand img{transition:height .35s cubic-bezier(.2,.7,.2,1),width .35s cubic-bezier(.2,.7,.2,1)}
.cbc-h.cbc-mini{box-shadow:0 10px 30px -18px rgba(60,40,25,.35)}
.cbc-h.cbc-mini .section-adbar{margin-top:calc(var(--cbc-ad,36px) * -1);opacity:0;pointer-events:none}
.cbc-burger,.cbc-sbtn{display:none}
@media (min-width:768px){
  .cbc-h.cbc-mini .cbc-top{height:80px}
  .cbc-h.cbc-mini .cbc-brand img{width:64px;height:64px}
}
/* ---- gaveta ---- */
.cbc-dw-bg{position:fixed;inset:0;background:rgba(40,26,16,.38);opacity:0;visibility:hidden;transition:opacity .3s,visibility 0s .3s;z-index:20040}
.cbc-dw{position:fixed;top:0;left:0;bottom:0;width:min(88vw,380px);background:var(--header-background);color:var(--header-foreground);font-family:var(--body-font);z-index:20050;transform:translateX(-102%);transition:transform .4s cubic-bezier(.2,.7,.2,1);display:flex;flex-direction:column;box-shadow:20px 0 50px -30px rgba(40,26,16,.5)}
.cbc-dw *{box-sizing:border-box}
.cbc-dw a{color:inherit;text-decoration:none}
.cbc-dw svg{display:block;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}
html.cbc-dw-open .cbc-dw{transform:none}
html.cbc-dw-open .cbc-dw-bg{opacity:1;visibility:visible;transition:opacity .3s}
html.cbc-dw-open,html.cbc-dw-open body{overflow:hidden}
.cbc-dw-hd{display:flex;align-items:center;justify-content:space-between;padding:16px 18px;border-bottom:1px solid var(--header-foreground-opacity-10)}
.cbc-dw-hd img{width:54px;height:54px;object-fit:contain;border-radius:50%}
.cbc-dw-x{width:42px;height:42px;border-radius:50%;border:1px solid var(--header-foreground-opacity-20);background:none;color:inherit;display:flex;align-items:center;justify-content:center;padding:0}
.cbc-dw-x svg{width:18px;height:18px}
.cbc-dw-body{flex:1;overflow-y:auto;padding:8px 18px 24px;-webkit-overflow-scrolling:touch}
.cbc-dw-it{border-bottom:1px solid var(--header-foreground-opacity-10)}
.cbc-dw-row{display:flex;align-items:center;justify-content:space-between;min-height:56px}
.cbc-dw-row > a{flex:1;font-size:16px;font-weight:500;padding:16px 0}
.cbc-dw-tg{width:40px;height:40px;border-radius:50%;border:0;background:var(--header-foreground-opacity-10);color:inherit;display:flex;align-items:center;justify-content:center;padding:0;flex:none}
.cbc-dw-tg svg{width:14px;height:14px;transition:transform .3s}
.cbc-dw-it.open .cbc-dw-tg svg{transform:rotate(45deg)}
.cbc-dw-subs{display:grid;grid-template-rows:0fr;transition:grid-template-rows .35s cubic-bezier(.2,.7,.2,1)}
.cbc-dw-it.open .cbc-dw-subs{grid-template-rows:1fr}
.cbc-dw-subs > div{overflow:hidden}
.cbc-dw-subs a{display:flex;align-items:center;justify-content:space-between;padding:12px 0 12px 14px;font-size:15px;border-left:1px solid var(--header-foreground-opacity-20)}
.cbc-dw-subs a:last-child{margin-bottom:14px}
.cbc-dw-subs a.cbc-dw-all{font-weight:600;color:var(--accent-color)}
.cbc-dw-subs svg{width:14px;height:14px;opacity:.5}
.cbc-dw-ft{padding:14px 18px calc(14px + env(safe-area-inset-bottom));border-top:1px solid var(--header-foreground-opacity-10);display:grid;grid-template-columns:1fr 1fr;gap:10px}
.cbc-dw-ft a,.cbc-dw-ft button{display:flex;align-items:center;justify-content:center;gap:8px;height:46px;border-radius:999px;font:600 13.5px var(--body-font);border:1px solid var(--header-foreground-opacity-20);background:none;color:inherit}
.cbc-dw-ft button{background:var(--button-background);color:var(--button-foreground);border-color:transparent}
.cbc-dw-ft svg{width:19px;height:19px}

/* ---- ícones em bolinhas (DNA Phand) ---- */
.cbc-act{padding:4px 10px 4px 4px}
.cbc-bub{position:relative;width:44px;height:44px;border-radius:50%;background:var(--main-background);border:1px solid var(--header-foreground-opacity-10);display:flex;align-items:center;justify-content:center;flex:none;transition:background .3s,color .3s,border-color .3s}
.cbc-bub svg{width:21px!important;height:21px!important}
.cbc-act:hover{background:none}
.cbc-act:hover .cbc-bub{background:var(--header-foreground);color:var(--header-background);border-color:transparent}
.cbc-bub .cbc-badge{top:-3px;right:-4px;left:auto}
.cbc-dw-bg{-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}

/* ---------------- MOBILE ---------------- */
@media (max-width:767px){
  .cbc-wrap{padding:0 14px}
  .cbc-top{grid-template-columns:1fr auto 1fr;grid-template-areas:"l b r" "s s s";grid-template-rows:80px auto;gap:0 8px;height:auto!important}
  .cbc-burger{grid-area:l;justify-self:start;display:flex;align-items:center;justify-content:center;width:42px;height:42px;margin-left:-6px;border:0;background:none;color:inherit;padding:0}
  .cbc-burger svg{width:26px;height:26px}
  .cbc-brand{grid-area:b;justify-self:center}
  .cbc-brand img{width:66px;height:66px}
  .cbc-acts{grid-area:r;gap:0;margin-right:-6px}
  .cbc-act{padding:3px;gap:0}
  .cbc-bub{width:38px;height:38px}
  .cbc-bub svg{width:19px!important;height:19px!important}
  .cbc-act-txt,.cbc-sep{display:none}
  .cbc-sbtn{display:flex}
  .cbc-h:not(.cbc-mini) .cbc-sbtn{display:none}
  .cbc-search{grid-area:s;display:grid;grid-template-rows:1fr;transition:grid-template-rows .35s cubic-bezier(.2,.7,.2,1),opacity .3s;padding-bottom:12px}
  .cbc-search > *{min-height:0}
  .cbc-search .js-search-form{overflow:visible}
  .cbc-search input[name=q]{height:44px;font-size:16px!important;padding-left:18px!important}
  .cbc-search .js-search-input-submit{width:34px!important;height:34px!important}
  .cbc-h.cbc-mini:not(.cbc-sopen) .cbc-search{grid-template-rows:0fr;opacity:0;padding-bottom:0;pointer-events:none}
  .cbc-h.cbc-mini:not(.cbc-sopen) .cbc-search .js-search-form{overflow:hidden}
  .cbc-h:not(.cbc-mini) .cbc-sbtn,.cbc-h.cbc-sopen .cbc-sbtn{color:var(--accent-color)}
  .cbc-veil{display:none}
  /* mobile: menu só na gaveta (hambúrguer) */
  .cbc-nav{display:none!important}
  .cbc-search .js-empty-search{margin:0!important;bottom:auto!important;left:auto!important}
}
.cbc-search .js-empty-search{background:var(--header-foreground-opacity-10)!important;border-radius:50%!important;width:28px!important;height:28px!important;padding:0!important;display:flex!important;align-items:center;justify-content:center;right:50px!important;top:50%!important;transform:translateY(-50%)!important;margin:0!important;bottom:auto!important;left:auto!important}
.cbc-search .js-empty-search[style*="none"]{display:none!important}
.cbc-search .js-empty-search:before{position:static!important;width:11px!important;height:11px!important;margin:0!important;background:var(--header-foreground)!important;-webkit-mask-size:contain!important;mask-size:contain!important;-webkit-mask-position:center!important;mask-position:center!important;transform:none!important}
`;
  var st = document.createElement('style'); st.id = 'cbc-head-css2'; st.textContent = css; document.head.appendChild(st);

  var I = {
    burger: '<svg viewBox="0 0 26 26"><path d="M4 8h18M4 13h12M4 18h7"/><circle cx="20.5" cy="18" r="1.1" fill="currentColor" stroke="none"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 20 20"/><path d="M8 8.6a3 3 0 0 1 2.4-1.4"/></svg>',
    x: '<svg viewBox="0 0 18 18"><path d="M4 4l10 10M14 4 4 14"/></svg>',
    plus: '<svg viewBox="0 0 14 14"><path d="M7 2v10M2 7h10"/></svg>',
    arrow: '<svg viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4"/></svg>',
    user: '<svg viewBox="0 0 24 24"><path d="M12 3.5c-2.1 0-3.7 1.7-3.7 3.9S9.9 11.6 12 11.6s3.7-2 3.7-4.2S14.1 3.5 12 3.5Z"/><path d="M4.8 20.5c.7-3.6 3.6-6 7.2-6s6.5 2.4 7.2 6"/></svg>',
    bag: '<svg viewBox="0 0 24 24"><path d="M5.2 8.2h13.6l-1 11.1a1.8 1.8 0 0 1-1.8 1.7H8a1.8 1.8 0 0 1-1.8-1.7z"/><path d="M8.8 8.2V7a3.2 3.2 0 0 1 6.4 0v1.2"/><path d="M12 12.2c-.9 1.2-1.4 2-1.4 2.7a1.4 1.4 0 0 0 2.8 0c0-.7-.5-1.5-1.4-2.7Z"/></svg>'
  };
  var mq = matchMedia('(max-width:767px)');
  /* ícones dentro de bolinhas */
  function bubble(btn) { var svg = btn.querySelector(':scope > svg'); if (!svg) return; var b = document.createElement('span'); b.className = 'cbc-bub'; btn.insertBefore(b, svg); b.appendChild(svg); var bd = btn.querySelector(':scope > .cbc-badge'); if (bd) b.appendChild(bd); }
  [].forEach.call(H.querySelectorAll('.cbc-act'), bubble);
  var top = H.querySelector('.cbc-top');

  /* ---------- barra de anúncio: vem do painel; se existir (ou surgir), entra no topo ---------- */
  function pullAdbar() {
    var ad = native && native.querySelector('.section-adbar');
    if (ad && ad.parentNode !== H) { H.insertBefore(ad, H.firstChild); }
    var cur = H.querySelector(':scope > .section-adbar');
    if (cur) H.style.setProperty('--cbc-ad', cur.offsetHeight + 'px');
    measure();
  }
  if (native) new MutationObserver(pullAdbar).observe(native, { childList: true, subtree: true });

  /* ---------- espaçador: cabeçalho fixo sem empurrar a página ao encolher ---------- */
  var spacer = document.createElement('div'); spacer.className = 'cbc-spacer';
  H.parentNode.insertBefore(spacer, H.nextSibling);
  function measure() { if (!H.classList.contains('cbc-mini')) spacer.style.height = H.offsetHeight + 'px'; }
  new ResizeObserver(measure).observe(H);
  pullAdbar();

  /* ---------- encolhe ao rolar pra baixo, volta ao subir ---------- */
  var lastY = scrollY, ticking = false;
  function onScroll() {
    var y = scrollY, dy = y - lastY;
    if (y < 60) H.classList.remove('cbc-mini');
    else if (dy > 6 && y > 140) { H.classList.add('cbc-mini'); H.classList.remove('cbc-sopen'); }
    else if (dy < -10 && mq.matches) H.classList.remove('cbc-mini');
    if (Math.abs(dy) > 6) lastY = y;
    ticking = false;
  }
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

  /* ---------- botões mobile: menu e lupa ---------- */
  top.insertAdjacentHTML('afterbegin', '<button type="button" class="cbc-burger" aria-label="Abrir menu">' + I.burger + '</button>');
  var acts = H.querySelector('.cbc-acts');
  acts.insertAdjacentHTML('afterbegin', '<button type="button" class="cbc-act cbc-sbtn" aria-label="Buscar">' + I.search + '</button>');
  bubble(acts.querySelector('.cbc-sbtn'));
  H.querySelector('.cbc-sbtn').addEventListener('click', function () {
    var inp = H.querySelector('.cbc-search input[name=q]');
    if (H.classList.contains('cbc-mini')) H.classList.add('cbc-sopen');
    setTimeout(function () { inp && inp.focus(); }, 60);
  });

  /* ---------- placeholder da busca passeando pelas categorias do painel ---------- */
  var inp = H.querySelector('.cbc-search input[name=q]');
  var names = tree.map(function (t) { return t.name; }).filter(Boolean);
  if (inp && names.length) {
    var base = 'O que você procura?', k = 0, typing;
    function type(word) {
      var full = 'Buscar ' + word.toLowerCase(), i = 0; clearInterval(typing);
      typing = setInterval(function () { if (document.activeElement === inp || inp.value) { clearInterval(typing); inp.placeholder = base; return; } inp.placeholder = full.slice(0, ++i) + (i < full.length ? '' : '…'); if (i >= full.length) clearInterval(typing); }, 55);
    }
    setInterval(function () { if (document.activeElement === inp || inp.value) return; type(names[k++ % names.length]); }, 3200);
    inp.addEventListener('focus', function () { clearInterval(typing); inp.placeholder = base; });
  }

  /* ---------- gaveta mobile com a árvore completa do painel ---------- */
  var logo = H.querySelector('.cbc-brand').innerHTML;
  var accA = H.querySelector('.cbc-acc');
  var dwHTML = '<div class="cbc-dw-hd"><a href="/">' + logo + '</a><button type="button" class="cbc-dw-x" aria-label="Fechar menu">' + I.x + '</button></div><div class="cbc-dw-body">';
  [].forEach.call(H.querySelectorAll('.cbc-mi'), function (li) {
    var a = li.querySelector('.cbc-ml'), mega = li.querySelector('.cbc-mega');
    var name = a.textContent.trim();
    if (!mega) { dwHTML += '<div class="cbc-dw-it"><div class="cbc-dw-row"><a href="' + a.href + '">' + name + '</a></div></div>'; return; }
    var all = mega.querySelector('.cbc-mega-all');
    dwHTML += '<div class="cbc-dw-it"><div class="cbc-dw-row"><a href="' + all.href + '">' + name + '</a><button type="button" class="cbc-dw-tg" aria-label="Ver subcategorias de ' + name.replace(/"/g, '') + '">' + I.plus + '</button></div><div class="cbc-dw-subs"><div>' +
      '<a class="cbc-dw-all" href="' + all.href + '">' + all.textContent + I.arrow + '</a>' +
      [].map.call(mega.querySelectorAll('.cbc-col-h, .cbc-sl'), function (s) { return '<a href="' + s.href + '">' + s.textContent + I.arrow + '</a>'; }).join('') +
      '</div></div></div>';
  });
  dwHTML += '</div><div class="cbc-dw-ft"><a href="' + (accA ? accA.getAttribute('href') : '/account/login/') + '">' + I.user + (accA && /login/.test(accA.getAttribute('href')) ? 'Entrar' : 'Minha conta') + '</a><button type="button" class="cbc-dw-bag">' + I.bag + 'Sacola</button></div>';
  var dw = document.createElement('aside'); dw.className = 'cbc-dw'; dw.setAttribute('aria-label', 'Menu'); dw.innerHTML = dwHTML;
  var bg = document.createElement('div'); bg.className = 'cbc-dw-bg';
  document.body.appendChild(bg); document.body.appendChild(dw);
  function dwOpen() { document.documentElement.classList.add('cbc-dw-open'); }
  function dwClose() { document.documentElement.classList.remove('cbc-dw-open'); }
  H.querySelector('.cbc-burger').addEventListener('click', dwOpen);
  dw.querySelector('.cbc-dw-x').addEventListener('click', dwClose);
  bg.addEventListener('click', dwClose);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') dwClose(); });
  [].forEach.call(dw.querySelectorAll('.cbc-dw-tg'), function (b) { b.addEventListener('click', function () { b.closest('.cbc-dw-it').classList.toggle('open'); }); });
  dw.querySelector('.cbc-dw-bag').addEventListener('click', function () { dwClose(); H.querySelector('.cbc-bag').click(); });
})();
