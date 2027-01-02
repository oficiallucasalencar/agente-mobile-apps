export interface BotEntity {
  id: string;
  name: string;
  hp: number;
  x: number;
  y: number;
  alive: boolean;
}

export class EngineLocal {
  public round: number = 1;
  public scoreTR: number = 0;
  public scoreCT: number = 0;
  public bots: BotEntity[] = [
    { id: 'b1', name: 'Bot Alfa', hp: 100, x: 50, y: 120, alive: true },
    { id: 'b2', name: 'Bot Bravo', hp: 100, x: 200, y: 250, alive: true }
  ];

  public update() {
    this.bots.forEach(bot => {
      if (bot.alive) {
        bot.x += (Math.random() - 0.5) * 5;
        bot.y += (Math.random() - 0.5) * 5;
      }
    });
  }

  public shootBot(botId: string, damage: number): boolean {
    const bot = this.bots.find(b => b.id === botId);
    if (bot && bot.alive) {
      bot.hp -= damage;
      if (bot.hp <= 0) {
        bot.alive = false;
        return true;
      }
    }
    return false;
  }
}
