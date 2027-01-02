export interface Weapon {
  id: string;
  name: string;
  type: 'pistol' | 'rifle' | 'smg';
  damage: number;
  fireRate: number;
  magazine: number;
  price: number;
}

export interface Equipment {
  id: string;
  name: string;
  type: 'armor' | 'helmet' | 'grenade' | 'flash';
  price: number;
}

export interface FactionData {
  id: 'terrorist' | 'counter';
  name: string;
  color: string;
  weapons: Weapon[];
}

export const FACTIONS: Record<'terrorist' | 'counter', FactionData> = {
  terrorist: {
    id: 'terrorist',
    name: 'Terroristas (TR)',
    color: '#D97706',
    weapons: [
      { id: 'glock', name: 'Glock-18', type: 'pistol', damage: 25, fireRate: 400, magazine: 20, price: 0 },
      { id: 'ak47', name: 'AK-47', type: 'rifle', damage: 45, fireRate: 600, magazine: 30, price: 2700 },
      { id: 'galil', name: 'Galil AR', type: 'riflre' as any, damage: 38, fireRate: 650, magazine: 35, price: 2000 },
      { id: 'mac10', name: 'MAC-10', type: 'smg', damage: 28, fireRate: 800, magazine: 30, price: 1400 }
    ]
  },
  counter: {
    id: 'counter',
    name: 'Contra-Terroristas (CT)',
    color: '#2563EB',
    weapons: [
      { id: 'usp', name: 'USP-S', type: 'pistol', damage: 28, fireRate: 350, magazine: 12, price: 0 },
      { id: 'm4a1', name: 'M4A1-S', type: 'rifle', damage: 42, fireRate: 660, magazine: 25, price: 3100 },
      { id: 'famas', name: 'FAMAS', type: 'rifle', damage: 36, fireRate: 700, magazine: 25, price: 2050 },
      { id: 'mp9', name: 'MP9', type: 'smg', damage: 26, fireRate: 850, magazine: 30, price: 1250 }
    ]
  }
};

export const EQUIPMENTS: Equipment[] = {
  armor: { id: 'armor', name: 'Colete Tático', type: 'armor', price: 650 },
  helmet: { id: 'helmet', name: 'Capacete Balístico', type: 'helmet', price: 350 },
  gas: { id: 'gas', name: 'Granada de Gás', type: 'grenade', price: 300 },
  explosive: { id: 'explosive', name: 'Granada Explosiva', type: 'grenade', price: 400 }
} as any;
