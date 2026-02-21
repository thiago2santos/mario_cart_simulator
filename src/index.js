const player1 = {
  name: "Mario",
                Velocidade: 4,
                Manobrabilidade: 3,
                Poder: 3,
  pontos: 0,
};

const player2 = {
  name: "Luigi",
  Velocidade: 3,
  Manobrabilidade: 4,
  Poder: 4,
  pontos: 0,
};

async function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

(async function main() {
  console.log("Bem-vindo ao jogo de corrida!");
})();