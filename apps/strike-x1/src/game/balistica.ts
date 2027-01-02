export function calcularBalistica(armaId: string, distancia: number): number {
  const fatorDistancia = Math.max(0.5, 1 - (distancia / 1000));
  return Math.round(40 * fatorDistancia);
}

export function executarDano(danoBase: number, zona: 'cabeca' | 'corpo' | 'perna') {
  let multiplicador = 1.0;
  if (zona === 'cabeca') multiplicador = 2.5;
  if (zona === 'perna') multiplicador = 0.75;
  
  const danoFinal = Math.round(danoBase * multiplicador);
  return {
    dano: danoFinal,
    critico: zona === 'cabeca'
  };
}
