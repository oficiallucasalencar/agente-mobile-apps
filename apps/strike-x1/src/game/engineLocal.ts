export interface Bot {
  id: string;
  name: string;
  x: number;
  y: number;
  hp: number;
  alive: boolean;
}

export class EngineLocal {
  public playerHp: number = 100;
  public playerArmor: number = 100;
  public ammo: number = 30;
  public reserveAmmo: number = 90;
  public money: number = 1600;
  public score: { kills: number; deaths: number } = { kills: 0, deaths: 0 };
  public bots: Bot[] = [];
  public isGameOver: boolean = false;

  constructor() {
    this.initBots();
  }

  public initBots() {
    this.bots = [
      { id: 'b1', name: 'Bot Alpha', x: 150, y: 100, hp: 100, alive: true },
      { id: 'b2', name: 'Bot Bravo', x: -120, y: 200, hp: 100, alive: true },
      { id: 'b3', name: 'Bot Charlie', x: 80, y: -150, hp: 100, alive: true }
    ];
  }

  public shoot(): { hit: boolean; botId?: string } {
    if (this.ammo <= 0) return { hit: false };
    this.ammo--;
    
    // Tenta acertar o bot vivo mais próximo na mira
    const target = this.bots.find(b => b.alive);
    if (target) {
      target.hp -= 40;
      if (target.hp <= 0) {
        target.alive = false;
        this.score.kills++;
        this.money += 300;
      }
      return { hit: true, botId: target.id };
    }
    return { hit: false };
  }

  public reload() {
    const needed = 30 - this.ammo;
    if (this.reserveAmmo >= needed) {
      this.reserveAmmo -= needed;
      this.ammo = 30;
    } else {
      this.ammo += this.reserveAmmo;
      this.reserveAmmo = 0;
    }
  }

  public updateAI(onPlayerDamaged: (dmg: number) => void) {
    if (this.isGameOver) return;
    this.bots.forEach(b => {
      if (!b.alive) return;
      // Movimento simulado em direção ao jogador e ataque eventual
      if (Math.random() < 0.15) {
        const dmg = Math.floor(Math.random() * 12) + 5;
        this.playerHp -= dmg;
        if (this.playerHp <= 0) {
          this.playerHp = 0;
          this.isGameOver = true;
          this.score.deaths++;
        }
        onPlayerDamaged(dmg);
      }
    });
  }

  public reset() {
    this.playerHp = 100;
    this.playerArmor = 100;
    this.ammo = 30;
    this.reserveAmmo = 90;
    this.isGameOver = false;
    this.initBots();
  }
}
