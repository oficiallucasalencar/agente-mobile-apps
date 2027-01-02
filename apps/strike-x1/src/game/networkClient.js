export class NetworkClient {
  constructor() {
    this.connected = false;
    this.ping = 0;
  }

  connect(onStatus) {
    onStatus('Conectando ao servidor de sinalização...');
    setTimeout(() => {
      this.connected = true;
      this.ping = 38;
      onStatus('Conectado à sala Online X1! Ping: 38ms');
    }, 1000);
  }

  disconnect() {
    this.connected = false;
  }
}
