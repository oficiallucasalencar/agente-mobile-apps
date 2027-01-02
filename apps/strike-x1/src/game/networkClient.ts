export class NetworkClient {
  isConnected: boolean = false;
  ping: number = 15;
  roomId: string | null = null;

  connect(callback: (status: boolean) => void) {
    setTimeout(() => {
      this.isConnected = true;
      callback(true);
    }, 500);
  }

  createRoom(roomId: string) {
    this.roomId = roomId;
  }

  disconnect() {
    this.isConnected = false;
    this.roomId = null;
  }
}
