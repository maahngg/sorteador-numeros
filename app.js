function sortear() {
  let quantidade = parseInt(document.getElementById('quantidade').value);
  let numeroMinimo = parseInt(document.getElementById('de').value);
  let numeroMaximo = parseInt(document.getElementById('ate').value);

  if (numeroMinimo >= numeroMaximo) {
    alert('O valor mínimo deve ser menor que o valor máximo.');
    return;
  }
  
  let numerosSorteados = [];
  let numero;
  
    if (quantidade > (numeroMaximo - numeroMinimo + 1)) {
      alert('A quantidade de números a serem sorteados é maior que o intervalo disponível.');
      return;
    }
  
  for (let i=0; i < quantidade; i++) {
    do{
    numero = gerarNumeroAleatorio(numeroMinimo, numeroMaximo);
    }
    while(numerosSorteados.includes(numero));
    numerosSorteados.push(numero);
  }
  
  let resultado = document.getElementById('resultado');
  resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados:  ${numerosSorteados}</label>` ;
  alterarStatusBotao();

}

function gerarNumeroAleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}


function alterarStatusBotao(){
  let botao = document.getElementById('btn-reiniciar');
  if (botao.classList.contains('container__botao-desabilitado')){
    botao.classList.remove('container__botao-desabilitado');
    botao.classList.add('container__botao');
  } else {
    botao.classList.remove('container_botao');
    botao.classList.add('container__botao-desabilitado');
  }
}

function iniciar(){
  document.getElementById('quantidade').value = '';
  document.getElementById('de').value = '';
  document.getElementById('ate').value = '';
  document.getElementById('resultado').innerHTML = `<label class="texto__paragrafo">Números sorteados:  nenhum até agora</label>` ;
  numerosSorteados = [];
}

function reiniciar() {
  iniciar();
  alterarStatusBotao();
}

iniciar();