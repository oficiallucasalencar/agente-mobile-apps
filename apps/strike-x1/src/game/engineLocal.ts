export const engineLocal = {
  iniciarPartida: () => {
    console.log('Partida local iniciada com bots');
  },
  processarDano: (alvo, dano) => {
    return Math.max(0, alvo - dano);
  }
};