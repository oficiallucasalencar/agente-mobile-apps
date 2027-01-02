export class EngineLocal {
  constructor() {
    this.playerHealth = 100;
    this.playerArmor = 100;
    this.ammoCurrent = 30;
    this.ammoReserve = 90;
    this.botHealth = 100;
    this.scorePlayer = 0;
    this.scoreBot = 0;
    this.isReloading = false;
  }

  resetMatch() {
    this.playerHealth = 100;
    this.playerArmor = 100;
    this.ammoCurrent = 30;
    this.ammoReserve = 90;
    this.botHealth = 100;
    this.isReloading = false;
  }

  shoot(weaponDamage = 32, onLog) {
    if (this.isReloading) {
      if (onLog) onLog('Aguarde! Recarregando arma...');
      return false;
    }
    if (this.ammoCurrent <= 0) {
      if (onLog) onLog('Carregador vazio! Pressione Recarregar.');
      return false;
    }

    this.ammoCurrent -= 1;
    const hitSuccess = Math.random() > 0.35;

    if (hitSuccess) {
      const isHead = Math.random() > 0.75;
      const dmg = isHead ? weaponDamage * 2.2 : weaponDamage;
      this.botHealth = Math.max(0, this.botHealth - dmg);
      if (onLog) onLog(`Tiro atingiu o inimigo! ${isHead ? 'HEADSHOT! ' : ''}Dano: ${Math.round(dmg)}`);

      if (this.botHealth <= 0) {
        this.scorePlayer += 1;
        if (onLog) onLog('Inimigo eliminado! Ponto para sua equipe.');
        setTimeout(() => {
          this.botHealth = 100;
          if (onLog) onLog('Novo oponente entrou na arena.');
        }, 1200);
      }
    } else {
      if (onLog) onLog('Tiro errou o alvo.');
    }

    // Resposta do Bot
    if (this.botHealth > 0 && Math.random() > 0.55) {
      const botDmg = Math.floor(Math.random() * 18) + 8;
      if (this.playerArmor > 0) {
        this.playerArmor = Math.max(0, this.playerArmor - Math.floor(botDmg * 0.5));
        this.playerHealth = Math.max(0, this.playerHealth - Math.floor(botDmg * 0.5));
      } else {
        this.playerHealth = Math.max(0, this.playerHealth - botDmg);
      }
      if (onLog) onLog(`Oponente disparou! Você recebeu ${botDmg} de dano.`);

      if (this.playerHealth <= 0) {
        this.scoreBot += 1;
        if (onLog) onLog('Você foi abatido! Reiniciando rodada...');
        setTimeout(() => {
          this.resetMatch();
        }, 1500);
      }
    }
    return true;
  }

  reload(onLog) {
    if (this.isReloading) return;
    if (this.ammoReserve <= 0) {
      if (onLog) onLog('Sem munição reserva!');
      return;
    }
    this.isReloading = true;
    if (onLog) onLog('Recarregando...');
    setTimeout(() => {
      const needed = 30 - this.ammoCurrent;
      const added = Math.min(needed, this.ammoReserve);
      this.ammoCurrent += added;
      this.ammoReserve -= added;
      this.isReloading = false;
      if (onLog) onLog('Arma pronta para combate!');
    }, 1200);
  }
}
