const simbolos = ['🍎','🍌','🍇','🍉','🍓','🍍','🍒','🥝'];
let cartas = [];
let cartaAberta = null;
let bloqueado = false;
let jogadas = 0;
let paresEncontrados = 0;

function iniciarJogo() {
  const tabuleiro = document.getElementById('tabuleiro');
  tabuleiro.innerHTML = '';
  cartas = [...simbolos, ...simbolos];
  cartas.sort(() => Math.random() - 0.5);

  cartaAberta = null;
  bloqueado = false;
  jogadas = 0;
  paresEncontrados = 0;
  document.getElementById('contador').textContent = jogadas;

  cartas.forEach((simbolo, index) => {
    const div = document.createElement('div');
    div.className = 'carta';
    div.dataset.simbolo = simbolo;
    div.dataset.index = index;
    div.addEventListener('click', () => virarCarta(div));
    tabuleiro.appendChild(div);
  });
}

function virarCarta(carta) {
  if (bloqueado) return;
  if (carta.classList.contains('virada') || carta.classList.contains('encontrada')) return;

  carta.classList.add('virada');
  carta.textContent = carta.dataset.simbolo;

  if (!cartaAberta) {
    cartaAberta = carta;
  } else {
    jogadas++;
    document.getElementById('contador').textContent = jogadas;
    bloqueado = true;

    if (cartaAberta.dataset.simbolo === carta.dataset.simbolo) {
      cartaAberta.classList.add('encontrada');
      carta.classList.add('encontrada');
      cartaAberta = null;
      bloqueado = false;
      paresEncontrados++;

      if (paresEncontrados === simbolos.length) {
        setTimeout(() => alert('Parabéns! Você venceu em ' + jogadas + ' jogadas!'), 200);
      }
    } else {
      setTimeout(() => {
        cartaAberta.classList.remove('virada');
        cartaAberta.textContent = '';
        carta.classList.remove('virada');
        carta.textContent = '';
        cartaAberta = null;
        bloqueado = false;
      }, 800);
    }
  }
}

iniciarJogo();