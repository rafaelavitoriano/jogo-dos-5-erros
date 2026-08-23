// Definição das áreas dos erros (coordenadas simples)
const erros = [
  {x: 50, y: 60, raio: 30},
  {x: 120, y: 150, raio: 25},
  {x: 200, y: 80, raio: 20},
  {x: 250, y: 200, raio: 30},
  {x: 180, y: 250, raio: 25}
];

let encontrados = 0;

document.getElementById("imagemErros").addEventListener("click", function(e) {
  const rect = this.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  for (let erro of erros) {
    const distancia = Math.sqrt((x - erro.x)**2 + (y - erro.y)**2);
    if (distancia < erro.raio && !erro.encontrado) {
      erro.encontrado = true;
      encontrados++;
      alert("Você encontrou um erro!");
      break;
    }
  }

  if (encontrados === 5) {
    document.getElementById("mensagem").textContent = "Parabéns! Você encontrou todos os 5 erros!";
  }
});
