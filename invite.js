// Página do convite: o token vem depois do # (o navegador não envia essa parte a nenhum servidor).
// O mesmo link serve para todo mundo; a página mostra o caminho certo para cada aparelho:
// - Android: abre o app pelo esquema próprio; sem o app, volta para cá e mostra como instalar (Play, quando houver).
// - iPhone: abre a versão web (treinaco.app/app) já com o convite.
// - Computador: mostra um código QR (gerado aqui mesmo, sem serviço de fora) para abrir no celular.
(function () {
  var b = document.body;
  var scheme = b.getAttribute('data-scheme');
  var pkg = b.getAttribute('data-pkg');
  var play = b.getAttribute('data-play') || '';
  var m = location.hash.match(/^#([A-Za-z0-9_-]{32})$/);
  var tok = m ? m[1] : null;
  var ua = navigator.userAgent || '';
  var android = /Android/i.test(ua);
  var ios = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
  var noApp = /[?&]semapp\b/.test(location.search);

  b.setAttribute('data-state', !tok ? 'bad' : android ? 'android' : ios ? 'ios' : 'desktop');
  if (noApp && tok) b.classList.add('noapp');
  if (!tok) return;

  var page = location.origin + location.pathname;
  var link = page + '#' + tok;

  if (android) {
    var fallback = page + '?semapp=1#' + tok;
    document.getElementById('open').href = 'intent://c?t=' + tok + '#Intent;scheme=' + scheme + ';package=' + pkg +
      ';S.browser_fallback_url=' + encodeURIComponent(fallback) + ';end';
    // só aceita link da Play Store como destino de instalação
    if (/^https:\/\/play\.google\.com\//.test(play)) {
      var p = document.getElementById('play');
      p.href = play;
      p.hidden = false;
      document.getElementById('noplay').hidden = true;
      // sem o app: instalar vira a ação principal e vem primeiro
      if (noApp) {
        var o = document.getElementById('open');
        p.className = 'btn primary';
        o.className = 'btn';
        o.parentNode.insertBefore(p, o);
      }
    }
  } else if (ios) {
    document.getElementById('web').href = '/app/#c=' + tok;
  } else {
    var box = document.getElementById('qr');
    try {
      var qr = qrcode(0, 'M');
      qr.addData(link);
      qr.make();
      box.innerHTML = qr.createSvgTag({ cellSize: 6, margin: 0, scalable: true });
    } catch (e) { box.hidden = true; }
  }

  var buttons = document.querySelectorAll('[data-copy]');
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', function (e) {
      var btn = e.currentTarget;
      var done = function () { btn.textContent = 'Link copiado'; setTimeout(function () { btn.textContent = 'Copiar link do convite'; }, 2500); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(done, function () { fallbackCopy(link); done(); });
      else { fallbackCopy(link); done(); }
    });
  }
  function fallbackCopy(t) {
    var ta = document.createElement('textarea');
    ta.value = t; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (x) { /* sem permissão */ }
    ta.remove();
  }
})();
