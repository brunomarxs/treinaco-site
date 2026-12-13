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
    window.treinacoPassos();
  } else if (!ios) {
    var box = document.getElementById('qr');
    try {
      var qr = qrcode(0, 'M');
      qr.addData(location.origin + location.pathname);
      qr.make();
      box.innerHTML = qr.createSvgTag({ cellSize: 6, margin: 0, scalable: true });
    } catch (e) { box.hidden = true; }
  }
})();
