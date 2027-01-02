export const calcularDano = (arma, distancia, zonaImpacto, temColete, temCapacete) => {
  let danoBase = arma.dano || 25;
  if (zonaImpacto === 'cabeca' && !temCapacete) {
    danoBase *= 2.5;
  } else if (zonaImpacto === 'cabeca' && temCapacete) {
    danoBase *= 1.5;
  } else if (zonaImpacto === 'peito' && temColete) {
    danoBase *= 0.7;
  }
  const fatorDistancia = Math.max(0.4, 1 - (distancia / 100));
  return Math.round(danoBase * fatorDistancia);
};