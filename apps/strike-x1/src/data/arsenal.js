export const SLOTS_EQUIPAMENTO = {
  capacete: { id: "capacete_tatico_max", nome: "Capacete Tático X1", nivelMax: true, bloqueado: false },
  colete: { id: "colete_placa_max", nome: "Colete Balístico Pesado", nivelMax: true, bloqueado: false },
  luvas: { id: "luvas_aderencia_max", nome: "Luvas Táticas de Precisão", nivelMax: true, bloqueado: false },
  botas: { id: "botas_silenciosas_max", nome: "Botas de Assalto", nivelMax: true, bloqueado: false },
};

export const ARSENAL_POR_CLASSE = {
  Rifle: [
    { id: "m4_x1", nome: "M4-X1 Assault", dano: 34, cadencia: 680, recuo: 0.22, dispersao: 0.08, alcance: 85, recargaMs: 2100, carregador: 30, nivelMax: true, bloqueado: false },
  ],
  Espingarda: [
    { id: "sg_12", nome: "SG-12 Breach", dano: 26, cadencia: 95, recuo: 0.72, dispersao: 0.34, alcance: 28, recargaMs: 2600, carregador: 8, nivelMax: true, bloqueado: false, projeteis: 8 },
  ],
  SMG: [
    { id: "mp_9x", nome: "MP-9X Vector", dano: 24, cadencia: 960, recuo: 0.18, dispersao: 0.14, alcance: 42, recargaMs: 1750, carregador: 36, nivelMax: true, bloqueado: false },
  ],
  Sniper: [
    { id: "sr_50", nome: "SR-50 Recon", dano: 115, cadencia: 52, recuo: 0.9, dispersao: 0.01, alcance: 160, recargaMs: 3100, carregador: 5, nivelMax: true, bloqueado: false },
  ],
  Especial: [
    { id: "sp_arc", nome: "ARC-7 Tático", dano: 42, cadencia: 540, recuo: 0.26, dispersao: 0.06, alcance: 70, recargaMs: 2200, carregador: 24, nivelMax: true, bloqueado: false },
  ],
  Prototipo: [
    { id: "px_zero", nome: "PX-Zero Rail", dano: 88, cadencia: 110, recuo: 0.55, dispersao: 0.02, alcance: 130, recargaMs: 2800, carregador: 6, nivelMax: true, bloqueado: false },
  ],
};
