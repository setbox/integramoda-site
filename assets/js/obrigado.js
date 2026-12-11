(function () {
  var nomes = {
    ficha: ['A ficha técnica está a caminho', 'a ficha técnica', 'ficha-tecnica-de-roupa.html'],
    colecao: ['A planilha de coleção está a caminho', 'a planilha de coleção', 'planilha-colecao-de-moda.html'],
    medidas: ['A tabela de medidas está a caminho', 'a tabela de medidas', 'tabela-de-medidas-de-roupa.html']
  };
  var m = new URLSearchParams(location.search).get('material');
  if (!nomes.hasOwnProperty(m)) return;
  document.getElementById('titulo').textContent = nomes[m][0];
  var guia = document.getElementById('guia');
  guia.href = nomes[m][2];
  guia.textContent = 'Aprender a usar ' + nomes[m][1];
  if (window.gtag) gtag('event', 'generate_lead', { material: m });
})();
