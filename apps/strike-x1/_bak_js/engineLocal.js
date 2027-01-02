export class LocalEngine {
  constructor(playerLoadout, onUpdate) {
    this.player = {
      hp: 100,
      armor: playerLoadout.colete ? 100 : 0,
      weapon: playerLoadout.weapon,
      ammo: playerLoadout.weapon.ammo,
      reserveAmmo: playerLoadout.weapon.maxAmmo,
      kills: 0,
      deaths: 0,
      score: 0
    };
    this.bots = [
      { id: 1, name: 'Bot Alfa', hp: 100, x: 200, y: 150, targetX: 100, targetY: 100, alive: true },
      { id: 2, name: 'Bot Bravo', hp: 100, x: -150, y: 250, targetX: -50, targetY: 150, alive: true }
    ];
    this.onUpdate = onUpdate;
    this.running = false;
    this.timer = 120;
  }

  start() {
    this.running = true;
    this.loopInterval = setInterval(() => {
      if (!this.running) return;
      this.timer = Math.max(0, this.timer - 0.5);
      
      // Atualiza movimento simples dos bots
      this.bots.forEach(bot => {
        if (!bot.alive) return;
        if (Math.random() < 0.05) {
          bot.targetX = (Math.random() - 0.5) * 400;
          bot.targetY = (Math.random() - 0.5) * 400;
        }
        bot.x += (bot.targetX - bot.x) * 0.05;
        bot.y += (bot.targetY - bot.y) * 0.05;
        
        // Dano simulado ao jogador ocasional
        if (Math.random() < 0.03 && this.player.hp > 0) {
          const dmg = 10;
          if (this.player.armor > 0) {
            this.player.armor = Math.max(0, this.player.armor - dmg);
          } else {
            this.player.hp = Math.max(0, this.player.hp - dmg);
          }
        }
      });

      if (this.onUpdate) {
        this.onUpdate(this.getState());
      }
    }, 500);
  }

  shootAtBot(botId) {
    const bot = this.bots.find(b => b.id === botId);
    if (bot && bot.alive) {
      bot.hp -= this.player.weapon.damage;
      if (bot.hp <= 0) {
        bot.alive = false;
        this.player.kills += 1;
        this.player.score += 300;
        // Respawn bot após 4 segundos
        setTimeout(() => {
          bot.hp = 100;
          bot.alive = true;
          bot.x = (Math.random() - 0.5) * 300;
          bot.y = (Math.random() - 0.5) * 300;
        }, 4000);
      }
    }
  }

  reload() {
    this.player.ammo = this.player.weapon.ammo;
  }

  getState() {
    return {
      player: this.player,
      bots: this.bots,
      timer: this.timer,
      matchOver: this.timer === 0
    };
  }

  stop() {
    this.running = false;
    if (this.loopInterval) clearInterval(this.loopInterval);
  }
}
