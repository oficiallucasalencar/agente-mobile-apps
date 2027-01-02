export class NetworkClient {
  constructor() {
    this.connected = false;
    this.ping = 15;
  }

  connect(callback) {
    setTimeout(() => {
      this.connected = true;
      callback(true);
    }, 500);
  }

  disconnect() {
    this.connected = false;
  }

  getPing() {
    return this.ping;
  }
}
