export const CHAMADAS_RADIO_BATALHAO = [
  { id: "flanco_esq", indicativo: "ALPHA-2", mensagem: "Contato pelo flanco esquerdo, cobertura agora." },
  { id: "recarga", indicativo: "BRAVO-1", mensagem: "Trocando carregador, segurem a linha." },
  { id: "alvo_abatido", indicativo: "DELTA-4", mensagem: "Setor limpo, avançar com cautela." },
];

export function perfilAudioArma(classe = "Rifle") {
  const perfis = {
    Rifle: { ganho: 0.85, ecoMs: 180, grave: 0.65 },
    Espingarda: { ganho: 1.0, ecoMs: 260, grave: 0.95 },
    SMG: { ganho: 0.75, ecoMs: 120, grave: 0.5 },
    Sniper: { ganho: 0.98, ecoMs: 340, grave: 0.85 },
    Especial: { ganho: 0.82, ecoMs: 200, grave: 0.72 },
    Prototipo: { ganho: 0.9, ecoMs: 290, grave: 0.78 },
  };
  return perfis[classe] || perfis.Rifle;
}

export function dispararEventoTatico(tipo, contexto = {}) {
  if (tipo === "tiro") {
    return { tipo, perfil: perfilAudioArma(contexto.classe), distancia: contexto.distancia ?? 0 };
  }
  if (tipo === "radio_batalhao") {
    const chamada = CHAMADAS_RADIO_BATALHAO.find((c) => c.id === contexto.id) || CHAMADAS_RADIO_BATALHAO[0];
    return { tipo, chamada, canal: "BATALHAO-1", modo: "simulado_v1" };
  }
  return { tipo, contexto };
}
