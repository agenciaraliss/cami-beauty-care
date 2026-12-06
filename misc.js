(function () {
  /* ---------- Contato, 404 e Minha conta (login, cadastro, senha, pedidos, dados) ---------- */
  var B = document.body.className;
  var isContact = /template-contact/.test(B), is404 = /template-404/.test(B), isAcc = /template-account/.test(B);
  if (window.__cbcMisc || !(isContact || is404 || isAcc)) return; window.__cbcMisc = 1;
  var ph = document.querySelector('.page-header');
  var css = `
.template-contact .page-header,.template-404 .page-header,[class*="template-account"] .page-header{display:none!important}
.cbc-mh{padding:40px 20px 34px;text-align:center;background:color-mix(in srgb,#E8D3C0 32%,var(--main-background));box-shadow:0 0 0 100vmax color-mix(in srgb,#E8D3C0 32%,var(--main-background));clip-path:inset(0 -100vmax);margin:0 0 40px}
.cbc-mh-bc{display:flex;justify-content:center;gap:8px;margin:0 0 12px;font:600 11px/1 var(--body-font);letter-spacing:.16em;text-transform:uppercase;color:#A97C50}
.cbc-mh-bc a{color:inherit!important;text-decoration:none!important;opacity:.75}
.cbc-mh h1{margin:0;font:500 42px/1.1 var(--body-font);letter-spacing:-.02em;color:var(--main-foreground)}
.cbc-mh p{margin:12px auto 0;max-width:46ch;font:400 15px/1.6 var(--body-font);color:color-mix(in srgb,var(--main-foreground) 70%,transparent)}
.cbc-mh i{display:block;width:44px;height:1px;margin:18px auto 0;background:var(--label-background)}
/* formulários (contato e conta) */
.contact-page form,.account-page form{font-family:var(--body-font)}
.contact-page label,.account-page label,.contact-page .form-label,.account-page .form-label{display:block;margin:0 0 7px!important;font:700 10.5px/1 var(--body-font)!important;letter-spacing:.16em;text-transform:uppercase;color:#A97C50!important}
.contact-page .form-group,.account-page .form-group{margin:0 0 16px!important}
.contact-page .form-control,.account-page .form-control,.account-page input[type=text],.account-page input[type=email],.account-page input[type=password],.account-page input[type=tel]{height:50px!important;border-radius:14px!important;border:1px solid color-mix(in srgb,#C9AD95 60%,transparent)!important;background:#fff!important;padding:0 16px!important;font:500 15px var(--body-font)!important;color:var(--main-foreground)!important;box-shadow:none!important;transition:border-color .2s,box-shadow .2s}
.contact-page textarea.form-control{height:140px!important;padding:14px 16px!important;resize:vertical}
.contact-page .form-control:focus,.account-page .form-control:focus,.account-page input:focus{border-color:#A97C50!important;box-shadow:0 0 0 4px color-mix(in srgb,#C9AD95 25%,transparent)!important;outline:0}
.contact-page .btn-primary,.account-page .btn-primary{height:52px!important;border:0!important;border-radius:999px!important;background:var(--main-foreground)!important;color:#fff!important;font:700 12px/52px var(--body-font)!important;letter-spacing:.18em;text-transform:uppercase;padding:0 24px!important;transition:background .25s}
.contact-page .btn-primary:hover,.account-page .btn-primary:hover{background:#A97C50!important}
.account-page a,.contact-page form a{color:#A97C50!important;text-decoration:underline;text-underline-offset:3px}
.account-page .alert,.contact-page .alert{border-radius:14px!important;border:0!important;font:500 14px/1.5 var(--body-font)!important}
/* contato */
.cbc-ct2{display:grid;grid-template-columns:minmax(0,380px) minmax(0,1fr);gap:28px;max-width:1080px;margin:0 auto 70px;align-items:start}
.cbc-ct2-info{display:grid;gap:12px}
.cbc-ct2-info a,.cbc-ct2-info div{display:grid;grid-template-columns:48px 1fr;gap:14px;align-items:center;padding:18px;border-radius:18px;background:#fff;box-shadow:0 0 0 1px color-mix(in srgb,#C9AD95 30%,transparent);text-decoration:none!important;transition:box-shadow .25s,transform .25s}
.cbc-ct2-info a:hover{box-shadow:0 0 0 1px #A97C50;transform:translateY(-2px)}
.cbc-ct2-info i{width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,#E8D3C0 55%,#fff);color:var(--main-foreground)}
.cbc-ct2-info svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.cbc-ct2-info span{min-width:0}
.cbc-ct2-info small{display:block;font:700 10px/1 var(--body-font);letter-spacing:.18em;text-transform:uppercase;color:#A97C50;margin-bottom:6px}
.cbc-ct2-info b{display:block;font:600 15px/1.3 var(--body-font);color:var(--main-foreground);overflow:hidden;text-overflow:ellipsis}
.cbc-ct2-form{padding:32px 34px;border-radius:24px;background:#fff;box-shadow:0 0 0 1px color-mix(in srgb,#C9AD95 30%,transparent),0 40px 70px -60px color-mix(in srgb,var(--main-foreground) 70%,transparent)}
.cbc-ct2-form h2{margin:0 0 6px;font:600 22px/1.2 var(--body-font);color:var(--main-foreground)}
.cbc-ct2-form>p{margin:0 0 22px;font:400 14px/1.5 var(--body-font);color:color-mix(in srgb,var(--main-foreground) 65%,transparent)}
.cbc-ct2-form form{max-width:none!important}
/* conta */
.account-page .container>.row{justify-content:center}
.account-page .col-md-5,.account-page .col-md-6,.account-page .col-md-8{flex:0 0 100%!important;max-width:460px!important}
.cbc-acc-card{padding:32px 30px;border-radius:24px;background:#fff;box-shadow:0 0 0 1px color-mix(in srgb,#C9AD95 30%,transparent),0 40px 70px -60px color-mix(in srgb,var(--main-foreground) 70%,transparent);margin-bottom:60px}
.cbc-acc-wide .account-page .col-md-5,.cbc-acc-wide .account-page .col-md-6,.cbc-acc-wide .account-page .col-md-8{max-width:900px!important}
.account-page table{width:100%;border-collapse:collapse;font:500 14px/1.4 var(--body-font)}
.account-page th{font:700 10.5px/1 var(--body-font);letter-spacing:.16em;text-transform:uppercase;color:#A97C50;padding:12px;text-align:left}
.account-page td{padding:14px 12px;box-shadow:0 1px 0 color-mix(in srgb,#C9AD95 30%,transparent);color:var(--main-foreground)}
/* 404 */
.cbc-404{max-width:620px;margin:0 auto 60px;text-align:center}
.cbc-404 b{display:block;font:300 120px/1 var(--body-font);letter-spacing:-.05em;color:color-mix(in srgb,#C9AD95 70%,transparent)}
.cbc-404 div{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:26px}
.cbc-404 a{display:inline-flex;align-items:center;height:50px;padding:0 26px;border-radius:999px;background:var(--main-foreground);color:#fff!important;font:700 11.5px/1 var(--body-font);letter-spacing:.16em;text-transform:uppercase;text-decoration:none!important;transition:background .25s}
.cbc-404 a:hover{background:#A97C50}
.cbc-404 a+a{background:#fff;color:var(--main-foreground)!important;box-shadow:inset 0 0 0 1px color-mix(in srgb,#C9AD95 70%,transparent)}
.cbc-404 form{display:flex;gap:8px;max-width:440px;margin:26px auto 0;padding:6px;border-radius:999px;background:#fff;box-shadow:inset 0 0 0 1px color-mix(in srgb,#C9AD95 55%,transparent)}
.cbc-404 input{flex:1;min-width:0;height:44px;border:0;background:transparent;padding:0 16px;font:500 15px var(--body-font);color:var(--main-foreground);outline:0}
.cbc-404 button{height:44px;padding:0 20px;border:0;border-radius:999px;background:var(--main-foreground);color:#fff;font:700 11px/1 var(--body-font);letter-spacing:.14em;text-transform:uppercase;cursor:pointer}
@media (max-width:767px){
  .cbc-mh{padding:28px 0 24px;margin-bottom:26px}
  .cbc-mh h1{font-size:30px}
  .cbc-ct2{grid-template-columns:minmax(0,1fr);gap:18px;margin-bottom:50px}
  .cbc-ct2-form{padding:24px 20px;border-radius:20px}
  .cbc-acc-card{padding:24px 20px;border-radius:20px}
  .cbc-404 b{font-size:84px}
  .cbc-404 input,.contact-page .form-control,.account-page .form-control,.account-page input{font-size:16px!important}
}
`;
  var st = document.createElement('style'); st.id = 'cbc-misc-css'; st.textContent = css; document.head.appendChild(st);
  function esc(s) { var d = document.createElement('div'); d.textContent = s == null ? '' : String(s); return d.innerHTML; }
  var title = ph ? ((ph.querySelector('h1') || ph).textContent || '').trim() : '';
  var sub = '';
  if (is404) { title = 'Página não encontrada'; sub = 'O endereço que você abriu não existe ou foi alterado. Que tal continuar por aqui?'; }
  if (isContact) sub = 'Fale com a gente pelo canal que preferir. Respondemos o quanto antes.';
  if (ph) {
    var hero = document.createElement('div'); hero.className = 'cbc-mh';
    hero.innerHTML = '<nav class="cbc-mh-bc"><a href="/">Início</a><span>/</span><span>' + esc(isAcc ? 'Minha conta' : title) + '</span></nav><h1>' + esc(title) + '</h1>' + (sub ? '<p>' + esc(sub) + '</p>' : '') + '<i></i>';
    ph.parentNode.insertBefore(hero, ph);
  }

  if (isContact) {
    var page = document.querySelector('.contact-page'), form = page && page.querySelector('form');
    if (page && form) {
      /* canais vindos do painel (rodapé nativo + botão de WhatsApp) */
      var q = function (s) { return document.querySelector(s); };
      var wa = (q('a[href*="wa.me"],a[href*="api.whatsapp"],a[href*="whatsapp.com/send"]') || {}).href || '';
      var mail = (q('a[href^="mailto:"]') || {}).href || '';
      var tel = (q('footer a[href^="tel:"], .contact-page a[href^="tel:"]') || {}).href || '';
      var ig = (q('footer a[href*="instagram.com"]') || {}).href || '';
      var waNum = '', m = wa.match(/(?:wa\.me\/|phone=)(\d{10,13})/); if (m) { var n = m[1].replace(/^55/, ''); waNum = '(' + n.slice(0, 2) + ') ' + n.slice(2, n.length - 4) + '-' + n.slice(-4); }
      var igH = ig ? '@' + (new URL(ig).pathname.split('/').filter(Boolean)[0] || '') : '';
      var I = {
        wa: '<svg viewBox="0 0 24 24"><path d="M12 3.6a8.4 8.4 0 0 0-7.2 12.7L3.6 20.4l4.2-1.1A8.4 8.4 0 1 0 12 3.6Z"/><path d="M9.2 8.6c.2-.4.5-.4.7-.4h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c.6 1.1 1.5 2 2.6 2.6l.6-.5c.2-.1.4-.2.6-.1l1.6.7c.4.1.4.3.4.5v.5c0 .2 0 .5-.4.7-.5.3-1.4.6-2.4.3-1.6-.5-3.6-2.5-4.1-4.1-.3-1 0-1.9.3-2.4Z"/></svg>',
        mail: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m4.5 7 7.5 6 7.5-6"/></svg>',
        tel: '<svg viewBox="0 0 24 24"><path d="M6.6 3.8 9 4.3l1.2 3.4-1.8 1.4a12 12 0 0 0 6.5 6.5l1.4-1.8 3.4 1.2.5 2.4c-.6 1.4-2 2.3-3.5 2.1C10.4 18.8 5.2 13.6 4.5 7.3c-.2-1.5.7-2.9 2.1-3.5Z"/></svg>',
        ig: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.6"/><circle cx="16.9" cy="7.1" r=".6"/></svg>'
      };
      var items = [];
      if (wa) items.push('<a href="' + wa + '" target="_blank" rel="noopener"><i>' + I.wa + '</i><span><small>WhatsApp</small><b>' + esc(waNum || 'Chamar no WhatsApp') + '</b></span></a>');
      if (mail) items.push('<a href="' + mail + '"><i>' + I.mail + '</i><span><small>E-mail</small><b>' + esc(mail.replace(/^mailto:/, '').split('?')[0]) + '</b></span></a>');
      if (tel && !wa) items.push('<a href="' + tel + '"><i>' + I.tel + '</i><span><small>Telefone</small><b>' + esc(tel.replace(/^tel:/, '')) + '</b></span></a>');
      if (ig) items.push('<a href="' + ig + '" target="_blank" rel="noopener"><i>' + I.ig + '</i><span><small>Instagram</small><b>' + esc(igH) + '</b></span></a>');
      var wrap = document.createElement('div'); wrap.className = 'cbc-ct2';
      wrap.innerHTML = '<div class="cbc-ct2-info">' + items.join('') + '</div><div class="cbc-ct2-form"><h2>Envie uma mensagem</h2><p>Preencha os campos e a gente retorna pelo seu e-mail ou telefone.</p></div>';
      wrap.querySelector('.cbc-ct2-form').appendChild(form);
      page.insertBefore(wrap, page.firstChild);
      var oldRow = page.querySelector('.container > .row'); if (oldRow) oldRow.style.display = 'none';
      if (!items.length) wrap.style.gridTemplateColumns = 'minmax(0,640px)', wrap.style.justifyContent = 'center';
    }
  }

  if (isAcc) {
    var ap = document.querySelector('.account-page');
    if (ap) {
      var col = ap.querySelector('.container > .row > [class*="col-"]');
      if (col && !col.querySelector('.cbc-acc-card')) {
        var card = document.createElement('div'); card.className = 'cbc-acc-card';
        while (col.firstChild) card.appendChild(col.firstChild);
        col.appendChild(card);
      }
      if (ap.querySelector('table') || /orders|order|addresses|info/.test(B)) document.body.classList.add('cbc-acc-wide');
    }
  }

  if (is404 && ph) {
    var box = document.createElement('div'); box.className = 'cbc-404';
    box.innerHTML = '<b>404</b><form action="/search/" method="get"><input name="q" type="search" placeholder="O que você procura?" aria-label="Buscar"><button type="submit">Buscar</button></form><div><a href="/">Voltar ao início</a><a href="/produtos/">Ver produtos</a></div>';
    var hero2 = document.querySelector('.cbc-mh'); hero2.parentNode.insertBefore(box, hero2.nextSibling);
  }
})();
