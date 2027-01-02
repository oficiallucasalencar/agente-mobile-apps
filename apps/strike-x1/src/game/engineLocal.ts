export class EngineLocal {
  constructor() {
    this.round = 1;
    this.scoreT = 0;
    this.scoreCT = 0;
    this.playerHp = 100;
    this.playerArmor = 100;
  }

  damagePlayer(amount, zone = 'body') {
    let mult = zone === 'head' ? 2.0 : zone === 'legs' ? 0.75 : 1.0;
    let finalDmg = amount * mult;
    if (this.playerArmor > 0) {
      this.playerArmor = Math.max(0, this.playerArmor - finalDmg * 0.5);
      this.playerHp = Math.max(0, this.playerHp - finalDmg * 0.5);
    } else {
      this.playerHp = Math.max(0, this.playerHp - finalDmg);
    }
    return { hp: this.playerHp, armor: this.playerArmor, dead: this.playerHp <= 0 };
  }

  resetRound() {
    this.playerHp = 100;
    this.playerArmor = 100;
    this.round++;
  }
}
