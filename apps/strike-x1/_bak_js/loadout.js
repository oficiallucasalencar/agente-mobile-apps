export const FACTIONS = {
  TERRORIST: 'Terroristas (TR)',
  COUNTER: 'Contra-Terroristas (CT)'
};

export const WEAPONS_BY_FACTION = {
  [FACTIONS.TERRORIST]: [
    { id: 'glock', name: 'Glock-18', type: 'pistola', damage: 25, ammo: 20, maxAmmo: 120, price: 0 },
    { id: 'ak47', name: 'AK-47', type: 'rifle', damage: 42, ammo: 30, maxAmmo: 90, price: 2700 },
    { id: 'mac10', name: 'MAC-10', type: 'metralhadora', damage: 29, ammo: 30, maxAmmo: 120, price: 1400 }
  ],
  [FACTIONS.COUNTER]: [
    { id: 'usp', name: 'USP-S', type: 'pistola', damage: 27, ammo: 12, maxAmmo: 72, price: 0 },
    { id: 'm4a1', name: 'M4A1-S', type: 'rifle', damage: 38, ammo: 25, maxAmmo: 75, price: 3100 },
    { id: 'mp9', name: 'MP9', type: 'metralhadora', damage: 26, ammo: 30, maxAmmo: 120, price: 1250 }
  ]
};

export const GEAR = [
  { id: 'kevlar', name: 'Colete Kevlar', type: 'colete', armor: 100, price: 650 },
  { id: 'helmet', name: 'Capacete Tático', type: 'capacete', headArmor: 100, price: 350 },
  { id: 'gas_grenade', name: 'Granada de Gás', type: 'granada', damage: 50, price: 300 },
  { id: 'explosive_grenade', name: 'Granada Explosiva', type: 'granada', damage: 80, price: 400 }
];
