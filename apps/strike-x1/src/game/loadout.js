export const FACTIONS = {
  counter: {
    id: 'counter',
    name: 'Contra-Terroristas',
    color: '#3b82f6',
    weapons: [
      { id: 'm4a1', name: 'M4A1-S', damage: 32, ammoMax: 30, type: 'rifle' },
      { id: 'aug', name: 'AUG', damage: 34, ammoMax: 30, type: 'rifle' },
      { id: 'usp', name: 'USP-S', damage: 22, ammoMax: 12, type: 'pistol' }
    ]
  },
  terrorist: {
    id: 'terrorist',
    name: 'Terroristas',
    color: '#ef4444',
    weapons: [
      { id: 'ak47', name: 'AK-47', damage: 36, ammoMax: 30, type: 'rifle' },
      { id: 'sg553', name: 'SG 553', damage: 38, ammoMax: 30, type: 'rifle' },
      { id: 'glock', name: 'Glock-18', damage: 19, ammoMax: 20, type: 'pistol' }
    ]
  }
};

export const EQUIPMENTS = [
  { id: 'kevlar', name: 'Colete Kevlar', armor: 50 },
  { id: 'helmet', name: 'Capacete Tático', armor: 50 },
  { id: 'he_grenade', name: 'Granada HE', count: 1 },
  { id: 'smoke', name: 'Granada de Fumaça', count: 1 }
];
