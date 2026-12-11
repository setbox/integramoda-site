(function () {
  var form = document.getElementById('formulario'), botao = form.querySelector('button'), aviso = document.getElementById('aviso');
  var campos = {
    nome: ['name', 'o nome'],
    email: ['email', 'o e-mail'],
    celular: ['phone', 'o celular, com DDD e nove dígitos, ou deixe em branco'],
    marca: ['brand', 'a marca'],
    erp: ['erp', 'o ERP'],
    colecao: ['colecao_moda', 'se usam a Coleção Moda'],
    autorizacao: ['consent', 'a autorização no fim do formulário']
  };
  document.getElementById('inicio').value = String(Date.now());
  form.addEventListener('submit', function () { botao.disabled = true; });
  window.addEventListener('pageshow', function () { botao.disabled = false; });
  var codigos = (new URLSearchParams(location.search).get('erro') || '').split(','), erros = codigos.filter(function (c) { return campos.hasOwnProperty(c); });
  if (!codigos[0]) return;
  if (erros.length) {
    var textos = erros.map(function (c) { return campos[c][1]; });
    aviso.textContent = 'Não deu para enviar. Confira ' + (textos.length > 1 ? textos.slice(0, -1).join('; ') + '; e ' + textos[textos.length - 1] : textos[0]) + '.';
    erros.forEach(function (c) { form.elements[campos[c][0]].setAttribute('aria-invalid', 'true'); });
  }
  aviso.hidden = false;
  if (erros.length) form.elements[campos[erros[0]][0]].focus();
})();
