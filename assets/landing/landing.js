// Treinaço · landing page. Sem dependências. Tudo é melhoria progressiva: sem este script a página funciona inteira.
(() => {
  'use strict';
  const doc = document.documentElement;
  const calmo = matchMedia('(prefers-reduced-motion: reduce)');
  const mouse = matchMedia('(hover: hover) and (pointer: fine)');
  const celular = matchMedia('(max-width: 899.98px)');
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // ---- imagens: aparecem suavemente quando terminam de carregar
  for (const img of $$('img.fade')) {
    if (img.complete && img.naturalWidth) continue;
    img.classList.add('esperando');
    const pronto = () => img.classList.remove('esperando');
    img.addEventListener('load', pronto, { once: true });
    img.addEventListener('error', pronto, { once: true });
  }

  // ---- revelar ao rolar: só esconde o que ainda está abaixo da tela (nada pisca)
  const reveals = $$('.reveal');
  if (!calmo.matches && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('entrou');
        io.unobserve(e.target);
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    const alturaTela = innerHeight;
    for (const el of reveals) {
      if (el.getBoundingClientRect().top < alturaTela * 0.92) continue;
      // dentro de uma faixa que rola para o lado (cartões no celular), o item pode nunca "entrar" na vertical
      const lado = el.parentElement;
      if (lado && lado.scrollWidth > lado.clientWidth + 1) continue;
      el.classList.add('espera');
      io.observe(el);
    }
  }

  // ---- topo: fundo ao rolar, some ao descer e volta ao subir
  const topo = $('#topo-barra');
  const btnMenu = $('.menu-btn');
  const menu = $('#menu');
  let ultimoY = scrollY, pedido = false;
  const medirTopo = () => doc.style.setProperty('--topo', `${topo.offsetHeight}px`);
  const aoRolar = () => {
    pedido = false;
    const y = scrollY;
    topo.classList.toggle('rolou', y > 8);
    if (!topo.classList.contains('aberto')) {
      const descendo = y > ultimoY + 4, subindo = y < ultimoY - 4;
      if (descendo && y > 480) topo.classList.add('some');
      else if (subindo || y < 120) topo.classList.remove('some');
    }
    ultimoY = y;
  };
  addEventListener('scroll', () => { if (!pedido) { pedido = true; requestAnimationFrame(aoRolar); } }, { passive: true });
  addEventListener('resize', medirTopo, { passive: true });
  medirTopo(); aoRolar();

  // ---- menu do celular
  const abrir = (sim) => {
    topo.classList.toggle('aberto', sim);
    doc.classList.toggle('menu-aberto', sim);
    btnMenu.setAttribute('aria-expanded', String(sim));
    btnMenu.setAttribute('aria-label', sim ? 'Fechar menu' : 'Abrir menu');
    if (sim) { topo.classList.remove('some'); $('a', menu)?.focus({ preventScroll: true }); }
  };
  btnMenu.addEventListener('click', () => abrir(btnMenu.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) abrir(false); });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && topo.classList.contains('aberto')) { abrir(false); btnMenu.focus(); }
  });
  celular.addEventListener('change', () => abrir(false));
  // fora do celular o painel não existe: o menu fica em linha, sempre acessível
  const ajustarMenu = () => { menu.inert = celular.matches && !topo.classList.contains('aberto'); };
  new MutationObserver(ajustarMenu).observe(topo, { attributes: true, attributeFilter: ['class'] });
  celular.addEventListener('change', ajustarMenu);
  ajustarMenu();

  // ---- link da seção em que a pessoa está
  const links = new Map($$('.menu a[href^="#"]').map((a) => [a.getAttribute('href').slice(1), a]));
  if ('IntersectionObserver' in window) {
    const ioSecao = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        const a = links.get(e.target.id);
        if (!a) continue;
        if (e.isIntersecting) { for (const l of links.values()) l.removeAttribute('aria-current'); a.setAttribute('aria-current', 'true'); }
        else if (a.getAttribute('aria-current')) a.removeAttribute('aria-current');
      }
    }, { rootMargin: '-45% 0px -50% 0px' });
    for (const id of links.keys()) { const s = document.getElementById(id); if (s) ioSecao.observe(s); }
  }

  // ---- botão flutuante (celular): aparece depois do topo, some no fim da página
  const flut = $('.flutuante');
  if (flut && 'IntersectionObserver' in window) {
    const visiveis = new Set();
    const ioCta = new IntersectionObserver((entradas) => {
      for (const e of entradas) e.isIntersecting ? visiveis.add(e.target) : visiveis.delete(e.target);
      flut.classList.toggle('mostrar', visiveis.size === 0);
    });
    for (const el of [$('.hero .acoes'), $('#baixar'), $('.rodape')]) if (el) ioCta.observe(el);
  }

  // ---- efeitos que seguem o mouse (só com mouse e sem "reduzir movimento")
  const comMouse = () => mouse.matches && !calmo.matches;
  for (const el of $$('.spot')) {
    el.addEventListener('pointermove', (e) => {
      if (!comMouse()) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  }
  for (const el of $$('.tilt')) {
    el.addEventListener('pointermove', (e) => {
      if (!comMouse()) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.classList.add('mexendo');
      el.style.setProperty('--ry', `${(x * 14).toFixed(2)}deg`);
      el.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`);
    });
    el.addEventListener('pointerleave', () => {
      el.classList.remove('mexendo');
      el.style.setProperty('--ry', '0deg');
      el.style.setProperty('--rx', '0deg');
    });
  }

  // ---- dúvidas: abrir uma fecha as outras
  const faq = $$('.faq details');
  for (const d of faq) d.addEventListener('toggle', () => { if (d.open) for (const o of faq) if (o !== d) o.open = false; });
})();
