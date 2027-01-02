export class NetworkClient {
  constructor(onPresenceUpdate, onInviteReceived) {
    this.onPresenceUpdate = onPresenceUpdate;
    this.onInviteReceived = onInviteReceived;
    this.onlinePlayers = [
      { id: 'p1', name: 'ViperX', status: 'Disponível para X1' },
      { id: 'p2', name: 'GhostSniper', status: 'Em partida' },
      { id: 'p3', name: 'AlphaWolf', status: 'Disponível para X1' }
    ];
    this.connected = true;
  }

  startPresenceSimulation() {
    this.interval = setInterval(() => {
      if (this.onPresenceUpdate) {
        this.onPresenceUpdate(this.onlinePlayers);
      }
    }, 3000);

    // Simula convite recebido ocasional para teste de UX
    setTimeout(() => {
      if (this.onInviteReceived) {
        this.onInviteReceived({ from: 'ViperX', matchId: 'x1_match_99' });
      }
    }, 6000);
  }

  sendInvite(playerId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, message: `Convite enviado para o jogador ${playerId}` });
      }, 1000);
    });
  }

  disconnect() {
    if (this.interval) clearInterval(this.interval);
    this.connected = false;
  }
}
