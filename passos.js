// Passo a passo da Play (teste fechado) em treinaco.app/baixar e no convite (/c): um passo aberto por vez.
// O passo atual fica salvo neste aparelho (vale para as duas páginas: entrar no grupo é o mesmo passo).
(function () {
  // Um passo aberto por vez. Os feitos ficam recolhidos com "Feito" e podem ser reabertos.
  window.treinacoPassos = function () {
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
  };
})();
