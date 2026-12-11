(function () {
  var itens = [].slice.call(document.querySelectorAll('#teste input')), textos = JSON.parse(document.getElementById('teste').dataset.resultados);
  function contar() {
    var sim = itens.filter(function (i) { return i.checked; }).map(function (i) { return i.nextElementSibling.textContent; });
    var n = sim.length;
    document.getElementById('k-n').textContent = n + ' de ' + itens.length;
    document.getElementById('k-t').textContent = n === 0 ? 'Marque os itens para ver o resultado.' : textos[n >= 6 ? 2 : n >= 3 ? 1 : 0];
    document.getElementById('k-wa').href = 'https://wa.me/5541999073688?text=' + encodeURIComponent('Olá! Fiz o teste "Minha empresa precisa de um ' + document.getElementById('teste').dataset.sigla + '?" da Integra Moda: ' + n + ' de ' + itens.length + '.' + (n ? '\n\nAcontece aqui:\n- ' + sim.join('\n- ') : '') + '\n\nQuero conversar.');
  }
  document.getElementById('teste').addEventListener('change', contar);
  document.getElementById('teste').addEventListener('submit', function (e) { e.preventDefault(); });
  contar();
})();
