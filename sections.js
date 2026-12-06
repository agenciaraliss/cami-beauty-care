(function () {
  if (window.__cbcSecs3 || !document.querySelector('.js-home-sections-container')) return; window.__cbcSecs3 = 1;
  var css = `
/* ---------- base comum ---------- */
.cbc-sec{padding:84px 0;position:relative}
.cbc-sec-in{max-width:1280px;margin:0 auto;padding:0 40px}
.cbc-kick{display:inline-flex;align-items:center;gap:10px;margin:0 0 14px;font:700 11px/1 var(--body-font);letter-spacing:.24em;text-transform:uppercase;color:#A97C50}
.cbc-kick:before{content:"";width:26px;height:1px;background:var(--label-background)}
.cbc-h2{font-family:var(--body-font);font-size:38px;font-weight:400;line-height:1.12;letter-spacing:-.015em;color:var(--main-foreground);margin:0 0 16px}
.cbc-h2 em{font-style:normal;color:#A97C50}
.cbc-p{font:400 15.5px/1.7 var(--body-font);color:color-mix(in srgb,var(--main-foreground) 75%,transparent);margin:0 0 14px;max-width:46ch}
.cbc-btn{display:inline-flex;align-items:center;gap:10px;height:50px;padding:0 26px;border-radius:999px;border:0;cursor:pointer;background:var(--main-foreground);color:var(--main-background)!important;font:700 12px/1 var(--body-font);letter-spacing:.14em;text-transform:uppercase;text-decoration:none!important;transition:background .25s,gap .25s,opacity .25s}
.cbc-btn:hover{background:#A97C50;gap:14px}
.cbc-btn:disabled{opacity:.3;cursor:not-allowed;background:var(--main-foreground);gap:10px}
.cbc-btn svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.cbc-btn.ghost{background:transparent;color:var(--main-foreground)!important;box-shadow:inset 0 0 0 1px color-mix(in srgb,#C9AD95 70%,transparent)}
.cbc-btn.ghost:hover{background:#fff}

/* ---------- 1. decant + borrifadas (lê as variações da categoria Decants) ---------- */
.cbc-dec{background:linear-gradient(180deg,color-mix(in srgb,var(--main-background) 40%,#fff),var(--main-background))}
.cbc-dec .cbc-sec-in{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:70px;align-items:center}
.cbc-dec ul{list-style:none;margin:20px 0 28px;padding:0;display:grid;gap:12px}
.cbc-dec li{display:flex;align-items:flex-start;gap:12px;font:400 14.5px/1.5 var(--body-font);color:var(--main-foreground)}
.cbc-dec li i{flex:none;width:26px;height:26px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#fff;box-shadow:0 0 0 1px color-mix(in srgb,var(--label-background) 60%,transparent);color:#A97C50;margin-top:-2px}
.cbc-dec li i svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.cbc-borr{display:grid;border-radius:22px;background:#fff;box-shadow:0 0 0 1px color-mix(in srgb,#C9AD95 40%,transparent),0 40px 70px -50px color-mix(in srgb,var(--main-foreground) 60%,transparent);overflow:hidden}
.cbc-borr-col{position:relative;display:flex;flex-direction:column;align-items:center;padding:70px 10px 30px;box-shadow:-1px 0 0 color-mix(in srgb,#C9AD95 35%,transparent);cursor:default;transition:background .35s}
.cbc-borr-col:hover{background:color-mix(in srgb,var(--main-background) 55%,#fff)}
.cbc-borr-vidro{position:relative;width:44px;height:84px;margin-bottom:18px;background-repeat:no-repeat;background-position:bottom center;background-size:auto calc(var(--h)*1px)}
.cbc-borr-ml{font:700 11px/1 var(--body-font);letter-spacing:.24em;text-transform:uppercase;color:var(--main-foreground)}
.cbc-borr-n{display:block;font-family:var(--body-font);font-size:42px;font-weight:400;letter-spacing:-.03em;line-height:1;color:var(--main-foreground);margin-top:12px}
.cbc-borr-t{display:block;font:600 9.5px/1.3 var(--body-font);letter-spacing:.18em;text-transform:uppercase;color:#A97C50;margin-top:6px;text-align:center}
.cbc-borr-bar{width:100%;max-width:110px;height:2px;margin-top:20px;border-radius:2px;background:color-mix(in srgb,#C9AD95 35%,transparent);overflow:hidden}
.cbc-borr-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#A97C50,var(--label-background));transition:width 1.2s cubic-bezier(.2,.7,.2,1)}
.cbc-borr-use{display:block;margin-top:14px;font:400 12.5px/1.45 var(--body-font);color:color-mix(in srgb,var(--main-foreground) 65%,transparent);text-align:center;max-width:16ch}
.cbc-borr-foot{grid-column:1/-1;padding:14px 18px;box-shadow:0 -1px 0 color-mix(in srgb,#C9AD95 35%,transparent);text-align:center;font:400 12px/1.4 var(--body-font);color:color-mix(in srgb,var(--main-foreground) 60%,transparent)}
/* jato aprovado */
.cbc-spray{position:absolute;left:50%;top:calc((84 - var(--h))*1px);width:0;height:0;pointer-events:none}
.cbc-spray i{position:absolute;left:0;top:0;width:3px;height:3px;margin:-1.5px;border-radius:50%;background:rgba(107,74,50,.55);opacity:0;animation-duration:2.4s;animation-iteration-count:infinite;animation-timing-function:cubic-bezier(.25,.6,.4,1)}
@keyframes mdjt1{0%{opacity:0;transform:translate(0,0) scale(.7)}18%{opacity:.68}100%{opacity:0;transform:translate(20px,-24px) scale(1.3)}}
@keyframes mdjt2{0%{opacity:0;transform:translate(0,0) scale(.7)}18%{opacity:.62}100%{opacity:0;transform:translate(26px,-19px) scale(1.3)}}
@keyframes mdjt3{0%{opacity:0;transform:translate(0,0) scale(.7)}18%{opacity:.66}100%{opacity:0;transform:translate(15px,-29px) scale(1.3)}}
@keyframes mdjt4{0%{opacity:0;transform:translate(0,0) scale(.7)}18%{opacity:.58}100%{opacity:0;transform:translate(23px,-13px) scale(1.3)}}
@keyframes mdjt5{0%{opacity:0;transform:translate(0,0) scale(.7)}18%{opacity:.6}100%{opacity:0;transform:translate(11px,-22px) scale(1.3)}}

/* ---------- 2. guia por categoria (filtros ao vivo, tudo na fonte do site) ---------- */
.cbc-guia{padding:72px 0 84px}
.cbc-gd{display:grid;grid-template-columns:minmax(0,380px) minmax(0,1fr);border-radius:28px;overflow:hidden;background:#fff;box-shadow:0 0 0 1px color-mix(in srgb,#C9AD95 30%,transparent),0 50px 90px -70px color-mix(in srgb,var(--main-foreground) 80%,transparent)}
.cbc-gd-l{position:relative;padding:44px 40px 40px;background:var(--main-foreground);color:var(--main-background);overflow:hidden}
.cbc-gd-l:after{content:"";position:absolute;right:-90px;bottom:-90px;width:260px;height:260px;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,#B5898B 45%,transparent),transparent 70%);pointer-events:none}
.cbc-gd-lb{display:block;font:700 11px/1 var(--body-font);letter-spacing:.2em;text-transform:uppercase;color:var(--label-background);margin:0 0 14px}
.cbc-gd-h{font:500 30px/1.15 var(--body-font);letter-spacing:-.02em;color:var(--main-background);margin:0 0 30px}
.cbc-gd-list{list-style:none;margin:0;padding:0;position:relative;z-index:1}
.cbc-gd-list button{display:grid;grid-template-columns:34px 1fr 18px;align-items:center;width:100%;height:58px;padding:0;border:0;background:none;text-align:left;cursor:pointer;color:color-mix(in srgb,var(--main-background) 58%,transparent);box-shadow:0 1px 0 color-mix(in srgb,var(--main-background) 14%,transparent);font:500 19px/1 var(--body-font);letter-spacing:-.01em;transition:color .25s,padding .3s;-webkit-tap-highlight-color:transparent}
.cbc-gd-list li:first-child button{box-shadow:0 1px 0 color-mix(in srgb,var(--main-background) 14%,transparent),0 -1px 0 color-mix(in srgb,var(--main-background) 14%,transparent)}
.cbc-gd-list button small{font:600 11px/1 var(--body-font);letter-spacing:.08em;color:color-mix(in srgb,var(--main-background) 40%,transparent);transition:color .25s}
.cbc-gd-list button svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;opacity:0;transform:translateX(-6px);transition:opacity .25s,transform .25s}
.cbc-gd-list button:hover{color:var(--main-background)}
.cbc-gd-list button.on{color:var(--main-background);padding-left:6px}
.cbc-gd-list button.on small{color:var(--label-background)}
.cbc-gd-list button.on svg,.cbc-gd-list button:hover svg{opacity:1;transform:none}
.cbc-gd-list button.on svg{color:var(--label-background)}
.cbc-gd-r{display:flex;flex-direction:column;padding:40px 40px 34px;min-width:0}
.cbc-gd-top{display:flex;align-items:baseline;justify-content:space-between;gap:16px;margin:0 0 22px}
.cbc-gd-t{font:600 22px/1.2 var(--body-font);letter-spacing:-.01em;color:var(--main-foreground);margin:0}
.cbc-gd-all{display:inline-flex;align-items:center;gap:8px;flex:none;font:700 11px/1 var(--body-font);letter-spacing:.14em;text-transform:uppercase;color:var(--main-foreground)!important;text-decoration:none!important;padding-bottom:4px;box-shadow:0 1px 0 var(--label-background);transition:gap .25s}
.cbc-gd-all:hover{gap:12px}
.cbc-gd-all svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.cbc-gd-f{display:grid;grid-template-columns:110px 1fr;align-items:center;gap:12px;padding:12px 0;box-shadow:0 1px 0 color-mix(in srgb,#C9AD95 25%,transparent)}
.cbc-gd-f:first-of-type{box-shadow:0 1px 0 color-mix(in srgb,#C9AD95 25%,transparent),0 -1px 0 color-mix(in srgb,#C9AD95 25%,transparent)}
.cbc-gd-f>span{font:700 10.5px/1.3 var(--body-font);letter-spacing:.16em;text-transform:uppercase;color:#A97C50}
.cbc-gd-ch{display:flex;flex-wrap:wrap;gap:8px}
.cbc-gd-ch button{height:36px;padding:0 16px;border:0;border-radius:999px;background:#fff;box-shadow:inset 0 0 0 1px color-mix(in srgb,#C9AD95 55%,transparent);font:600 13px/1 var(--body-font);color:var(--main-foreground);cursor:pointer;transition:background .2s,color .2s,box-shadow .2s;-webkit-tap-highlight-color:transparent}
.cbc-gd-ch button:hover{background:color-mix(in srgb,#B5898B 12%,#fff);box-shadow:inset 0 0 0 1px #B5898B}
.cbc-gd-ch button.on{background:var(--main-foreground);color:#fff;box-shadow:none}
.cbc-gd-res{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-top:24px;flex:1;align-content:start}
.cbc-gd-c{display:flex;flex-direction:column;min-width:0;animation:cbcIn .4s ease both}
.cbc-gd-c .im{display:block;position:relative;padding-bottom:100%;border-radius:14px;background:#EFE3D7;isolation:isolate;overflow:hidden}
.cbc-gd-c .im img{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:contain;padding:10%;mix-blend-mode:multiply;transition:transform .5s}
.cbc-gd-c:hover .im img{transform:scale(1.05)}
.cbc-gd-c .nm{margin:12px 0 6px;font:500 13.5px/1.35 var(--body-font);color:var(--main-foreground)!important;text-decoration:none!important;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.7em}
.cbc-gd-c .pr{font:700 15px/1 var(--body-font);color:var(--main-foreground)}
.cbc-gd-c .pr small{font-weight:500;font-size:11px;opacity:.65;margin-right:3px}
.cbc-gd-c .add{margin-top:12px;height:38px;border:0;border-radius:999px;background:transparent;box-shadow:inset 0 0 0 1px var(--main-foreground);color:var(--main-foreground)!important;font:700 10.5px/38px var(--body-font);letter-spacing:.14em;text-transform:uppercase;text-align:center;text-decoration:none!important;cursor:pointer;transition:background .25s,color .25s}
.cbc-gd-c .add:hover,.cbc-gd-c .add.ok{background:var(--main-foreground);color:#fff!important}
.cbc-gd-c .add:disabled{opacity:.6}
.cbc-gd-sk{border-radius:14px;padding-bottom:150%;background:linear-gradient(100deg,#F4ECE4 30%,#FBF7F3 50%,#F4ECE4 70%);background-size:300% 100%;animation:cbcSk 1.2s linear infinite}
@keyframes cbcSk{from{background-position:100% 0}to{background-position:0 0}}
.cbc-gd-empty{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;padding:22px 24px;border-radius:16px;background:color-mix(in srgb,var(--main-background) 60%,#fff)}
.cbc-gd-empty p{margin:0;font:400 14px/1.55 var(--body-font);color:color-mix(in srgb,var(--main-foreground) 75%,transparent)}
.cbc-gd-empty p b{display:block;font-weight:700;color:var(--main-foreground);margin-bottom:2px}
.cbc-gd-empty div{display:flex;gap:10px;flex-wrap:wrap}
.cbc-gd-empty a{height:40px;padding:0 18px;display:inline-flex;align-items:center;border-radius:999px;font:700 10.5px/1 var(--body-font);letter-spacing:.14em;text-transform:uppercase;text-decoration:none!important;background:var(--main-foreground);color:#fff!important}
.cbc-gd-empty a+a{background:transparent;color:var(--main-foreground)!important;box-shadow:inset 0 0 0 1px color-mix(in srgb,#C9AD95 80%,transparent)}
@keyframes cbcIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media (max-width:1199px){
  .cbc-gd{grid-template-columns:minmax(0,320px) minmax(0,1fr)}
  .cbc-gd-res{grid-template-columns:repeat(3,minmax(0,1fr))}
  .cbc-gd-res>:nth-child(4){display:none}
}
@media (max-width:991px){
  .cbc-dec .cbc-sec-in{grid-template-columns:1fr;gap:36px}
  .cbc-gd{grid-template-columns:1fr}
  .cbc-gd-res{grid-template-columns:repeat(2,minmax(0,1fr))}
  .cbc-gd-res>:nth-child(4){display:flex}
}
@media (max-width:767px){
  .cbc-sec{padding:56px 0}
  .cbc-sec-in{padding:0 20px}
  .cbc-h2{font-size:28px}
  .cbc-p{font-size:14.5px}
  .cbc-borr-col{padding:54px 4px 20px}
  .cbc-borr-vidro{width:32px;height:62px;margin-bottom:12px;background-size:auto calc(var(--h)*.738px)}
  .cbc-spray{top:calc((84 - var(--h))*.738px)}
  .cbc-borr-n{font-size:30px}
  .cbc-borr-ml{font-size:10px;letter-spacing:.16em}
  .cbc-borr-t{font-size:8.5px;letter-spacing:.1em}
  .cbc-borr-use{font-size:11px}
  .cbc-spray i{width:2.4px;height:2.4px;margin:-1.2px}
  .cbc-guia{padding:48px 0 56px}
  .cbc-gd{border-radius:22px}
  .cbc-gd-l{padding:28px 22px 18px}
  .cbc-gd-h{font-size:24px;margin-bottom:18px}
  .cbc-gd-list button{height:50px;font-size:17px}
  .cbc-gd-r{padding:24px 18px 22px}
  .cbc-gd-top{margin-bottom:14px}
  .cbc-gd-t{font-size:19px}
  .cbc-gd-f{grid-template-columns:1fr;gap:8px;padding:12px 0}
  .cbc-gd-ch{flex-wrap:nowrap;overflow-x:auto;margin:0 -18px;padding:0 18px 2px;scrollbar-width:none}
  .cbc-gd-ch::-webkit-scrollbar{display:none}
  .cbc-gd-ch button{flex:none}
  .cbc-gd-res{gap:12px;margin-top:18px}
  .cbc-gd-empty{padding:18px}
}
`;
  /* frasco desenhado (traço) — entra pelo script porque o campo de CSS do painel apaga stroke/fill:none */
  var FR = "%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2012%2030%27%3E%3Crect%20x%3D%273.4%27%20y%3D%270%27%20width%3D%275.2%27%20height%3D%274.4%27%20rx%3D%27.6%27%20fill%3D%27%23C9AD95%27%2F%3E%3Crect%20x%3D%274.6%27%20y%3D%274.4%27%20width%3D%272.8%27%20height%3D%272.1%27%20fill%3D%27%23C9AD95%27%2F%3E%3Crect%20x%3D%271.9%27%20y%3D%276.5%27%20width%3D%278.2%27%20height%3D%2721.6%27%20rx%3D%271.3%27%20fill%3D%27none%27%20stroke%3D%27%23C9AD95%27%20stroke-width%3D%271.2%27%2F%3E%3C%2Fsvg%3E";
  var FR2 = FR.replace(/%23C9AD95/g, "%236B4A32");
  css += '.cbc-borr-vidro{background-image:url("data:image/svg+xml,' + FR + '")}.cbc-borr-col:hover .cbc-borr-vidro{background-image:url("data:image/svg+xml,' + FR2 + '")}';
  var st = document.createElement('style'); st.id = 'cbc-secs-css'; st.textContent = css; document.head.appendChild(st);

  var ARROW = '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var BACK = '<svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
  var OK = '<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  function esc(s) { var d = document.createElement('div'); d.textContent = s == null ? '' : String(s); return d.innerHTML; }
  function brl(n) { return 'R$ ' + Number(n).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

  /* ---------- árvore do menu do painel ---------- */
  var tree = window.__cbcTree || [];
  function top(re) { for (var i = 0; i < tree.length; i++) if (re.test(tree[i].name)) return tree[i]; return null; }
  function kid(node, re) { if (!node || !node.kids) return null; for (var i = 0; i < node.kids.length; i++) if (re.test(node.kids[i].name) && !/ver tod/i.test(node.kids[i].name)) return node.kids[i]; return null; }
  function path(h) { try { return new URL(h, location.origin).pathname; } catch (e) { return h; } }
  var nDec = top(/decant/i), nPerf = top(/perfum/i);

  /* ---------- leitura do catálogo (data-variants dos cards da categoria) ---------- */
  var CAT = {};
  function crawl(href, maxPages) {
    var p = path(href); if (CAT[p]) return CAT[p];
    var out = [], seen = {}, page = 1;
    function next() {
      var u = new URL(p, location.origin); if (page > 1) u.searchParams.set('page', page);
      return fetch(u, { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).catch(function () { return ''; }).then(function (h) {
        if (!h) return out; var d = new DOMParser().parseFromString(h, 'text/html'), add = 0;
        [].forEach.call(d.querySelectorAll('.js-item-product'), function (it) {
          var ve = it.querySelector('[data-variants]'), v = []; try { v = JSON.parse(ve.getAttribute('data-variants') || '[]'); } catch (e) { }
          if (!v.length) return; var id = String(v[0].product_id); if (seen[id]) return; seen[id] = 1; add++;
          var a = it.querySelector('a[href*="/produtos/"]'), img = it.querySelector('img');
          var src = img ? (img.getAttribute('data-srcset') || img.getAttribute('srcset') || img.getAttribute('src') || '') : '';
          src = src.split(',').map(function (s) { return s.trim().split(' ')[0]; }).filter(Boolean); src = src[Math.min(2, src.length - 1)] || ''; if (src.indexOf('//') === 0) src = 'https:' + src;
          out.push({ id: id, name: ((it.querySelector('.js-item-name') || {}).textContent || '').trim(), url: a ? a.href : '', img: src, v: v.map(function (x) { return { id: x.id, o: [x.option0, x.option1, x.option2].filter(function (o) { return o != null && o !== ''; }), price: x.price_number, ok: x.available && (x.stock === null || x.stock > 0) }; }) });
        });
        if (add && ++page <= (maxPages || 3)) return next(); return out;
      });
    }
    return (CAT[p] = next());
  }

  /* ---------- 1. decant ---------- */
  var DEF = [2, 5, 10];
  function useTxt(ml) { return ml <= 3 ? 'para conhecer o perfume' : ml <= 6 ? 'para usar no dia a dia' : ml <= 10 ? 'para levar na bolsa e viajar' : 'para usar por semanas'; }
  var dec = document.createElement('section'); dec.className = 'cbc-sec cbc-dec';
  dec.innerHTML = '<div class="cbc-sec-in"><div>' +
    '<p class="cbc-kick">Decants</p>' +
    '<h2 class="cbc-h2">O mesmo perfume original, <em>no tamanho certo</em> para você</h2>' +
    '<p class="cbc-p">O decant é o perfume retirado do frasco original e envasado em um frasco menor. Você experimenta na pele, por dias, antes de investir no frasco inteiro.</p>' +
    '<ul><li><i>' + OK + '</i>Teste o perfume no seu corpo e no seu clima, não só no papel.</li><li><i>' + OK + '</i>Monte uma coleção com vários perfumes gastando menos.</li><li><i>' + OK + '</i>Leve na bolsa ou na viagem sem levar o frasco inteiro.</li></ul>' +
    '<a class="cbc-btn" href="' + (nDec ? nDec.href : '/produtos/') + '">Ver decants' + ARROW + '</a></div>' +
    '<div class="cbc-borr"></div></div>';
  var borr = dec.querySelector('.cbc-borr'), shownML = '';
  /* uma válvula padrão solta ~0,07 ml: 2 ml = 28, 5 ml = 70, 10 ml = 140 */
  function drawBorr(mls) {
    var key = mls.join(','); if (key === shownML) return; shownML = key;
    var N = mls.length, max = mls[N - 1] * 14, cols = Math.min(N, 5);
    borr.style.gridTemplateColumns = 'repeat(' + cols + ',minmax(0,1fr))';
    borr.innerHTML = mls.map(function (ml, i) {
      var n = Math.round(ml * 14), h = N > 1 ? Math.round(40 + 44 * i / (N - 1)) : 64;
      return '<div class="cbc-borr-col" style="--h:' + h + '" data-q="' + (5 + Math.round(4 * (N > 1 ? i / (N - 1) : .5))) + '"><div class="cbc-borr-vidro"><span class="cbc-spray"></span></div><span class="cbc-borr-ml">' + String(ml).replace('.', ',') + ' ml</span><span class="cbc-borr-n">' + n + '</span><span class="cbc-borr-t">borrifadas aprox.</span><span class="cbc-borr-bar"><i data-w="' + Math.round(n / max * 100) + '"></i></span><span class="cbc-borr-use">' + useTxt(ml) + '</span></div>';
    }).join('') + '<div class="cbc-borr-foot">Cada borrifada usa cerca de 0,07 ml do perfume.</div>';
    [].forEach.call(borr.querySelectorAll('.cbc-borr-col'), function (col, i) {
      var sp = col.querySelector('.cbc-spray'), q = +col.getAttribute('data-q');
      if (i % cols === 0) col.style.boxShadow = 'none';
      for (var g = 0; g < q; g++) { var el = document.createElement('i'); el.style.animationName = 'mdjt' + ((g % 5) + 1); el.style.animationDelay = (g * 0.035).toFixed(3) + 's'; sp.appendChild(el); }
    });
    if (dec.__seen) fillBars();
  }
  function fillBars() { setTimeout(function () { [].forEach.call(dec.querySelectorAll('.cbc-borr-bar i'), function (b) { b.style.width = b.getAttribute('data-w') + '%'; }); }, 60); }
  var mlCache = null; try { var c = JSON.parse(sessionStorage.getItem('cbcDecML') || 'null'); if (c && Date.now() - c.t < 12e5) mlCache = c.m; } catch (e) { }
  drawBorr(mlCache && mlCache.length ? mlCache : DEF);
  if (!mlCache && nDec) crawl(nDec.href, 5).then(function (list) {
    var set = {};
    list.forEach(function (p) { p.v.forEach(function (v) { v.o.forEach(function (o) { var m = String(o).match(/(\d+(?:[.,]\d+)?)\s*ml\b/i); if (m) { var n = parseFloat(m[1].replace(',', '.')); if (n > 0 && n <= 50) set[n] = 1; } }); }); });
    var mls = Object.keys(set).map(Number).sort(function (a, b) { return a - b; });
    try { sessionStorage.setItem('cbcDecML', JSON.stringify({ t: Date.now(), m: mls })); } catch (e) { }
    if (mls.length) drawBorr(mls);
  });

  /* ---------- 2. guia: categorias do painel + filtros ao vivo + produtos reais ---------- */
  var CHEV = '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  /* filtros por tipo de categoria: "sub" = subcategoria do painel (só aparece se existir), "kw" = palavra no nome do produto */
  var CFG = [
    { re: /perfum/i, f: [
      { l: 'Para quem', o: [['Feminino', { sub: /femin/i }], ['Masculino', { sub: /mascul/i }]] },
      { l: 'Tipo', o: [['Importados', { sub: /import/i }], ['Contratipos', { sub: /contratipo/i }], ['Decants', { dec: 1 }]] }] },
    { re: /skin|cuidad|creme|pele/i, f: [
      { l: 'Área', o: [['Rosto', { sub: /rosto|facial/i }], ['Corpo', { sub: /corpo/i }]] },
      { l: 'Necessidade', o: [['Hidratação', { sub: /hidrat/i }], ['Tratamento', { sub: /tratam/i }]] }] },
    { re: /cabel|hair/i, f: [
      { l: 'Necessidade', o: [['Hidratação', { kw: /hidrat|umect|m[aá]scara/i }], ['Nutrição', { kw: /nutri|[oó]leo|frizz/i }], ['Reconstrução', { kw: /reconst|repar|queratin/i }], ['Finalização', { kw: /finaliz|leave|pentear|defini/i }]] }] },
    { re: /beleza|maquia|make/i, f: [
      { l: 'Tipo', o: [['Maquiagem', { sub: /maquia|make/i }]] }] },
    { re: /kit|combo|presente/i, f: [
      { l: 'Ocasião', o: [['Presentes', { sub: /present/i }], ['Combos', { sub: /combo|econ/i }], ['Edições limitadas', { sub: /limitad|exclusiv/i }]] }] }
  ];
  /* ordem e nomes iguais ao menu do painel; categoria sem filtro conhecido entra só com "Todos" */
  var CATS = tree.filter(function (n) { return n !== nDec; }).map(function (n) {
    var c = null; CFG.forEach(function (x) { if (!c && x.re.test(n.name)) c = x; });
    var f = (c ? c.f : []).map(function (g) {
      return { l: g.l, o: g.o.filter(function (o) { var r = o[1]; return r.kw || (r.dec ? !!nDec : !!kid(n, r.sub)); }) };
    }).filter(function (g) { return g.o.length; });
    return { node: n, f: f, cat: !!c || !!(n.kids && n.kids.length) };
  }).filter(function (x) { return x.cat; }); /* links de página (Quem somos, políticas) no menu principal ficam fora do guia */
  var WA = (document.querySelector('a[href*="wa.me"],a[href*="api.whatsapp"],a[href*="whatsapp.com/send"]') || {}).href || '';
  var gu = document.createElement('section'); gu.className = 'cbc-sec cbc-guia';
  gu.innerHTML = '<div class="cbc-sec-in"><div class="cbc-gd"><div class="cbc-gd-l"><span class="cbc-gd-lb">Comece por aqui</span><h2 class="cbc-gd-h">O que você procura hoje?</h2><ul class="cbc-gd-list">' +
    CATS.map(function (c, i) { return '<li><button type="button" data-i="' + i + '"><small>' + (i < 9 ? '0' : '') + (i + 1) + '</small>' + esc(c.node.name) + CHEV + '</button></li>'; }).join('') +
    '</ul></div><div class="cbc-gd-r"></div></div></div>';
  var gr = gu.querySelector('.cbc-gd-r'), G = { i: 0, sel: [] }, reqN = 0;
  function pickCat(i, scroll) {
    G = { i: i, sel: CATS[i].f.map(function () { return -1; }) };
    [].forEach.call(gu.querySelectorAll('.cbc-gd-list button'), function (b) { b.classList.toggle('on', +b.getAttribute('data-i') === i); });
    drawPanel(); load();
    if (scroll && innerWidth < 992) gr.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function drawPanel() {
    var c = CATS[G.i];
    gr.innerHTML = '<div class="cbc-gd-top"><h3 class="cbc-gd-t">' + esc(c.node.name) + '</h3><a class="cbc-gd-all" href="' + c.node.href + '">Ver todos' + CHEV + '</a></div>' +
      c.f.map(function (g, gi) { return '<div class="cbc-gd-f"><span>' + esc(g.l) + '</span><div class="cbc-gd-ch" data-g="' + gi + '"><button type="button" data-o="-1" class="on">Todos</button>' + g.o.map(function (o, oi) { return '<button type="button" data-o="' + oi + '">' + esc(o[0]) + '</button>'; }).join('') + '</div></div>'; }).join('') +
      '<div class="cbc-gd-res"></div>';
    [].forEach.call(gr.querySelectorAll('.cbc-gd-ch'), function (row) {
      var gi = +row.getAttribute('data-g');
      [].forEach.call(row.querySelectorAll('button'), function (b) {
        b.onclick = function () { G.sel[gi] = +b.getAttribute('data-o'); [].forEach.call(row.querySelectorAll('button'), function (x) { x.classList.toggle('on', x === b); }); load(); };
      });
    });
  }
  function load() {
    var c = CATS[G.i], base = c.node, subs = [], kw = null, n = ++reqN, res = gr.querySelector('.cbc-gd-res');
    c.f.forEach(function (g, gi) { var k = G.sel[gi]; if (k < 0) return; var r = g.o[k][1]; if (r.dec) base = nDec; if (r.kw) kw = r.kw; if (r.sub) subs.push(r.sub); });
    var nodes = subs.map(function (re) { return kid(base, re); });
    var see = nodes.length === 1 && nodes[0] ? nodes[0] : base, all = gr.querySelector('.cbc-gd-all'); all.href = see.href;
    res.innerHTML = '<div class="cbc-gd-sk"></div><div class="cbc-gd-sk"></div><div class="cbc-gd-sk"></div><div class="cbc-gd-sk"></div>';
    if (nodes.some(function (x) { return !x; })) return setTimeout(function () { if (n === reqN) showRes(res, [], see); }, 250);
    Promise.all([crawl(base.href)].concat(nodes.map(function (x) { return crawl(x.href); }))).then(function (ls) {
      if (n !== reqN) return;
      var pool = ls[0];
      ls.slice(1).forEach(function (l) { var ids = {}; l.forEach(function (x) { ids[x.id] = 1; }); pool = pool.filter(function (x) { return ids[x.id]; }); });
      if (kw) pool = pool.filter(function (x) { return kw.test(x.name); });
      pool = pool.filter(function (x) { return x.v.some(function (v) { return v.ok; }); });
      showRes(res, pool.slice(0, 4), see);
    });
  }
  function showRes(res, list, see) {
    if (!list.length) {
      res.innerHTML = '<div class="cbc-gd-empty"><p><b>Nenhum produto nessa seleção por enquanto.</b>Veja tudo o que já temos ou fale com a gente que ajudamos a escolher.</p><div><a href="' + see.href + '">Ver ' + esc(see.name) + '</a>' + (WA ? '<a target="_blank" rel="noopener" href="' + WA + '">WhatsApp</a>' : '') + '</div></div>';
      return;
    }
    res.innerHTML = list.map(function (x, k) {
      var av = x.v.filter(function (v) { return v.ok; }), min = Math.min.apply(null, av.map(function (v) { return v.price; })), multi = x.v.length > 1;
      return '<article class="cbc-gd-c" style="animation-delay:' + (k * .06) + 's"><a class="im" href="' + x.url + '">' + (x.img ? '<img src="' + x.img + '" alt="" loading="lazy">' : '') + '</a><a class="nm" href="' + x.url + '">' + esc(x.name) + '</a><span class="pr">' + (multi ? '<small>a partir de</small>' : '') + brl(min) + '</span>' +
        (multi ? '<a class="add" href="' + x.url + '">Ver opções</a>' : '<button type="button" class="add" data-p="' + x.id + '" data-o="' + esc(JSON.stringify(av[0].o)) + '">Comprar</button>') + '</article>';
    }).join('');
    [].forEach.call(res.querySelectorAll('button.add'), function (b) { b.onclick = function () { addCart(b); }; });
  }
  /* carrinho do próprio tema: mesmo POST do botão nativo, depois abre a sacola */
  function addCart(b) {
    var o = []; try { o = JSON.parse(b.getAttribute('data-o')); } catch (e) { }
    var body = 'add_to_cart=' + encodeURIComponent(b.getAttribute('data-p')) + '&quantity=1' + o.map(function (v, i) { return '&variation%5B' + i + '%5D=' + encodeURIComponent(v); }).join('') + '&add_to_cart_enhanced=1';
    b.disabled = true; b.textContent = 'Incluindo…';
    fetch('/comprar/', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'X-Requested-With': 'XMLHttpRequest' }, body: body })
      .then(function (r) { return r.json(); }).catch(function () { return null; }).then(function (res) {
        if (!res || !res.success) { b.textContent = res && res.error_code === 'out_of_stock' ? 'Esgotado' : 'Tente de novo'; setTimeout(function () { b.textContent = 'Comprar'; b.disabled = false; }, 2200); return; }
        try {
          var list = document.querySelector('.js-ajax-cart-list'); if (list && res.html_cart_items) list.innerHTML = res.html_cart_items;
          [].forEach.call(document.querySelectorAll('.js-empty-ajax-cart'), function (e) { e.style.display = 'none'; });
          [].forEach.call(document.querySelectorAll('.js-visible-on-cart-filled'), function (e) { if (e.style.display === 'none') e.style.display = ''; });
          if (window.LS && LS.refreshTotals) LS.refreshTotals(res);
          var c = res.cart || {}, sub = c.subtotal_short || c.total_short, tot = c.total_short || sub;
          if (sub) [].forEach.call(document.querySelectorAll('#modal-cart .js-ajax-cart-total,.js-cart-widget-total'), function (e) { e.textContent = sub; });
          if (tot) [].forEach.call(document.querySelectorAll('#modal-cart .js-cart-total'), function (e) { e.textContent = tot; });
          var q = (c.items || c.products || []).reduce(function (s, i) { return s + (+i.quantity || 1); }, 0);
          if (q) [].forEach.call(document.querySelectorAll('.js-cart-widget-amount'), function (e) { e.textContent = q; });
          var a = document.querySelector('a.js-modal-open[data-toggle="#modal-cart"]'); if (a) a.click();
        } catch (e) { }
        b.textContent = 'Pronto!'; b.classList.add('ok'); setTimeout(function () { b.textContent = 'Comprar'; b.classList.remove('ok'); b.disabled = false; }, 2200);
      });
  }
  [].forEach.call(gu.querySelectorAll('.cbc-gd-list button'), function (b) { b.onclick = function () { pickCat(+b.getAttribute('data-i'), 1); }; });
  if (CATS.length) pickCat(0);
  var CFGn = CATS.length;

  /* posição: decant depois da 1ª seção de produtos; guia depois da 2ª */
  var prodSecs = [].filter.call(document.querySelectorAll('[class*="js-section-products-"]'), function (s) { return s.offsetParent !== null; });
  var a1 = prodSecs[0], a2 = prodSecs[1] || prodSecs[0];
  if (a1) a1.parentNode.insertBefore(dec, a1.nextSibling); else document.querySelector('.cf, footer').before(dec);
  if (CFGn) { if (a2 && a2 !== a1) a2.parentNode.insertBefore(gu, a2.nextSibling); else dec.parentNode.insertBefore(gu, dec.nextSibling); }

  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { dec.__seen = 1; fillBars(); io.disconnect(); } }); }, { threshold: .3 });
  io.observe(dec);
})();

/* ---------- ajustes do celular: banner informativo passando sozinho, cards sem vão, perks do rodapé ---------- */
(function () {
  if (window.__cbcMob) return; window.__cbcMob = 1;
  var st = document.createElement('style'); st.id = 'cbc-mob-css';
  st.textContent = '@media (max-width:991px){.section-informative-banners .swiper-slide>.row{justify-content:center;flex-wrap:nowrap}.section-informative-banners .swiper-slide .col.pl-3{flex:0 1 auto!important;width:auto!important}}'
    + '@media (max-width:767px){.js-item-product .item-price-container{min-height:0!important}.js-item-product .item-description>.item-link{flex:1 1 auto!important}.js-item-product .item-link>.item-actions{margin-top:auto!important;padding-top:12px!important}'
    + '.cf .cf-perks{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px!important;max-width:340px;margin-left:auto!important;margin-right:auto!important}.cf .cf-perks li{display:flex!important;flex-direction:column;align-items:center;justify-content:flex-start;gap:6px!important;text-align:center;font-size:11.5px!important;line-height:1.35!important}}';
  document.head.appendChild(st);
  if (!window.matchMedia('(max-width:991px)').matches) return;
  var tries = 0, t = setInterval(function () {
    var el = document.querySelector('.js-informative-banners'), sw = el && el.swiper;
    if (!sw && ++tries < 25) return; clearInterval(t); if (!sw) return;
    var one = innerWidth < 768;
    sw.params.slidesPerView = one ? 1 : 2; sw.params.spaceBetween = one ? 0 : 20; sw.update();
    if (sw.slideToLoop) sw.slideToLoop(0, 0);
    var go = function () { sw.slideNext(600); }, it = setInterval(go, 4000);
    el.addEventListener('touchstart', function () { clearInterval(it); }, { passive: true });
    el.addEventListener('touchend', function () { clearInterval(it); it = setInterval(go, 4000); }, { passive: true });
  }, 300);
})();
