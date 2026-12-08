// Página do convite: o token vem depois do # (o navegador não envia essa parte a nenhum servidor).
// No Android, o botão abre o app pelo esquema próprio; sem o app, volta para esta página avisando.
(function () {
  var b = document.body;
  var scheme = b.getAttribute('data-scheme');
  var pkg = b.getAttribute('data-pkg');
  var m = location.hash.match(/^#([A-Za-z0-9_-]{32})$/);
  var tok = m ? m[1] : null;
  var android = /Android/i.test(navigator.userAgent);
  var noApp = /[?&]semapp\b/.test(location.search);

  b.setAttribute('data-state', !tok ? 'bad' : android ? 'ok' : 'desktop');
  if (noApp && tok) b.classList.add('noapp');
  if (!tok) return;

  var page = location.origin + location.pathname;
  var fallback = page + '?semapp=1#' + tok;
  var open = document.getElementById('open');
  open.href = 'intent://c?t=' + tok + '#Intent;scheme=' + scheme + ';package=' + pkg +
    ';S.browser_fallback_url=' + encodeURIComponent(fallback) + ';end';

  var link = page + '#' + tok;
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
