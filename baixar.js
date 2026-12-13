// treinaco.app/baixar: mostra o caminho de instalação certo para cada aparelho (sem convite).
// Android: grupo de testadores → convite do teste fechado → Play Store, um passo de cada vez
// (o passo atual fica salvo neste aparelho). iPhone: versão web. Computador: QR desta página.
(function () {
  var b = document.body;
  var pkg = b.getAttribute('data-pkg');
  var play = b.getAttribute('data-play') || '';
  var group = b.getAttribute('data-group') || '';
  var ua = navigator.userAgent || '';
  var android = /Android/i.test(ua);
  var ios = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
  b.setAttribute('data-state', android ? 'android' : ios ? 'ios' : 'desktop');

  if (android) {
    if (/^https:\/\/play\.google\.com\/apps\/testing\//.test(play)) document.getElementById('step-optin').href = play;
    if (/^https:\/\/groups\.google\.com\/g\//.test(group)) document.getElementById('step-group').href = group;
    document.getElementById('step-store').href = 'https://play.google.com/store/apps/details?id=' + pkg;
    steps();
  } else if (!ios) {
    var box = document.getElementById('qr');
    try {
      var qr = qrcode(0, 'M');
      qr.addData(location.origin + location.pathname);
      qr.make();
      box.innerHTML = qr.createSvgTag({ cellSize: 6, margin: 0, scalable: true });
    } catch (e) { box.hidden = true; }
  }

  // Um passo aberto por vez. Os feitos ficam recolhidos com "Feito" e podem ser reabertos.
  function steps() {
    var KEY = 'treinaco:baixar:passo';
    var cur = 1;
    try { cur = Math.min(3, Math.max(1, parseInt(localStorage.getItem(KEY), 10) || 1)); } catch (e) { /* sem armazenamento: começa no 1 */ }
    var secs = document.querySelectorAll('.step');
    var bars = document.querySelectorAll('.stepper li');
    var open = cur;
    document.documentElement.className += ' js';
    function paint(scroll) {
      for (var i = 0; i < secs.length; i++) {
        var n = +secs[i].getAttribute('data-s');
        secs[i].className = 'step' + (n < cur ? ' ok' : n === cur ? ' on' : ' later') + (n === open ? ' open' : '');
        secs[i].querySelector('.sh').setAttribute('aria-expanded', n === open ? 'true' : 'false');
      }
      for (var j = 0; j < bars.length; j++) {
        var m = +bars[j].getAttribute('data-s');
        bars[j].className = m < cur ? 'ok' : m === cur ? 'on' : '';
      }
      if (scroll) { var el = document.querySelector('.step.open'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    }
    function go(n, scroll) {
      cur = n; open = n;
      try { localStorage.setItem(KEY, String(n)); } catch (e) { /* sem armazenamento */ }
      paint(scroll);
    }
    for (var i = 0; i < secs.length; i++) {
      secs[i].querySelector('.sh').addEventListener('click', function () {
        var n = +this.parentNode.getAttribute('data-s');
        open = open === n ? 0 : n; paint(false);
      });
    }
    var gos = document.querySelectorAll('[data-go]');
    for (var k = 0; k < gos.length; k++) {
      gos[k].addEventListener('click', function () { go(+this.getAttribute('data-go'), true); });
    }
    paint(false);
  }
})();
