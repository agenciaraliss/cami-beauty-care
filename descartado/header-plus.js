(function () {
  if (window.__cbcPlus) return; window.__cbcPlus = 1;
  var H = document.querySelector('.cbc-h'); if (!H) return;
  var css = `
/* ---- fio dourado entre cabeçalho e menu ---- */
.cbc-nav:before{content:"";position:absolute;left:0;right:0;top:0;height:1px;background:linear-gradient(90deg,transparent,var(--accent-color) 30%,var(--accent-color) 70%,transparent);opacity:.45;pointer-events:none}
/* ---- a gota da logo como marcador do menu ---- */
.cbc-ml:after{display:none!important}
.cbc-drop{position:absolute;left:0;bottom:5px;width:9px;height:12px;pointer-events:none;opacity:0;transform:translateX(var(--x,0)) translateY(4px) scale(.6);transition:transform .45s cubic-bezier(.3,1.4,.4,1),opacity .25s;z-index:2}
.cbc-drop.on{opacity:1;transform:translateX(var(--x,0)) translateY(0) scale(1)}
.cbc-drop svg{display:block;width:100%;height:100%}
.cbc-mi.on .cbc-ml,.cbc-mi.cur .cbc-ml,.cbc-ml:hover{color:var(--accent-color)!important}
/* ---- desktop rolando: uma linha só ---- */
@media (min-width:768px){
  .cbc-sbtn{display:none}
  .cbc-h.cbc-mini .cbc-nav{position:absolute;left:0;right:0;top:0;height:70px;background:transparent;pointer-events:none;animation:cbcNavIn .45s both}
  .cbc-h.cbc-mini .cbc-nav:before{top:auto;bottom:0;opacity:.3}
  .cbc-h.cbc-mini .cbc-menu{height:100%;align-items:center}
  .cbc-h.cbc-mini .cbc-mi{pointer-events:auto}
  .cbc-h.cbc-mini .cbc-ml{height:70px;padding:0 16px;color:var(--header-foreground)!important}
  .cbc-h.cbc-mini .cbc-mi.on .cbc-ml,.cbc-h.cbc-mini .cbc-ml:hover{color:var(--accent-color)!important}
  .cbc-h.cbc-mini .cbc-drop{bottom:9px}
  .cbc-h.cbc-mini .cbc-search{position:absolute;top:calc(100% + 12px);left:50%;width:min(580px,90vw);transform:translate(-50%,-8px);opacity:0;pointer-events:none;transition:opacity .25s,transform .3s;z-index:6}
  .cbc-h.cbc-mini.cbc-sopen .cbc-search{opacity:1;transform:translate(-50%,0);pointer-events:auto}
  .cbc-h.cbc-mini .cbc-search input[name=q]{box-shadow:0 20px 40px -20px rgba(60,40,25,.4)!important}
  .cbc-h.cbc-mini .cbc-sbtn{display:flex}
  .cbc-h.cbc-mini .cbc-act-txt,.cbc-h.cbc-mini .cbc-sep{display:none}
  .cbc-h.cbc-mini .cbc-act{padding:4px}
  .cbc-h.cbc-mini .cbc-bub{width:40px;height:40px}
}
@keyframes cbcNavIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}
`;
  var st = document.createElement('style'); st.id = 'cbc-head-css3'; st.textContent = css; document.head.appendChild(st);

  /* gota deslizante */
  var nav = H.querySelector('.cbc-nav'), ul = H.querySelector('.cbc-menu');
  var drop = document.createElement('span'); drop.className = 'cbc-drop';
  drop.innerHTML = '<svg viewBox="0 0 12 16"><defs><linearGradient id="cbcG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><path d="M6 .6C4.4 3.4.8 7.3.8 10.4a5.2 5.2 0 0 0 10.4 0C11.2 7.3 7.6 3.4 6 .6Z" style="fill:var(--accent-color)"/><path d="M6 .6C4.4 3.4.8 7.3.8 10.4a5.2 5.2 0 0 0 10.4 0C11.2 7.3 7.6 3.4 6 .6Z" fill="url(#cbcG)"/></svg>';
  nav.appendChild(drop);
  function moveTo(li) {
    if (!li) { drop.classList.remove('on'); return; }
    var a = li.querySelector('.cbc-ml'), r = a.getBoundingClientRect(), n = nav.getBoundingClientRect();
    var label = a.firstChild && a.firstChild.nodeType === 3 ? (function () { var rg = document.createRange(); rg.selectNodeContents(a.firstChild); return rg.getBoundingClientRect(); })() : r;
    drop.style.setProperty('--x', (label.left + label.width / 2 - n.left - 4.5) + 'px');
    drop.classList.add('on');
  }
  function rest() { moveTo(H.querySelector('.cbc-mi.on') || H.querySelector('.cbc-mi.cur')); }
  [].forEach.call(ul.querySelectorAll('.cbc-mi'), function (li) {
    li.addEventListener('mouseenter', function () { moveTo(li); });
    /* teclado: Tab abre o mega-menu da categoria */
    li.addEventListener('focusin', function () { if (matchMedia('(max-width:767px)').matches) return; [].forEach.call(ul.querySelectorAll('.cbc-mi.on'), function (x) { if (x !== li) x.classList.remove('on'); }); if (li.querySelector('.cbc-mega')) li.classList.add('on'); moveTo(li); });
    li.addEventListener('focusout', function (e) { if (!li.contains(e.relatedTarget)) { li.classList.remove('on'); rest(); } });
  });
  ul.addEventListener('mouseleave', function () { setTimeout(rest, 200); });
  new MutationObserver(function () { requestAnimationFrame(rest); }).observe(H, { attributes: true, attributeFilter: ['class'] });
  addEventListener('resize', rest);
  rest();

  /* lupa no modo compacto do desktop: abre a busca embaixo; fecha ao clicar fora */
  document.addEventListener('click', function (e) {
    if (!H.classList.contains('cbc-sopen') || matchMedia('(max-width:767px)').matches) return;
    if (!e.target.closest('.cbc-search, .cbc-sbtn')) H.classList.remove('cbc-sopen');
  });
})();
