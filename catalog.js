(function () {
  /* ---------- categoria / subcategoria / busca: topo, subcategorias do painel, barra Filtrar + Ordenar, gaveta de filtros ---------- */
  var B = document.body.classList;
  if (window.__cbcCat || !(B.contains('template-category') || B.contains('template-search'))) return; window.__cbcCat = 1;
  var ph = document.querySelector('.page-header'), ctr = document.querySelector('.js-category-controls');
  if (!ph) return;
  var css = `
.template-category .page-header,.template-search .page-header{display:none!important}
.cbc-ct{padding:40px 20px 30px;text-align:center;background:color-mix(in srgb,#E8D3C0 32%,var(--main-background));box-shadow:0 0 0 100vmax color-mix(in srgb,#E8D3C0 32%,var(--main-background));clip-path:inset(0 -100vmax);margin:0 0 26px}
.cbc-ct-bc{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;margin:0 0 12px;font:600 11px/1 var(--body-font);letter-spacing:.16em;text-transform:uppercase;color:#A97C50}
.cbc-ct-bc a{color:inherit!important;text-decoration:none!important;opacity:.75}
.cbc-ct-bc a:hover{opacity:1}
.cbc-ct h1{margin:0;font:500 44px/1.1 var(--body-font);letter-spacing:-.02em;color:var(--main-foreground)}
.cbc-ct-sub{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;margin:22px 0 0}
.cbc-ct-sub a{display:inline-flex;align-items:center;height:38px;padding:0 18px;border-radius:999px;background:#fff;box-shadow:inset 0 0 0 1px color-mix(in srgb,#C9AD95 55%,transparent);font:600 13px/1 var(--body-font);color:var(--main-foreground)!important;text-decoration:none!important;white-space:nowrap;transition:background .2s,color .2s,box-shadow .2s}
.cbc-ct-sub a:hover{background:color-mix(in srgb,#B5898B 12%,#fff);box-shadow:inset 0 0 0 1px #B5898B}
.cbc-ct-sub a.on{background:var(--main-foreground);color:#fff!important;box-shadow:none}
.js-category-controls{position:absolute!important;left:-9999px!important;width:1px!important;height:1px!important;overflow:hidden!important}
.cbc-cb{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 22px;padding:0 0 14px;box-shadow:0 1px 0 color-mix(in srgb,#C9AD95 35%,transparent)}
.cbc-cb-n{font:500 13.5px/1 var(--body-font);color:color-mix(in srgb,var(--main-foreground) 65%,transparent)}
.cbc-cb-r{display:flex;gap:8px;position:relative}
.cbc-cb button{display:inline-flex;align-items:center;gap:9px;height:42px;padding:0 18px;border:0;border-radius:999px;background:#fff;box-shadow:inset 0 0 0 1px color-mix(in srgb,#C9AD95 60%,transparent);font:600 13px/1 var(--body-font);color:var(--main-foreground);cursor:pointer;transition:box-shadow .2s,background .2s;-webkit-tap-highlight-color:transparent}
.cbc-cb button:hover,.cbc-cb button.open{box-shadow:inset 0 0 0 1px var(--main-foreground)}
.cbc-cb button svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.cbc-cb button em{font-style:normal;font-weight:500;color:color-mix(in srgb,var(--main-foreground) 60%,transparent)}
.cbc-cb button .chev{width:12px;height:12px;transition:transform .25s}
.cbc-cb button.open .chev{transform:rotate(180deg)}
.cbc-so{position:absolute;right:0;top:50px;z-index:60;min-width:250px;padding:8px;border-radius:18px;background:#fff;box-shadow:0 0 0 1px color-mix(in srgb,#C9AD95 35%,transparent),0 30px 60px -30px rgba(60,40,25,.35);opacity:0;visibility:hidden;transform:translateY(-6px);transition:opacity .2s,transform .2s,visibility .2s}
.cbc-so.open{opacity:1;visibility:visible;transform:none}
.cbc-so a{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 14px;border-radius:12px;font:500 14px/1.2 var(--body-font);color:var(--main-foreground)!important;text-decoration:none!important;cursor:pointer}
.cbc-so a:hover{background:color-mix(in srgb,var(--main-background) 70%,#fff)}
.cbc-so a.on{font-weight:700}
.cbc-so a.on:after{content:"";width:8px;height:8px;border-radius:50%;background:var(--label-background)}
/* gaveta de filtros nativa vestida */
#nav-filters.modal{background:var(--main-background)!important;border-radius:24px 0 0 24px;box-shadow:-30px 0 60px -30px rgba(60,40,25,.35)}
#nav-filters .modal-header,#nav-filters .modal-header *{font-family:var(--body-font)!important;color:var(--main-foreground)!important}
#nav-filters .modal-header{padding:22px 24px!important;box-shadow:0 1px 0 color-mix(in srgb,#C9AD95 35%,transparent);border:0!important;font-size:18px!important;font-weight:600!important}
#nav-filters .filter-accordion,#nav-filters .js-accordion-private-container{padding:18px 24px!important;box-shadow:0 1px 0 color-mix(in srgb,#C9AD95 35%,transparent);border:0!important}
#nav-filters .h6,#nav-filters .js-accordion-private-toggle{font:700 11px/1 var(--body-font)!important;letter-spacing:.18em;text-transform:uppercase;color:#A97C50!important}
#nav-filters label,#nav-filters .checkbox-container{font:500 14px/1.4 var(--body-font)!important;color:var(--main-foreground)!important}
#nav-filters .filter-input-price{height:44px!important;border-radius:999px!important;border:1px solid color-mix(in srgb,#C9AD95 60%,transparent)!important;background:#fff!important;padding:0 16px!important;font:500 14px var(--body-font)!important;color:var(--main-foreground)!important;box-shadow:none!important}
#nav-filters .js-price-filter-btn{height:44px!important;padding:0 22px!important;border:0!important;border-radius:999px!important;background:var(--main-foreground)!important;color:#fff!important;font:700 11px/1 var(--body-font)!important;letter-spacing:.14em;text-transform:uppercase}
#nav-filters .js-price-filter-btn.disabled{opacity:.4}
.cbc-empty-cat{margin:20px auto 60px;max-width:560px;text-align:center;padding:40px 28px;border-radius:24px;background:#fff;box-shadow:0 0 0 1px color-mix(in srgb,#C9AD95 30%,transparent)}
.cbc-empty-cat b{display:block;font:600 22px/1.25 var(--body-font);color:var(--main-foreground);margin:0 0 8px}
.cbc-empty-cat p{margin:0 0 20px;font:400 14.5px/1.6 var(--body-font);color:color-mix(in srgb,var(--main-foreground) 70%,transparent)}
.cbc-empty-cat a{display:inline-flex;align-items:center;height:46px;padding:0 24px;border-radius:999px;background:var(--main-foreground);color:#fff!important;font:700 11px/1 var(--body-font);letter-spacing:.14em;text-transform:uppercase;text-decoration:none!important}
@media (max-width:767px){
  .cbc-ct{padding:26px 0 22px;margin-bottom:18px}
  .cbc-ct h1{font-size:30px}
  .cbc-ct-sub{flex-wrap:nowrap;justify-content:flex-start;overflow-x:auto;margin:18px -15px 0;padding:0 15px 2px;scrollbar-width:none}
  .cbc-ct-sub::-webkit-scrollbar{display:none}
  .cbc-cb{margin-bottom:16px}
  .cbc-cb-n{display:none}
  .cbc-cb-r{width:100%}
  .cbc-cb-r>button{flex:1;justify-content:center;padding:0 12px}
  .cbc-cb button em{display:none}
  .cbc-so{left:0;right:0;min-width:0}
  #nav-filters.modal{border-radius:0}
}
`;
  var st = document.createElement('style'); st.id = 'cbc-cat-css'; st.textContent = css; document.head.appendChild(st);
  function esc(s) { var d = document.createElement('div'); d.textContent = s == null ? '' : String(s); return d.innerHTML; }
  function path(h) { try { return new URL(h, location.origin).pathname.replace(/\/+$/, '/'); } catch (e) { return h; } }
  var here = path(location.href);
  var title = ((ph.querySelector('h1') || ph).textContent || '').trim();
  var crumbs = [].map.call(ph.querySelectorAll('.breadcrumbs .crumb'), function (c) { return { t: c.textContent.trim(), h: c.getAttribute('href') }; });

  /* subcategorias: acha a categoria atual no menu do painel; se for sub, mostra as irmãs */
  var tree = window.__cbcTree || [], parent = null, node = null;
  (function walk(list, par) { list.forEach(function (n) { if (path(n.href) === here && !node) { node = n; parent = par; } if (n.kids) walk(n.kids, n); }); })(tree, null);
  var group = null, groupHref = '';
  if (node && node.kids && node.kids.filter(function (k) { return !/ver tod/i.test(k.name); }).length) { group = node; groupHref = node.href; }
  else if (parent) { group = parent; groupHref = parent.href; }
  var chips = '';
  if (group) {
    var kids = group.kids.filter(function (k) { return !/ver tod/i.test(k.name); });
    chips = '<div class="cbc-ct-sub"><a href="' + groupHref + '"' + (path(groupHref) === here ? ' class="on"' : '') + '>Todos</a>' +
      kids.map(function (k) { return '<a href="' + k.href + '"' + (path(k.href) === here ? ' class="on"' : '') + '>' + esc(k.name) + '</a>'; }).join('') + '</div>';
  }
  var hero = document.createElement('div'); hero.className = 'cbc-ct';
  hero.innerHTML = '<nav class="cbc-ct-bc">' + crumbs.map(function (c, i) { return (i ? '<span>/</span>' : '') + (c.h ? '<a href="' + c.h + '">' + esc(c.t) + '</a>' : '<span>' + esc(c.t) + '</span>'); }).join('') + '</nav><h1>' + esc(title) + '</h1>' + chips;
  ph.parentNode.insertBefore(hero, ph);
  var on = hero.querySelector('.cbc-ct-sub a.on'); if (on && innerWidth < 768) on.scrollIntoView({ block: 'nearest', inline: 'center' });

  /* barra própria: Filtrar abre a gaveta nativa; Ordenar abre lista que aciona as opções nativas */
  var table = document.querySelector('.js-product-table');
  var nFilter = ctr && ctr.querySelector('[data-toggle="#nav-filters"]');
  var sorts = ctr ? [].slice.call(document.querySelectorAll('#sort-by .js-apply-sort-private')) : [];
  var seenS = {}; sorts = sorts.filter(function (a) { var t = a.textContent.trim(); if (seenS[t]) return false; seenS[t] = 1; return true; });
  var cur = sorts.filter(function (a) { return a.classList.contains('selected'); })[0];
  var FIL = '<svg viewBox="0 0 24 24"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>';
  var SORT = '<svg viewBox="0 0 24 24"><path d="M7 5v14M4 16l3 3 3-3M17 19V5M14 8l3-3 3 3"/></svg>';
  var CH = '<svg class="chev" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>';
  if (table && (nFilter || sorts.length)) {
    var count = table.querySelectorAll('.js-item-product').length;
    var bar = document.createElement('div'); bar.className = 'cbc-cb';
    bar.innerHTML = '<span class="cbc-cb-n">' + count + (count === 1 ? ' produto' : ' produtos') + '</span><div class="cbc-cb-r">' +
      (nFilter ? '<button type="button" data-f>' + FIL + 'Filtrar</button>' : '') +
      (sorts.length ? '<button type="button" data-s>' + SORT + 'Ordenar<em>' + (cur ? ': ' + esc(cur.textContent.trim()) : '') + '</em>' + CH + '</button><div class="cbc-so">' +
        sorts.map(function (a, i) { return '<a data-i="' + i + '"' + (a === cur ? ' class="on"' : '') + '>' + esc(a.textContent.trim()) + '</a>'; }).join('') + '</div>' : '') + '</div>';
    table.parentNode.insertBefore(bar, table);
    var bf = bar.querySelector('[data-f]'); if (bf) bf.onclick = function () { nFilter.click(); };
    var bs = bar.querySelector('[data-s]'), so = bar.querySelector('.cbc-so');
    if (bs) {
      bs.onclick = function (e) { e.stopPropagation(); var o = !so.classList.contains('open'); so.classList.toggle('open', o); bs.classList.toggle('open', o); };
      document.addEventListener('click', function (e) { if (!bar.contains(e.target)) { so.classList.remove('open'); bs.classList.remove('open'); } });
      [].forEach.call(so.querySelectorAll('a'), function (a) { a.onclick = function () { var n = sorts[+a.getAttribute('data-i')]; if (n) n.click(); }; });
    }
  }
  /* categoria sem produto: troca o aviso nativo por um bloco com saída pra categoria mãe (ou todos os produtos) */
  var msg = [].filter.call(document.querySelectorAll('.category-body .text-center, .category-body .h6'), function (e) { return /não temos resultados|não há produtos|nenhum produto/i.test(e.textContent); })[0];
  if ((!table || !table.querySelector('.js-item-product')) && msg) {
    var pc = crumbs.length > 2 ? crumbs[crumbs.length - 2] : null;
    var back = pc && pc.h ? { h: pc.h, t: 'Ver tudo em ' + pc.t } : { h: '/produtos/', t: 'Ver todos os produtos' };
    var emp = document.createElement('div'); emp.className = 'cbc-empty-cat';
    emp.innerHTML = '<b>Em breve por aqui</b><p>Ainda não temos produtos nesta seleção. Enquanto isso, veja o que já está disponível.</p><a href="' + back.h + '">' + esc(back.t) + '</a>';
    msg.parentNode.insertBefore(emp, msg); msg.style.display = 'none';
  }
})();
