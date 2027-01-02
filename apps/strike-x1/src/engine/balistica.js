export function intervaloDisparoMs(arma) {
  const cadencia = Math.max(1, Number(arma?.cadencia || 600));
  return Math.round(60000 / cadencia);
}

export function calcularDisparo(arma, estado = {}) {
  const municaoAtual = Number(estado.municao ?? arma?.carregador ?? 30);
  if (estado.recarregando || municaoAtual <= 0) {
    return { permitido: false, motivo: municaoAtual <= 0 ? "sem_municao" : "recarregando" };
  }

  const projeteis = Math.max(1, Number(arma?.projeteis || 1));
  const dispersaoBase = Number(arma?.dispersao || 0.05);
  const fatorMovimento = estado.emMovimento ? 1.35 : 1.0;
  const fatorMira = estado.mirando ? 0.55 : 1.0;
  const dispersaoEfetiva = dispersaoBase * fatorMovimento * fatorMira;

  const tiros = Array.from({ length: projeteis }, (_, idx) => ({
    id: idx + 1,
    dano: Number(arma?.dano || 25),
    alcance: Number(arma?.alcance || 50),
    desvio: (Math.random() - 0.5) * 2 * dispersaoEfetiva,
  }));

  return {
    permitido: true,
    municaoRestante: Math.max(0, municaoAtual - 1),
    recuo: Number(arma?.recuo || 0.2),
    intervaloMs: intervaloDisparoMs(arma),
    tiros,
  };
}
