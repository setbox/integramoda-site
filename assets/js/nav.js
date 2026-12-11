(function () {
  var nav = document.getElementById('site-nav');
  var menu = document.getElementById('nav-menu');
  var toggle = document.getElementById('nav-toggle');
  var hero = nav.hasAttribute('data-nav-sobre-hero') ? document.querySelector('[data-nav-hero]') : null;
  var faixa = 160, claro = [232, 235, 230], escuro = [31, 36, 48];
  function limitar(v) { return Math.min(Math.max(v, 0), 1); }
  function atualizar() {
    var p = 1;
    if (hero) p = limitar((window.scrollY - (hero.offsetHeight - nav.offsetHeight - faixa)) / faixa);
    if (!menu.hidden) p = 1;
    var t = p >= 0.5 ? 1 : 0;
    var cor = claro.map(function (c, i) { return Math.round(c + (escuro[i] - c) * t); });
    // The layers skip the mid-grey band at the moment the text flips, so the links
    // never sit on a background where neither text color reaches AA.
    var camada = p < 0.5 ? p * 0.7 : 0.6 + (p - 0.5) * 0.8;
    nav.style.setProperty('--nav-p', camada.toFixed(3));
    nav.style.setProperty('--nav-t', t.toFixed(3));
    nav.style.setProperty('--nav-fg', 'rgb(' + cor.join(', ') + ')');
  }
  var pedido = false;
  function agendar() {
    if (pedido) return;
    pedido = true;
    requestAnimationFrame(function () { pedido = false; atualizar(); });
  }
  function abrirMenu(aberto) {
    menu.hidden = !aberto;
    toggle.setAttribute('aria-expanded', String(aberto));
    toggle.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    if (aberto) menu.querySelector('a').focus();
    atualizar();
  }
  toggle.addEventListener('click', function () { abrirMenu(menu.hidden); });
  menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { abrirMenu(false); }); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || menu.hidden) return;
    abrirMenu(false);
    toggle.focus();
  });
  document.addEventListener('click', function (e) {
    if (!menu.hidden && !nav.contains(e.target)) abrirMenu(false);
  });
  window.addEventListener('scroll', agendar, { passive: true });
  window.addEventListener('resize', function () {
    if (window.innerWidth >= 960 && !menu.hidden) abrirMenu(false);
    agendar();
  });
  atualizar();

  var volta = document.querySelector('.volta-indice');
  var indice = document.getElementById('indice');
  if (volta && indice && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (e) {
      volta.classList.toggle('on', !e[0].isIntersecting && e[0].boundingClientRect.top < 0);
    }).observe(indice);
  }
})();

function abrirPerguntaDoLink() {
    if (!location.hash) return;
    var alvo = document.getElementById(location.hash.slice(1));
    if (alvo && alvo.tagName === 'DETAILS') {
      alvo.open = true;
      alvo.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }
  window.addEventListener('hashchange', abrirPerguntaDoLink);
  abrirPerguntaDoLink();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(abrirPerguntaDoLink);
