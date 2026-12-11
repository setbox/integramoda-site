(function () {
  var campo = document.getElementById('busca-termo');
  var total = document.getElementById('busca-total');
  var termos = [].slice.call(document.querySelectorAll('.termo'));
  function simples(t) { return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  var textos = termos.map(function (t) { return simples(t.textContent); });
  function buscar() {
    var b = simples(campo.value.trim()), n = 0;
    termos.forEach(function (t, i) {
      var achou = textos[i].indexOf(b) !== -1;
      t.hidden = !achou;
      if (achou) n++;
    });
    total.textContent = n === 0 ? 'Nenhum termo encontrado.' : n === 1 ? '1 termo' : n + ' termos';
  }
  function mostrarAlvo() {
    var alvo = location.hash && document.getElementById(location.hash.slice(1));
    if (!alvo || !alvo.hidden) return;
    campo.value = '';
    buscar();
    alvo.scrollIntoView();
  }
  campo.addEventListener('input', buscar);
  window.addEventListener('hashchange', mostrarAlvo);
  document.getElementById('busca').addEventListener('submit', function (e) { e.preventDefault(); });
  buscar();
})();
