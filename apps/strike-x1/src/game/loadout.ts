export const FACTIONS = {
  TERRORIST: 'terrorist',
  COUNTER: 'counter'
};

export const CLASSES = {
  ASSAULT: 'assault',
  SNIPER: 'sniper',
  SUPPORT: 'support'
};

export const WEAPONS = {
  [FACTIONS.TERRORIST]: {
    [CLASSES.ASSAULT]: { primary: 'AK-47', secondary: 'Glock-18', armor: true, helmet: true, gasGrenade: 1, fragGrenade: 1 },
    [CLASSES.SNIPER]: { primary: 'Scout', secondary: 'P250', armor: false, helmet: false, gasGrenade: 0, fragGrenade: 1 },
    [CLASSES.SUPPORT]: { primary: 'Galil', secondary: 'Tec-9', armor: true, helmet: true, gasGrenade: 1, fragGrenade: 2 }
  },
  [FACTIONS.COUNTER]: {
    [CLASSES.ASSAULT]: { primary: 'M4A1', secondary: 'USP-S', armor: true, helmet: true, gasGrenade: 1, fragGrenade: 1 },
    [CLASSES.SNIPER]: { primary: 'AWP', secondary: 'P2000', armor: false, helmet: false, gasGrenade: 0, fragGrenade: 1 },
    [CLASSES.SUPPORT]: { primary: 'Famas', secondary: 'Five-SeveN', armor: true, helmet: true, gasGrenade: 1, fragGrenade: 2 }
  }
};

export function getLoadout(faction, cls) {
  return WEAPONS[faction]?.[cls] || WEAPONS[FACTIONS.TERRORIST][CLASSES.ASSAULT];
}
