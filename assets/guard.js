// Treinaço: não abre dentro de moldura de outro site (evita clique enganoso e página falsa por cima).
// Mesma regra do app web (web/src/lib/webguard.js). Carregado no <head>, antes de a página aparecer.
if (window.top !== window.self) document.documentElement.style.display = 'none';
