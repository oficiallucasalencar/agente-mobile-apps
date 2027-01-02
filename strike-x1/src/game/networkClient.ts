export interface OnlinePlayer {
  id: string;
  name: string;
  faction: 'terrorist' | 'counter';
  ready: boolean;
}

export class NetworkClient {
  public players: OnlinePlayer[] = [
    { id: 'p1', name: 'Viper_X1', faction: 'counter', ready: true },
    { id: 'p2', name: 'ShadowGhost', faction: 'terrorist', ready: true },
    { id: 'p3', name: 'TacticalSniper', faction: 'counter', ready: false }
  ];
  public isConnected: boolean = true;
  public currentRoom: string | null = null;
  public pendingInvite: { from: string; room: string } | null = null;

  constructor() {
    // Simula presença online
  }

  public sendInvite(playerId: string, callback: (accepted: boolean) => void) {
    setTimeout(() => {
      // Simulação de resposta ao convite
      callback(true);
    }, 1500);
  }

  public checkConnection(): boolean {
    return this.isConnected;
  }

  public disconnect() {
    this.isConnected = false;
  }
}
