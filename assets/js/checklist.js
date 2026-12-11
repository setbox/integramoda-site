(function () {
  var itens = [].slice.call(document.querySelectorAll('#check input'));
  function contar() {
    var faltam = itens.filter(function (i) { return !i.checked; }).map(function (i) { return i.nextElementSibling.textContent; });
    var n = itens.length - faltam.length;
    document.getElementById('k-n').textContent = n + ' de ' + itens.length;
    document.getElementById('k-t').textContent = n === 0 ? 'Marque os itens acima para ver o resultado.' : n >= 13 ? 'Pronta. Dá para começar pelo levantamento.' : n >= 8 ? 'Quase lá. Resolva primeiro os acessos, que são o que mais atrasa.' : 'Comece arrumando os cadastros e escolhendo quem decide.';
    document.getElementById('k-wa').href = 'https://wa.me/5541999073688?text=' + encodeURIComponent('Olá! Fiz o checklist de integração da Integra Moda: ' + n + ' de ' + itens.length + '.' + (faltam.length && n ? '\n\nAinda falta:\n- ' + faltam.join('\n- ') : '') + '\n\nO meu ERP é: ');
  }
  document.getElementById('check').addEventListener('change', contar);
  contar();
})();
