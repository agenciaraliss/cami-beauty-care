(function () {
  if (window.__cbcShell) return; window.__cbcShell = 1;
  var H = document.querySelector('.cbc-h'); if (!H) return;
  var css = `
.cbc-drop{display:none!important}
.cbc-h{background:transparent!important}
.cbc-shell{position:relative;width:calc(100% - 40px);max-width:1320px;margin:14px auto 0;border-radius:26px;background:linear-gradient(180deg,var(--header-background) 0%,color-mix(in srgb,var(--header-background) 65%,var(--nav-desktop-background)) 100%);border:1px solid var(--header-foreground-opacity-10);box-shadow:0 22px 50px -32px rgba(74,48,32,.45),inset 0 1px 0 rgba(255,255,255,.75);transition:margin .35s,border-radius .35s}
.cbc-shell .cbc-wrap{padding:0 30px;max-width:none}
.cbc-shell .cbc-top{height:86px}
.cbc-shell .cbc-nav{background:transparent;border-radius:0 0 26px 26px}
.cbc-shell .cbc-nav:before{left:30px;right:30px;opacity:.35}
.cbc-shell .cbc-menu{position:relative;padding:8px 30px 10px;max-width:none}
.cbc-shell .cbc-ml{height:40px;padding:0 20px;z-index:1;color:var(--header-foreground)!important;transition:color .3s}
.cbc-shell .cbc-mi.on .cbc-ml,.cbc-shell .cbc-ml:hover{color:var(--nav-desktop-foreground)!important}
.cbc-pill{position:absolute;left:0;top:0;height:40px;width:0;border-radius:999px;background:var(--nav-desktop-background);box-shadow:inset 0 0 0 1px var(--header-foreground-opacity-10);opacity:0;transition:left .38s cubic-bezier(.3,.9,.3,1),width .38s cubic-bezier(.3,.9,.3,1),top .3s,opacity .25s;pointer-events:none}
.cbc-pill.on{opacity:1}
.cbc-shell .cbc-mega{top:calc(100% + 10px);border-radius:24px;border:1px solid var(--header-foreground-opacity-10);box-shadow:0 30px 60px -30px rgba(74,48,32,.45);overflow:hidden}
.cbc-shell .cbc-mega:before{content:"";position:absolute;left:0;right:0;top:-12px;height:12px}
.cbc-shell .cbc-mega-in{padding:34px 40px 38px}
@media (min-width:768px){
  .cbc-h.cbc-mini .cbc-shell{margin-top:10px}
  .cbc-h.cbc-mini .cbc-shell .cbc-top{height:68px}
  .cbc-h.cbc-mini .cbc-nav{height:68px!important}
  .cbc-h.cbc-mini .cbc-shell .cbc-menu{padding:0 30px}
  .cbc-h.cbc-mini .cbc-ml{height:40px!important}
  .cbc-h.cbc-mini .cbc-nav:before{display:none}
  .cbc-h.cbc-mini .cbc-acts{grid-column:3;grid-row:1}
  .cbc-h.cbc-mini .cbc-brand{grid-column:1;grid-row:1}
}
@media (max-width:767px){
  .cbc-shell{width:calc(100% - 20px);margin-top:10px;border-radius:22px}
  .cbc-shell .cbc-wrap{padding:0 12px}
  .cbc-shell .cbc-top{height:auto}
  .cbc-h.cbc-mini .cbc-shell{margin-top:8px}
}
`;
  var st = document.createElement('style'); st.id = 'cbc-head-css4'; st.textContent = css; document.head.appendChild(st);
  var d = H.querySelector('.cbc-drop'); if (d) d.remove();

  /* cápsula envolvendo topo + menu (a barra de anúncio do painel fica de fora, de ponta a ponta) */
  var shell = document.createElement('div'); shell.className = 'cbc-shell';
  var top = H.querySelector('.cbc-top'), nav = H.querySelector('.cbc-nav');
  H.insertBefore(shell, top); shell.appendChild(top); shell.appendChild(nav);

  /* pílula deslizante */
  var ul = H.querySelector('.cbc-menu');
  var pill = document.createElement('span'); pill.className = 'cbc-pill'; ul.insertBefore(pill, ul.firstChild);
  function pillTo(li) {
    if (!li) { pill.classList.remove('on'); return; }
    var a = li.querySelector('.cbc-ml');
    var r = a.getBoundingClientRect(), u = ul.getBoundingClientRect();
    pill.style.left = (r.left - u.left) + 'px'; pill.style.top = (r.top - u.top) + 'px';
    pill.style.width = r.width + 'px'; pill.style.height = r.height + 'px';
    pill.classList.add('on');
  }
  function rest() { pillTo(H.querySelector('.cbc-mi.on') || H.querySelector('.cbc-mi.cur')); }
  [].forEach.call(ul.querySelectorAll('.cbc-mi'), function (li) {
    li.addEventListener('mouseenter', function () { pillTo(li); });
    li.addEventListener('focusin', function () { pillTo(li); });
  });
  ul.addEventListener('mouseleave', function () { setTimeout(rest, 200); });
  new MutationObserver(function () { setTimeout(rest, 380); }).observe(H, { attributes: true, attributeFilter: ['class'] });
  addEventListener('resize', rest);
})();
