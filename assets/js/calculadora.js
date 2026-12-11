(function () {
  var $ = function (i) { return document.getElementById(i); };
  var reais = function (v) { return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }); };
  function ler(i) {
    var e = $(i), v = parseFloat(String(e.value).replace(',', '.'));
    if (!isFinite(v)) return 0;
    return Math.min(Math.max(v, 0), Number(e.max));
  }
  function calcular() {
    var mod = ler('c-mod'), col = ler('c-col'), min = ler('c-min'), hora = ler('c-hora');
    var horas = mod * (1 + ler('c-cor') / 100) * min / 60;
    var porCol = horas * hora, ano = porCol * col, plano = {preco-padrao} * 12;
    $('r-h').textContent = horas.toLocaleString('pt-BR', { maximumFractionDigits: 1 });
    $('r-c').textContent = reais(porCol);
    $('r-a').textContent = reais(ano);
    $('r-t').textContent = 'Em um ano, redigitar custa ' + reais(ano) + '. O plano Padrão custa ' + reais(plano) + ', sem contar o token da Coleção Moda.' + (ano < plano ? ' Só pela digitação, a conta não fecha. O ganho teria de vir dos erros e dos atrasos evitados.' : '');
    var erp = $('c-erp').value;
    $('r-wa').href = 'https://wa.me/5541999073688?text=' + encodeURIComponent('Olá! Fiz a conta na calculadora da Integra Moda.\n\nModelos por coleção: ' + mod + '\nColeções por ano: ' + col + '\nCusto da redigitação por ano: ' + reais(ano) + '\nERP: ' + (erp || 'não informado') + '\n\nQuero saber o que dá para integrar.');
  }
  $('calc').addEventListener('input', calcular);
  $('calc').addEventListener('change', calcular);
  $('calc').addEventListener('submit', function (e) { e.preventDefault(); });
  calcular();
})();
