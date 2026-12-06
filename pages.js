(function () {
  /* ---------- páginas institucionais (Quem somos, políticas e qualquer página nova criada no painel) ---------- */
  if (window.__cbcPages || !document.body.classList.contains('template-page')) return; window.__cbcPages = 1;
  var uc = document.querySelector('.user-content'), ph = document.querySelector('.page-header');
  if (!uc || !ph) return;
  var css = `
.template-page .page-header{display:none!important}
.cbc-pg{padding:0 0 90px}
.cbc-pg-hero{padding:46px 20px 40px;text-align:center;background:color-mix(in srgb,#E8D3C0 32%,var(--main-background));box-shadow:0 0 0 100vmax color-mix(in srgb,#E8D3C0 32%,var(--main-background));clip-path:inset(0 -100vmax);margin-bottom:44px}
.cbc-pg-bc{display:flex;justify-content:center;gap:8px;margin:0 0 14px;font:600 11px/1 var(--body-font);letter-spacing:.16em;text-transform:uppercase;color:#A97C50}
.cbc-pg-bc a{color:inherit!important;text-decoration:none!important;opacity:.75}
.cbc-pg-bc a:hover{opacity:1}
.cbc-pg-hero h1{margin:0;font:500 44px/1.1 var(--body-font);letter-spacing:-.02em;color:var(--main-foreground)}
.cbc-pg-hero i{display:block;width:44px;height:1px;margin:20px auto 0;background:var(--label-background)}
.cbc-pg-in{max-width:1180px;margin:0 auto;padding:0 40px;display:grid;grid-template-columns:260px minmax(0,1fr);gap:56px;align-items:start}
.cbc-pg-nav{position:sticky;top:150px;padding:0}
.cbc-pg-nav b{display:block;margin:0 0 12px;font:700 10.5px/1 var(--body-font);letter-spacing:.2em;text-transform:uppercase;color:#A97C50}
.cbc-pg-nav ul{list-style:none;margin:0;padding:0}
.cbc-pg-nav a{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:13px 0;font:500 14.5px/1.3 var(--body-font);color:color-mix(in srgb,var(--main-foreground) 70%,transparent)!important;text-decoration:none!important;box-shadow:0 1px 0 color-mix(in srgb,#C9AD95 30%,transparent);transition:color .2s,padding .25s}
.cbc-pg-nav a svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;opacity:0;transition:opacity .2s}
.cbc-pg-nav a:hover{color:var(--main-foreground)!important}
.cbc-pg-nav a.on{color:var(--main-foreground)!important;font-weight:700;padding-left:10px;box-shadow:0 1px 0 color-mix(in srgb,#C9AD95 30%,transparent),inset 2px 0 0 var(--label-background)}
.cbc-pg-nav a.on svg,.cbc-pg-nav a:hover svg{opacity:1}
.cbc-pg-card{border-radius:24px;background:#fff;padding:52px 60px;box-shadow:0 0 0 1px color-mix(in srgb,#C9AD95 30%,transparent),0 40px 70px -60px color-mix(in srgb,var(--main-foreground) 70%,transparent)}
.cbc-pg .user-content{max-width:700px;font:400 15.5px/1.8 var(--body-font)!important;color:color-mix(in srgb,var(--main-foreground) 82%,transparent)!important}
.cbc-pg .user-content *{font-family:var(--body-font)!important}
.cbc-pg .user-content .container,.cbc-pg .user-content .row,.cbc-pg .user-content [class*="col-"]{max-width:none!important;width:100%!important;flex:none!important;padding:0!important;margin:0!important}
.cbc-pg .user-content{padding-bottom:0!important}
.cbc-pg .user-content>div>*:first-child,.cbc-pg .user-content>*:first-child{margin-top:0!important}
.cbc-pg .user-content h1,.cbc-pg .user-content h2{margin:40px 0 14px!important;font-size:26px!important;font-weight:600!important;line-height:1.25!important;letter-spacing:-.01em;color:var(--main-foreground)!important}
.cbc-pg .user-content h2:after{content:"";display:block;width:32px;height:1px;margin-top:14px;background:var(--label-background)}
.cbc-pg .user-content h3,.cbc-pg .user-content h4{margin:30px 0 10px!important;font-size:18px!important;font-weight:700!important;color:var(--main-foreground)!important}
.cbc-pg .user-content p{margin:0 0 18px!important;font-size:15.5px!important;line-height:1.8!important;color:inherit!important}
.cbc-pg .user-content .cbc-lead{font-size:19px!important;line-height:1.65!important;color:var(--main-foreground)!important}
.cbc-pg .user-content a{color:#A97C50!important;text-decoration:underline!important;text-underline-offset:3px}
.cbc-pg .user-content strong,.cbc-pg .user-content b{color:var(--main-foreground)!important;font-weight:700}
.cbc-pg .user-content ul,.cbc-pg .user-content ol{margin:0 0 20px!important;padding-left:22px!important}
.cbc-pg .user-content li{margin:0 0 8px;padding-left:4px}
.cbc-pg .user-content ul li::marker{color:var(--label-background)}
.cbc-pg .user-content ol li::marker{color:#A97C50;font-weight:700}
.cbc-pg .user-content blockquote{margin:28px 0!important;padding:4px 0 4px 22px;box-shadow:inset 2px 0 0 var(--label-background);font-size:18px;color:var(--main-foreground)!important}
.cbc-pg .user-content img{max-width:100%;height:auto;border-radius:16px}
.cbc-pg .user-content table{width:100%;border-collapse:collapse;margin:0 0 22px;font-size:14px}
.cbc-pg .user-content th,.cbc-pg .user-content td{padding:12px 14px;text-align:left;box-shadow:0 1px 0 color-mix(in srgb,#C9AD95 35%,transparent)}
.cbc-pg .user-content th{font-weight:700;color:var(--main-foreground)}
.cbc-pg-help{display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;margin-top:44px;padding:26px 30px;border-radius:18px;background:color-mix(in srgb,var(--main-background) 70%,#fff);box-shadow:inset 0 0 0 1px color-mix(in srgb,#C9AD95 30%,transparent)}
.cbc-pg-help p{margin:0!important;font:400 14px/1.5 var(--body-font);color:color-mix(in srgb,var(--main-foreground) 72%,transparent)}
.cbc-pg-help p b{display:block;font-size:17px;font-weight:600;color:var(--main-foreground);margin-bottom:2px}
.cbc-pg-help div{display:flex;gap:10px;flex-wrap:wrap}
.cbc-pg-help a{display:inline-flex;align-items:center;gap:9px;height:44px;padding:0 20px;border-radius:999px;font:700 11px/1 var(--body-font);letter-spacing:.14em;text-transform:uppercase;text-decoration:none!important;background:var(--main-foreground);color:#fff!important;transition:background .25s}
.cbc-pg-help a:hover{background:#A97C50}
.cbc-pg-help a+a{background:transparent;color:var(--main-foreground)!important;box-shadow:inset 0 0 0 1px color-mix(in srgb,#C9AD95 80%,transparent)}
.cbc-pg-help a+a:hover{background:#fff}
.cbc-pg-help svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
@media (max-width:991px){
  .cbc-pg-in{grid-template-columns:minmax(0,1fr);gap:22px}
  .cbc-pg-nav,.cbc-pg-card{min-width:0}
  .cbc-pg-nav{position:static;padding:0}
  .cbc-pg-nav b{display:none}
  .cbc-pg-nav ul{display:flex;gap:8px;overflow-x:auto;margin:0 -40px;padding:0 40px 2px;scrollbar-width:none}
  .cbc-pg-nav ul::-webkit-scrollbar{display:none}
  .cbc-pg-nav a{flex:none;height:38px;padding:0 16px!important;border-radius:999px;background:#fff;box-shadow:inset 0 0 0 1px color-mix(in srgb,#C9AD95 55%,transparent)!important;font-size:13px;white-space:nowrap}
  .cbc-pg-nav a.on{background:var(--main-foreground);color:#fff!important;box-shadow:none!important}
  .cbc-pg-nav a svg{display:none}
}
@media (max-width:767px){
  .cbc-pg{padding-bottom:56px}
  .cbc-pg-hero{padding:30px 20px 26px}
  .cbc-pg-hero h1{font-size:30px}
  .cbc-pg-in{padding:0 20px}
  .cbc-pg-nav ul{margin:0 -20px;padding:0 20px 2px}
  .cbc-pg-card{padding:28px 22px;border-radius:20px}
  .cbc-pg .user-content{font-size:15px!important}
  .cbc-pg .user-content h1,.cbc-pg .user-content h2{font-size:22px!important;margin-top:30px!important}
  .cbc-pg .user-content .cbc-lead{font-size:17px!important}
  .cbc-pg-help{padding:22px 20px;margin-top:32px}
  .cbc-pg-help div,.cbc-pg-help a{width:100%;justify-content:center}
}
`;
  var st = document.createElement('style'); st.id = 'cbc-pages-css'; st.textContent = css; document.head.appendChild(st);
  function esc(s) { var d = document.createElement('div'); d.textContent = s == null ? '' : String(s); return d.innerHTML; }
  var CHEV = '<svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg>';
  var WAI = '<svg viewBox="0 0 24 24"><path d="M12 3.6a8.4 8.4 0 0 0-7.2 12.7L3.6 20.4l4.2-1.1A8.4 8.4 0 1 0 12 3.6Z"/></svg>';
  var MAILI = '<svg viewBox="0 0 24 24"><rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m4.5 7 7.5 6 7.5-6"/></svg>';
  var title = (ph.querySelector('h1') || ph).textContent.trim();
  var here = location.pathname.replace(/\/+$/, '/');

  /* páginas do rodapé vindas dos menus do painel (rodapé nativo, que fica escondido); só links internos de página */
  var foot = document.querySelector('footer.js-footer') || document;
  var seen = {}, pages = [];
  [].forEach.call(foot.querySelectorAll('a[href]'), function (a) {
    var u; try { u = new URL(a.getAttribute('href'), location.origin); } catch (e) { return; }
    if (u.origin !== location.origin) return;
    var p = u.pathname.replace(/\/+$/, '/'), t = a.textContent.trim();
    if (!t || p === '/' || /^\/(account|search|produtos|comprar|checkout)/.test(p) || seen[p]) return;
    if (a.closest('.footer-menu, [class*="footer-menu"], .js-footer-menu, nav, ul') == null) return;
    seen[p] = 1; pages.push({ t: t, p: p, h: u.href });
  });
  if (!seen[here]) pages.unshift({ t: title, p: here, h: location.href });

  var wa = (document.querySelector('a[href*="wa.me"],a[href*="api.whatsapp"],a[href*="whatsapp.com/send"]') || {}).href || '';
  var mail = (document.querySelector('a[href^="mailto:"]') || {}).href || '';
  var contact = pages.filter(function (x) { return /contato/.test(x.p); })[0];

  var wrap = document.createElement('div'); wrap.className = 'cbc-pg';
  wrap.innerHTML = '<div class="cbc-pg-hero"><nav class="cbc-pg-bc"><a href="/">Início</a><span>/</span><span>' + esc(title) + '</span></nav><h1>' + esc(title) + '</h1><i></i></div>' +
    '<div class="cbc-pg-in"><aside class="cbc-pg-nav"><b>Institucional</b><ul>' +
    pages.map(function (x) { return '<li><a href="' + x.h + '"' + (x.p === here ? ' class="on"' : '') + '>' + esc(x.t) + CHEV + '</a></li>'; }).join('') +
    '</ul></aside><div class="cbc-pg-card"></div></div>';
  var card = wrap.querySelector('.cbc-pg-card');
  var host = ph.parentElement; host.insertBefore(wrap, ph);
  card.appendChild(uc);
  /* primeiro parágrafo de texto vira abertura em destaque */
  var firstP = uc.querySelector('p'); if (firstP && firstP.textContent.trim().length > 60) firstP.classList.add('cbc-lead');
  if (wa || mail || contact) {
    var help = document.createElement('div'); help.className = 'cbc-pg-help';
    help.innerHTML = '<p><b>Ficou com alguma dúvida?</b>A gente responde rapidinho.</p><div>' +
      (wa ? '<a href="' + wa + '" target="_blank" rel="noopener">' + WAI + 'WhatsApp</a>' : '') +
      (mail ? '<a href="' + mail + '">' + MAILI + 'E-mail</a>' : (contact ? '<a href="' + contact.h + '">Fale conosco</a>' : '')) + '</div>';
    card.appendChild(help);
  }
  /* o card mobile do menu ativo aparece logo no começo da faixa */
  var on = wrap.querySelector('.cbc-pg-nav a.on'); if (on && innerWidth < 992) on.scrollIntoView({ block: 'nearest', inline: 'center' });
})();

/* ---------- política de envio: vira um guia visual, lendo os números do próprio texto da página ---------- */
(function () {
  if (window.__cbcShip || !document.body.classList.contains('template-page')) return;
  var uc = document.querySelector('.cbc-pg .user-content') || document.querySelector('.user-content'); if (!uc) return;
  var h2s = [].slice.call(uc.querySelectorAll('h2,h3'));
  var hLocal = h2s.filter(function (h) { return /entregas?\s+(em|para)\s+/i.test(h.textContent) && !/outr/i.test(h.textContent); })[0];
  var hOut = h2s.filter(function (h) { return /outr[ao]s?\s+(cidades|localidades|regi)/i.test(h.textContent) || /correios/i.test(h.textContent); })[0];
  if (!hLocal && !hOut) return; window.__cbcShip = 1;
  function block(h) { var els = [], n = h.nextElementSibling; while (n && !/^H[23]$/.test(n.tagName)) { els.push(n); n = n.nextElementSibling; } return els; }
  function txt(els) { return els.map(function (e) { return e.textContent; }).join('\n'); }
  function esc(s) { var d = document.createElement('div'); d.textContent = s == null ? '' : String(s); return d.innerHTML; }
  var L = hLocal ? block(hLocal) : [], O = hOut ? block(hOut) : [];
  var city = hLocal ? hLocal.textContent.replace(/.*entregas?\s+(em|para)\s+/i, '').replace(/[.:]$/, '').trim() : '';
  var lt = txt(L), fee = (lt.match(/taxa[^\n]*?(R\$\s?[\d.]+(?:,\d{2})?)/i) || [])[1] || '', prazo = ((lt.match(/prazo:?\s*([^\n]+)/i) || [])[1] || '').replace(/[.;]\s*$/, '').trim();
  var prazoCurto = (prazo.match(/até\s+\d+\s+dias?(\s+úteis)?/i) || [prazo])[0];
  var css = `
.cbc-sh2{margin:0 0 34px}
.cbc-pg .user-content p.cbc-sh2-q,.cbc-sh2-q{font-size:10.5px!important;line-height:1!important;margin:0 0 14px!important;font:700 10.5px/1 var(--body-font);letter-spacing:.2em;text-transform:uppercase;color:#A97C50}
.cbc-sh2-tabs{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:0 0 18px}
.cbc-sh2-tabs button{display:flex;align-items:center;gap:14px;padding:16px 18px;border:0;border-radius:18px;background:color-mix(in srgb,var(--main-background) 65%,#fff);box-shadow:inset 0 0 0 1px color-mix(in srgb,#C9AD95 40%,transparent);text-align:left;cursor:pointer;color:var(--main-foreground);font-family:var(--body-font);transition:background .25s,box-shadow .25s,color .25s;-webkit-tap-highlight-color:transparent}
.cbc-sh2-tabs button:hover{box-shadow:inset 0 0 0 1px #A97C50}
.cbc-sh2-tabs button i{flex:none;width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#fff;box-shadow:0 0 0 1px color-mix(in srgb,var(--label-background) 55%,transparent);color:var(--main-foreground)}
.cbc-sh2-tabs svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.cbc-pg .user-content .cbc-sh2-tabs b,.cbc-sh2-tabs b{color:inherit!important;display:block;font-size:15px;font-weight:700;line-height:1.2}
.cbc-sh2-tabs small{display:block;margin-top:3px;font-size:12.5px;opacity:.7}
.cbc-sh2-tabs button.on{background:var(--main-foreground);color:#fff;box-shadow:none}
.cbc-sh2-tabs button.on i{background:var(--label-background);color:var(--main-foreground);box-shadow:none}
.cbc-sh2-p{border-radius:20px;padding:26px 28px;background:#fff;box-shadow:0 0 0 1px color-mix(in srgb,#C9AD95 35%,transparent);animation:cbcIn .4s ease both}
.cbc-sh2-k{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:0 0 24px}
.cbc-sh2-k div{padding:16px 18px;border-radius:14px;background:color-mix(in srgb,#E8D3C0 30%,#fff)}
.cbc-sh2-k span{display:block;font:700 10px/1 var(--body-font);letter-spacing:.18em;text-transform:uppercase;color:#A97C50;margin-bottom:8px}
.cbc-pg .user-content .cbc-sh2-k strong,.cbc-sh2-k strong{color:var(--main-foreground)!important;display:block;font:600 22px/1.15 var(--body-font);letter-spacing:-.01em;color:var(--main-foreground)}
.cbc-sh2-k em{display:block;font:400 12.5px/1.4 var(--body-font);font-style:normal;margin-top:4px;color:color-mix(in srgb,var(--main-foreground) 65%,transparent)}
.cbc-sh2-steps{list-style:none;margin:0!important;padding:0!important;display:grid;gap:0}
.cbc-sh2-steps li{position:relative;display:grid;grid-template-columns:36px 1fr;gap:14px;padding:0 0 20px!important;margin:0!important}
.cbc-sh2-steps li:last-child{padding-bottom:0!important}
.cbc-sh2-steps li:before{content:"";position:absolute;left:17px;top:36px;bottom:2px;width:1px;background:color-mix(in srgb,#C9AD95 60%,transparent)}
.cbc-sh2-steps li:last-child:before{display:none}
.cbc-sh2-steps i{opacity:1!important;width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--main-foreground);color:#fff;font:700 13px/1 var(--body-font);font-style:normal}
.cbc-sh2-steps b{display:block;padding-top:7px;font:700 14.5px/1.3 var(--body-font);color:var(--main-foreground)}
.cbc-sh2-steps small{display:block;margin-top:3px;font:400 13.5px/1.5 var(--body-font);color:color-mix(in srgb,var(--main-foreground) 70%,transparent)}
.cbc-sh2-trk{display:flex;gap:8px;margin-top:22px;padding:6px;border-radius:999px;background:color-mix(in srgb,var(--main-background) 65%,#fff);box-shadow:inset 0 0 0 1px color-mix(in srgb,#C9AD95 45%,transparent)}
.cbc-sh2-trk input{flex:1;min-width:0;height:42px;border:0;background:transparent;padding:0 16px;font:600 14px var(--body-font);letter-spacing:.06em;text-transform:uppercase;color:var(--main-foreground);outline:0}
.cbc-sh2-trk input::placeholder{text-transform:none;letter-spacing:0;font-weight:400;color:color-mix(in srgb,var(--main-foreground) 50%,transparent)}
.cbc-sh2-trk button{height:42px;padding:0 22px;border:0;border-radius:999px;background:var(--main-foreground);color:#fff;font:700 11px/1 var(--body-font);letter-spacing:.14em;text-transform:uppercase;cursor:pointer}
@keyframes cbcIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media (max-width:767px){
  .cbc-sh2-tabs{grid-template-columns:1fr;gap:10px}
  .cbc-sh2-p{padding:22px 18px}
  .cbc-sh2-k{grid-template-columns:1fr 1fr;gap:8px}
  .cbc-sh2-k div{padding:14px}
  .cbc-sh2-k strong{font-size:18px}
  .cbc-sh2-trk input{font-size:16px}
}
`;
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var MOTO = '<svg viewBox="0 0 24 24"><circle cx="5.5" cy="16.5" r="3"/><circle cx="18.5" cy="16.5" r="3"/><path d="M8.5 16.5h5l3-6h-4M5.5 16.5l3-5h4M15 6.5h2.5l1 4"/></svg>';
  var BOX = '<svg viewBox="0 0 24 24"><path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9M7.8 5.3l8.5 4.5"/></svg>';
  var V = [];
  if (hLocal) V.push({ ic: MOTO, t: city ? 'Moro em ' + city : 'Entrega local', s: 'Entrega por motoboy',
    k: [['Taxa de entrega', fee || 'Consulte', 'valor fixo'], ['Prazo', prazoCurto || 'Consulte', 'após a confirmação do pedido']],
    steps: [['Pedido confirmado', 'Assim que o pagamento é aprovado, a gente já começa a separar.'], ['Separação com cuidado', 'Seu pedido é conferido e embalado.'], ['Entrega na sua casa', 'O motoboy leva até você' + (prazoCurto ? ' em ' + prazoCurto.toLowerCase() : '') + '.']], trk: false });
  if (hOut) V.push({ ic: BOX, t: 'Moro em outra cidade', s: 'Envio pelos Correios',
    k: [['Valor do frete', 'No carrinho', 'informe seu CEP'], ['Prazo', 'Pelo CEP', 'depende da modalidade e da região']],
    steps: [['Pedido confirmado', 'Pagamento aprovado, começamos a preparar.'], ['Postagem', 'Enviamos pelos Correios e você recebe o código de rastreio.'], ['Acompanhe até chegar', 'Use o código aqui embaixo para ver onde está o seu pedido.']], trk: true });
  var box = document.createElement('div'); box.className = 'cbc-sh2';
  box.innerHTML = '<p class="cbc-sh2-q">Onde você mora?</p><div class="cbc-sh2-tabs">' + V.map(function (v, i) { return '<button type="button" data-i="' + i + '"' + (i === 0 ? ' class="on"' : '') + '><i>' + v.ic + '</i><span><b>' + esc(v.t) + '</b><small>' + esc(v.s) + '</small></span></button>'; }).join('') + '</div><div class="cbc-sh2-p"></div>';
  var pane = box.querySelector('.cbc-sh2-p');
  function show(i) {
    var v = V[i];
    [].forEach.call(box.querySelectorAll('.cbc-sh2-tabs button'), function (b) { b.classList.toggle('on', +b.getAttribute('data-i') === i); });
    pane.style.animation = 'none'; void pane.offsetWidth; pane.style.animation = '';
    pane.innerHTML = '<div class="cbc-sh2-k">' + v.k.map(function (k) { return '<div><span>' + esc(k[0]) + '</span><strong>' + esc(k[1]) + '</strong><em>' + esc(k[2]) + '</em></div>'; }).join('') + '</div>' +
      '<ol class="cbc-sh2-steps">' + v.steps.map(function (s, n) { return '<li><i>' + (n + 1) + '</i><div><b>' + esc(s[0]) + '</b><small>' + esc(s[1]) + '</small></div></li>'; }).join('') + '</ol>' +
      (v.trk ? '<form class="cbc-sh2-trk"><input type="text" placeholder="Código de rastreio" aria-label="Código de rastreio"><button type="submit">Rastrear</button></form>' : '');
    var f = pane.querySelector('form'); if (f) f.onsubmit = function (e) { e.preventDefault(); var c = f.querySelector('input').value.trim(); if (c) window.open('https://rastreae.com.br/resultado/' + encodeURIComponent(c), '_blank', 'noopener'); };
  }
  [].forEach.call(box.querySelectorAll('.cbc-sh2-tabs button'), function (b) { b.onclick = function () { show(+b.getAttribute('data-i')); }; });
  show(0);
  /* o texto que virou visual sai da página; o resto (avisos) continua como a cliente escreveu */
  [hLocal].concat(L, hOut ? [hOut] : [], O).forEach(function (e) { if (e) e.style.display = 'none'; });
  var first = uc.firstElementChild && uc.firstElementChild.tagName === 'DIV' ? uc.firstElementChild : uc;
  first.insertBefore(box, first.firstChild);
  var lead = uc.querySelector('.cbc-lead'); if (lead && lead.style.display === 'none') lead.classList.remove('cbc-lead');
})();
