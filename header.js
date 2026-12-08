(function () {
  if (window.__cbcHead) return; window.__cbcHead = 1;

  /* ---------- CSS (cores e fontes vindas do painel via variáveis do tema) ---------- */
  var css = `
.js-head-main{position:absolute!important;top:0;left:0;width:1px!important;height:1px!important;overflow:hidden!important;opacity:0!important;pointer-events:none!important}
.cbc-h{position:sticky;top:0;z-index:1040;background:var(--header-background);color:var(--header-foreground);font-family:var(--body-font);-webkit-font-smoothing:antialiased}
.cbc-h *{box-sizing:border-box}
.cbc-h a{color:inherit;text-decoration:none}
.cbc-h svg{display:block;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}
.cbc-wrap{max-width:1280px;margin:0 auto;padding:0 40px}
.cbc-top{display:grid;grid-template-columns:1fr min(580px,42vw) 1fr;align-items:center;gap:32px;height:112px}
.cbc-brand{display:flex;align-items:center;gap:14px;justify-self:start;min-width:0}
.cbc-brand img{width:96px;height:96px;object-fit:contain;border-radius:50%;flex:none}
.cbc-brand-name{font-family:var(--heading-font);font-size:19px;font-weight:600;letter-spacing:.01em;line-height:1.1;white-space:nowrap}
.cbc-brand-name small{display:block;font-family:var(--body-font);font-size:10.5px;font-weight:500;letter-spacing:.28em;text-transform:uppercase;opacity:.6;margin-top:5px}
.cbc-search{position:relative;width:100%}
.cbc-search .js-search-form{margin:0;max-width:none!important;width:100%!important}
.cbc-search .js-search-input-submit{-webkit-mask:none!important;mask:none!important;top:5px!important;right:5px!important;bottom:auto!important;left:auto!important;margin:0!important}
.cbc-search .js-search-input-submit:before,.cbc-search .js-search-input-submit:after{display:none!important}
.cbc-search .js-empty-search{right:52px!important;top:50%!important;transform:translateY(-50%)!important;background:var(--header-foreground-opacity-50)!important}
.cbc-search .form-group{position:relative;margin:0}
/* iPhone: o tema Recife põe .form-control-ios (width 133% + scale .75) nos campos; desfaz e usa 16px pra não dar zoom */
.cbc-h input.form-control-ios,.cf input.form-control-ios,.cbc-gd input.form-control-ios,.js-product-container input.form-control-ios,.contact-page input.form-control-ios,.account-page input.form-control-ios,.cbc-404 input.form-control-ios{transform:none!important;-webkit-transform:none!important;width:100%!important;max-width:100%!important;font-size:16px!important;padding-top:0!important;padding-bottom:0!important;line-height:1.25!important;min-height:0!important;margin-top:0!important;margin-bottom:0!important;transform-origin:center!important;vertical-align:middle}
/* iPhone: texto do campo sempre no meio da moldura */
.cf-nl input[type=email],.cf-trk input,.cbc-sh2-trk input,.cbc-404 input,.product-shipping-calculator input{-webkit-appearance:none!important;appearance:none!important;padding-top:0!important;padding-bottom:0!important;line-height:1.25!important;box-sizing:border-box!important}
.cf-nl form,.cf-trk form{align-items:center!important}
@media (max-width:767px){.cbc-search input[name=q],.cf-trk input{font-size:16px!important}}
.cbc-search input.js-search-input,.cbc-search input[name=q]{width:100%;height:48px;border-radius:999px;border:1px solid var(--header-foreground-opacity-20)!important;background:var(--main-background)!important;color:var(--header-foreground)!important;padding:0 60px 0 24px!important;font:400 14px var(--body-font)!important;box-shadow:none!important;outline:0;transition:border-color .25s,box-shadow .25s}
.cbc-search input[name=q]::placeholder{color:var(--header-foreground-opacity-50)}
.cbc-search input[name=q]:focus{border-color:var(--accent-color)!important;box-shadow:0 0 0 4px var(--header-foreground-opacity-10)!important}
.cbc-search .js-search-button,.cbc-search button[type=submit],.cbc-search .search-input-submit{position:absolute!important;right:5px;top:5px;width:38px;height:38px;border-radius:50%;border:0;background:var(--header-foreground)!important;color:var(--header-background)!important;display:flex!important;align-items:center;justify-content:center;padding:0;cursor:pointer;transition:transform .25s}
.cbc-search .js-search-button:hover,.cbc-search button[type=submit]:hover{transform:scale(1.06)}
.cbc-search .js-search-button > *:not(.cbc-ico),.cbc-search button[type=submit] > *:not(.cbc-ico){display:none!important}
.cbc-search .js-search-form-suggestions{position:absolute;left:0;right:0;top:56px;z-index:30;border-radius:18px;border:1px solid var(--header-foreground-opacity-10);box-shadow:0 24px 50px -20px rgba(60,40,25,.25)}
.cbc-acts{display:flex;align-items:center;gap:6px;justify-self:end}
.cbc-act{display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:999px;cursor:pointer;background:none;border:0;color:inherit;font:inherit;transition:background .25s}
.cbc-act:hover{background:var(--header-foreground-opacity-10)}
.cbc-act svg{width:24px;height:24px;flex:none}
.cbc-act-txt{display:flex;flex-direction:column;line-height:1.2;text-align:left;white-space:nowrap}
.cbc-act-txt small{font-size:11.5px;opacity:.65}
.cbc-act-txt b{font-size:13.5px;font-weight:600}
.cbc-sep{width:1px;height:28px;background:var(--header-foreground-opacity-20)}
.cbc-bag{position:relative}
.cbc-badge{position:absolute;top:3px;left:28px;min-width:18px;height:18px;padding:0 5px;border-radius:999px;background:var(--header-badge-background);color:var(--header-badge-foreground);font-size:10.5px;font-weight:700;line-height:18px;text-align:center;box-shadow:0 0 0 2px var(--header-background);transition:transform .3s}
.cbc-badge[data-n="0"]{transform:scale(0)}
.cbc-nav{background:var(--nav-desktop-background);color:var(--nav-desktop-foreground);position:relative}
.cbc-menu{display:flex;justify-content:center;align-items:stretch;flex-wrap:wrap;list-style:none;margin:0 auto;padding:0 40px;max-width:1280px}
.cbc-mi{position:static}
.cbc-ml{position:relative;display:flex;align-items:center;gap:7px;height:52px;padding:0 20px;font-size:14px;font-weight:500;letter-spacing:.015em;color:var(--nav-desktop-foreground)!important;white-space:nowrap}
.cbc-ml:after{content:"";position:absolute;left:20px;right:20px;bottom:12px;height:1.5px;background:var(--accent-color);transform:scaleX(0);transition:transform .35s cubic-bezier(.2,.7,.2,1)}
.cbc-mi.on .cbc-ml:after,.cbc-mi.cur .cbc-ml:after{transform:scaleX(1)}
.cbc-chev{width:10px;height:10px;transition:transform .3s;opacity:.7}
.cbc-mi.on .cbc-chev{transform:rotate(180deg)}
.cbc-mega{position:absolute;left:0;right:0;top:100%;background:var(--header-background);color:var(--header-foreground);border-top:1px solid var(--header-foreground-opacity-10);box-shadow:0 30px 50px -30px rgba(60,40,25,.28);opacity:0;visibility:hidden;transform:translateY(-6px);transition:opacity .25s,transform .3s,visibility 0s .3s;z-index:5}
.cbc-mi.on .cbc-mega{opacity:1;visibility:visible;transform:none;transition:opacity .25s,transform .3s}
.cbc-mega-in{max-width:1280px;margin:0 auto;padding:38px 40px 42px;display:grid;grid-template-columns:280px 1fr;gap:56px}
.cbc-mega-side{border-right:1px solid var(--header-foreground-opacity-10);padding-right:40px}
.cbc-mega-ttl{font-family:var(--heading-font);font-size:30px;font-weight:500;line-height:1.1;margin:0 0 18px}
.cbc-mega-all{display:inline-flex;align-items:center;gap:10px;height:40px;padding:0 20px;border-radius:999px;background:var(--button-background);color:var(--button-foreground)!important;font-size:13px;font-weight:600;transition:gap .3s}
.cbc-mega-all:hover{gap:16px}
.cbc-mega-all svg{width:14px;height:14px}
.cbc-mega-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:4px 36px;align-content:start}
.cbc-col{display:flex;flex-direction:column}
.cbc-col-h{font-size:11px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;opacity:.55;margin:0 0 10px}
.cbc-sl{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 0;border-bottom:1px solid var(--header-foreground-opacity-10);font-size:15px}
.cbc-sl svg{width:14px;height:14px;opacity:0;transform:translateX(-6px);transition:.3s;color:var(--accent-color)}
.cbc-sl:hover{color:var(--accent-color)!important}
.cbc-sl:hover svg{opacity:1;transform:none}
.cbc-veil{position:fixed;left:0;right:0;bottom:0;top:0;background:rgba(60,40,25,.14);opacity:0;visibility:hidden;transition:opacity .3s,visibility 0s .3s;z-index:1030;pointer-events:none}
.cbc-veil.on{opacity:1;visibility:visible;transition:opacity .3s}
.cbc-mob{display:none}
`;
  var st = document.createElement('style'); st.id = 'cbc-head-css'; st.textContent = css; document.head.appendChild(st);

  /* ---------- ícones próprios (traço fino, gota da marca) ---------- */
  var I = {
    search: '<svg class="cbc-ico" viewBox="0 0 24 24" width="18" height="18"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 20 20"/><path d="M8 8.6a3 3 0 0 1 2.4-1.4"/></svg>',
    user: '<svg viewBox="0 0 24 24"><path d="M12 3.5c-2.1 0-3.7 1.7-3.7 3.9S9.9 11.6 12 11.6s3.7-2 3.7-4.2S14.1 3.5 12 3.5Z"/><path d="M4.8 20.5c.7-3.6 3.6-6 7.2-6s6.5 2.4 7.2 6"/></svg>',
    bag: '<svg viewBox="0 0 24 24"><path d="M5.2 8.2h13.6l-1 11.1a1.8 1.8 0 0 1-1.8 1.7H8a1.8 1.8 0 0 1-1.8-1.7z"/><path d="M8.8 8.2V7a3.2 3.2 0 0 1 6.4 0v1.2"/><path d="M12 12.2c-.9 1.2-1.4 2-1.4 2.7a1.4 1.4 0 0 0 2.8 0c0-.7-.5-1.5-1.4-2.7Z"/></svg>',
    chev: '<svg class="cbc-chev" viewBox="0 0 12 12"><path d="M2.5 4.5 6 8l3.5-3.5"/></svg>',
    arrow: '<svg viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4"/></svg>'
  };

  var native = document.querySelector('.js-head-main');
  if (!native) return;

  /* ---------- dados do painel ---------- */
  var logoImg = native.querySelector('.logo-img');
  var storeName = (window.LS && LS.store && LS.store.name) || (logoImg && logoImg.alt) || document.title;
  var acc = native.querySelector('a[href*="/account"]');
  var accHref = acc ? acc.getAttribute('href') : '/account/login/';
  var logged = !/login/.test(accHref);
  var cartBtn = native.querySelector('[data-toggle="#modal-cart"]');

  function linkOf(li) { return li.querySelector(':scope > .nav-item-container > a, :scope > a'); }
  function txt(a) { return a ? a.textContent.replace(/\s+/g, ' ').trim() : ''; }
  function href(a) { var h = a && a.getAttribute('href'); return h && h !== '#' ? a.href : null; }

  /* lê a árvore do menu nativo (desktop) — qualquer mudança no painel reflete aqui */
  var tree = [].map.call(document.querySelectorAll('.nav-desktop .js-nav-main-item'), function (li) {
    var a = linkOf(li);
    var drop = li.querySelector(':scope > .js-desktop-dropdown .desktop-list-subitems');
    var kids = drop ? [].map.call(drop.querySelectorAll(':scope > li'), function (l2) {
      var a2 = linkOf(l2);
      var ul3 = l2.querySelector(':scope > ul');
      return { name: txt(a2), href: href(a2), kids: ul3 ? [].map.call(ul3.querySelectorAll(':scope > li'), function (l3) { var a3 = linkOf(l3); return { name: txt(a3), href: href(a3) }; }) : [] };
    }) : [];
    var h = href(a);
    if (!h) { var first = kids.find(function (k) { return k.href; }); h = first ? first.href : '#'; }
    return { name: txt(a), href: h, kids: kids };
  });

  window.__cbcTree = tree;
  /* ---------- monta o cabeçalho ---------- */
  var H = document.createElement('div'); H.className = 'cbc-h';
  var logoHTML = logoImg ? '<img src="' + (logoImg.currentSrc || logoImg.src) + '" alt="' + storeName.replace(/"/g, '') + '">' : '';
  H.innerHTML =
    '<div class="cbc-wrap cbc-top">' +
      '<a class="cbc-brand" href="/">' + (logoHTML || '<span class="cbc-brand-name">' + storeName + '</span>') + '</a>' +
      '<div class="cbc-search"></div>' +
      '<div class="cbc-acts">' +
        '<a class="cbc-act cbc-acc" href="' + accHref + '">' + I.user + '<span class="cbc-act-txt"><small>' + (logged ? 'Olá!' : 'Entre ou') + '</small><b>' + (logged ? 'Minha conta' : 'cadastre-se') + '</b></span></a>' +
        '<span class="cbc-sep"></span>' +
        '<button type="button" class="cbc-act cbc-bag" aria-label="Abrir sacola">' + I.bag + '<span class="cbc-badge" data-n="0">0</span><span class="cbc-act-txt"><small>Minha</small><b>Sacola</b></span></button>' +
      '</div>' +
    '</div>' +
    '<nav class="cbc-nav"><ul class="cbc-menu"></ul></nav>';

  /* busca nativa movida pra dentro (mantém as sugestões ao vivo do tema) */
  var form = native.querySelector('.js-search-form');
  var sug = native.querySelector('.js-search-form-suggestions');
  var sBox = H.querySelector('.cbc-search');
  if (form) {
    sBox.appendChild(form);
    var inp = form.querySelector('input[name=q]'); if (inp) inp.placeholder = 'O que você procura?';
    var btn = form.querySelector('button, .js-search-button, [type=submit]');
    if (btn) btn.insertAdjacentHTML('beforeend', I.search);
  }
  if (sug) sBox.appendChild(sug);

  /* menu */
  var ul = H.querySelector('.cbc-menu');
  var path = location.pathname;
  tree.forEach(function (it) {
    var li = document.createElement('li'); li.className = 'cbc-mi';
    var has = it.kids.length > 0;
    li.innerHTML = '<a class="cbc-ml" href="' + it.href + '">' + it.name + (has ? I.chev : '') + '</a>';
    if (it.href !== '#' && path.indexOf(new URL(it.href, location.href).pathname) === 0 && path !== '/') li.classList.add('cur');
    if (has) {
      var groups = it.kids.filter(function (k) { return k.kids.length; });
      var singles = it.kids.filter(function (k) { return !k.kids.length; });
      var allLink = null, cols = '';
      if (groups.length === 1) {               /* "Ver todos" + subcategorias */
        allLink = groups[0];
        cols = groups[0].kids.map(sub).join('');
        if (singles.length) cols += singles.map(sub).join('');
      } else {
        cols = groups.map(function (g) {
          return '<div class="cbc-col"><a class="cbc-col-h" href="' + (g.href || '#') + '">' + g.name + '</a>' + g.kids.map(sub).join('') + '</div>';
        }).join('') + singles.map(sub).join('');
      }
      var allHref = allLink ? allLink.href : it.href;
      var allTxt = allLink ? allLink.name : 'Ver tudo';
      /* o painel pode repetir o mesmo link (categoria automática + item manual): mostra uma vez só */
      var tmp = document.createElement('div'); tmp.innerHTML = cols; var seen = {}; seen[allHref] = 1;
      [].forEach.call(tmp.querySelectorAll('.cbc-sl'), function (a) { if (seen[a.href]) a.remove(); else seen[a.href] = 1; });
      cols = tmp.innerHTML;
      li.insertAdjacentHTML('beforeend',
        '<div class="cbc-mega"><div class="cbc-mega-in">' +
          '<div class="cbc-mega-side"><p class="cbc-mega-ttl">' + it.name + '</p><a class="cbc-mega-all" href="' + allHref + '">' + allTxt + I.arrow + '</a></div>' +
          '<div class="cbc-mega-grid">' + cols + '</div>' +
        '</div></div>');
    }
    ul.appendChild(li);
  });
  function sub(s) { return '<a class="cbc-sl" href="' + (s.href || '#') + '"><span>' + s.name + '</span>' + I.arrow + '</a>'; }

  native.parentNode.insertBefore(H, native);
  var veil = document.createElement('div'); veil.className = 'cbc-veil'; document.body.appendChild(veil);

  /* abre/fecha com intenção (sem piscar ao passar o mouse) */
  var tOpen, tClose, openLi = null;
  function open(li) { clearTimeout(tClose); if (openLi && openLi !== li) openLi.classList.remove('on'); openLi = li; li.classList.add('on'); veil.classList.add('on'); }
  function close() { if (openLi) openLi.classList.remove('on'); openLi = null; veil.classList.remove('on'); }
  [].forEach.call(ul.querySelectorAll('.cbc-mi'), function (li) {
    if (!li.querySelector('.cbc-mega')) { li.addEventListener('mouseenter', function () { clearTimeout(tOpen); tClose = setTimeout(close, 60); }); return; }
    li.addEventListener('mouseenter', function () { if (matchMedia('(max-width:767px)').matches) return; clearTimeout(tClose); clearTimeout(tOpen); tOpen = setTimeout(function () { open(li); }, openLi ? 0 : 110); });
    li.addEventListener('mouseleave', function () { if (matchMedia('(max-width:767px)').matches) return; clearTimeout(tOpen); tClose = setTimeout(close, 180); });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  /* sacola: abre o carrinho nativo + espelha o contador sem prazo */
  H.querySelector('.cbc-bag').addEventListener('click', function () { if (cartBtn) cartBtn.click(); });
  var badge = H.querySelector('.cbc-badge');
  var src = native.querySelector('.js-cart-widget-amount') || document.querySelector('.js-cart-widget-amount');
  function sync() { var n = src ? (parseInt(src.textContent, 10) || 0) : 0; badge.textContent = n; badge.setAttribute('data-n', n); }
  sync();
  if (src) new MutationObserver(sync).observe(src, { childList: true, characterData: true, subtree: true });
})();
