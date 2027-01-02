export const MAPA_ARENA_V1 = {
  nome: "Setor Industrial X1",
  limites: { x: 40, z: 40 },
  coberturas: [
    { id: "cov_a", x: -6, z: -10, largura: 4, profundidade: 2, altura: 2.2 },
    { id: "cov_b", x: 7, z: -14, largura: 5, profundidade: 2, altura: 2.6 },
    { id: "cov_c", x: 0, z: -22, largura: 6, profundidade: 2, altura: 3.0 },
  ],
};

export function criarEstadoCameraFPS() {
  return {
    posicao: { x: 0, y: 1.7, z: 0 },
    rotacao: { yaw: 0, pitch: 0 },
    fov: 75,
    recuoAtual: 0,
    armaAtivaId: "m4_x1",
  };
}

export function aplicarRecuoArma(estado, recuo = 0.2) {
  const recuoAtual = Math.min(1.0, (estado.recuoAtual || 0) + recuo * 0.25);
  return {
    ...estado,
    recuoAtual,
    rotacao: {
      ...estado.rotacao,
      pitch: Math.min(1.2, (estado.rotacao?.pitch || 0) + recuo * 0.04),
    },
  };
}

export function dentroDosLimites(x, z, mapa = MAPA_ARENA_V1) {
  const maxX = mapa.limites?.x ?? 40;
  const maxZ = mapa.limites?.z ?? 40;
  return Math.abs(x) <= maxX && Math.abs(z) <= maxZ;
}
