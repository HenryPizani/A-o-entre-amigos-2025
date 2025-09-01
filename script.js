// script.js
const container = document.getElementById('rifa-container');
const resultado = document.getElementById('resultado');
let vendidos = [];

for (let i = 1; i <= 100; i++) {
  const div = document.createElement('div');
  div.classList.add('numero');
  div.textContent = i;
  div.onclick = () => selecionarNumero(i, div);
  container.appendChild(div);
}

function selecionarNumero(numero, elemento) {
  if (vendidos.includes(numero)) return;
  vendidos.push(numero);
  elemento.classList.add('vendido');
}

function sortearNumero() {
  const disponiveis = Array.from({ length: 100 }, (_, i) => i + 1).filter(n => !vendidos.includes(n));
  if (disponiveis.length === 0) {
    resultado.textContent = "Todos os números foram vendidos!";
    return;
  }
  const sorteado = disponiveis[Math.floor(Math.random() * disponiveis.length)];
  resultado.textContent = `Número sorteado: ${sorteado}`;
}