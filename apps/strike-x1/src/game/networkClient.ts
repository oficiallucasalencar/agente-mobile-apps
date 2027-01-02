export interface MatchInvite {
  from: string;
  roomCode: string;
}

export class NetworkClient {
  public isOnline: boolean = false;
  public ping: number = 15;
  public roomCode: string | null = null;

  public connectMatchmaking(onStatus: (status: string) => void) {
    this.isOnline = true;
    onStatus('Conectado ao Matchmaking X1');
  }

  public disconnect() {
    this.isOnline = false;
    this.roomCode = null;
  }

  public getPing(): number {
    return this.isOnline ? Math.floor(20 + Math.random() * 30) : 0;
  }
}
