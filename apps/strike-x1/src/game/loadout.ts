export const FACCIOES = {
  TERRORISTAS: 'TR',
  CT: 'CT',
};

export const CLASSES = ['Assalto', 'Sniper', 'Suporte'];

export const ARMAS = [
  { id: 'ak47', nome: 'AK-47', faccao: 'TR', tipo: 'Rifle', dano: 38, preco: 2700 },
  { id: 'glock', nome: 'Glock-18', faccao: 'TR', tipo: 'Pistola', dano: 20, preco: 200 },
  { id: 'm4a1', nome: 'M4A1-S', faccao: 'CT', tipo: 'Rifle', dano: 35, preco: 3100 },
  { id: 'usp', nome: 'USP-S', faccao: 'CT', tipo: 'Pistola', dano: 22, preco: 200 },
  { id: 'awp', nome: 'AWP', faccao: 'AMBOS', tipo: 'Sniper', dano: 115, preco: 4750 },
  { id: 'negev', nome: 'Negev', faccao: 'AMBOS', tipo: 'Metralhadora', dano: 30, preco: 1700 },
  { id: 'granada_gas', nome: 'Granada de Gás', faccao: 'AMBOS', tipo: 'Granada', dano: 15, preco: 300 },
  { id: 'granada_exp', nome: 'Granada Explosiva', faccao: 'AMBOS', tipo: 'Granada', dano: 80, preco: 400 },
];

export const EQUIPAMENTOS = [
  { id: 'colete', nome: 'Colete Kevlar', preco: 650 },
  { id: 'capacete', nome: 'Capacete Tático', preco: 350 },
];
