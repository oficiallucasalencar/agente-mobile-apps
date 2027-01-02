export interface Weapon {
  id: string;
  name: string;
  type: 'pistol' | 'rifle' | 'smg' | 'equipment';
  damage: number;
  fireRate: number;
  price: number;
}

export interface FactionData {
  id: 'TR' | 'CT';
  name: string;
  weapons: Weapon[];
}

export const FACTIONS: Record<'TR' | 'CT', FactionData> = {
  TR: {
    id: 'TR',
    name: 'Terroristas',
    weapons: [
      { id: 'glock', name: 'Glock-18', type: 'pistol', damage: 25, fireRate: 400, price: 200 },
      { id: 'ak47', name: 'AK-47', type: 'rifle', damage: 45, fireRate: 600, price: 2700 },
      { id: 'galil', name: 'Galil AR', type: 'rifle', damage: 35, fireRate: 650, price: 1800 },
      { id: 'mac10', name: 'MAC-10', type: 'smg', damage: 28, fireRate: 800, price: 1400 },
      { id: 'gas_grenade', name: 'Granada de Gas', type: 'equipment', damage: 15, fireRate: 100, price: 300 },
      { id: 'he_grenade', name: 'Granada Explosiva', type: 'equipment', damage: 70, fireRate: 100, price: 400 }
    ]
  },
  CT: {
    id: 'CT',
    name: 'Contra-Terroristas',
    weapons: [
      { id: 'usp', name: 'USP-S', type: 'pistol', damage: 28, fireRate: 380, price: 200 },
      { id: 'm4a1', name: 'M4A1-S', type: 'rifle', damage: 40, fireRate: 660, price: 3100 },
      { id: 'famas', name: 'FAMAS', type: 'rifle', damage: 33, fireRate: 700, price: 2050 },
      { id: 'mp9', name: 'MP9', type: 'smg', damage: 26, fireRate: 850, price: 1250 },
      { id: 'flash_grenade', name: 'Granada Flash', type: 'equipment', damage: 5, fireRate: 100, price: 200 },
      { id: 'he_grenade', name: 'Granada Explosiva', type: 'equipment', damage: 70, fireRate: 100, price: 400 }
    ]
  }
};
