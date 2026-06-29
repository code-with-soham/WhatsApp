import { io, Socket } from 'socket.io-client';

class SocketClient {
  private socket: Socket | null = null;
  private url = import.meta.env.VITE_API_URL?.replace('/api/v1', '') || 'http://localhost:5000';

  connect(token: string) {
    if (this.socket?.connected) return;

    this.socket = io(this.url, {
      auth: { token },
      transports: ['websocket'], // Ensure fast connection
      reconnectionAttempts: 5,
      withCredentials: true,
    });

    this.socket.on('connect', () => {
      console.log(`[Socket] Connected: ${this.socket?.id}`);
    });

    this.socket.on('disconnect', (reason) => {
      console.warn(`[Socket] Disconnected: ${reason}`);
    });
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  subscribe(event: string, callback: (...args: any[]) => void) {
    if (!this.socket) return;
    this.socket.on(event, callback);
  }

  unsubscribe(event: string, callback?: (...args: any[]) => void) {
    if (!this.socket) return;
    if (callback) {
      this.socket.off(event, callback);
    } else {
      this.socket.off(event);
    }
  }

  emit(event: string, data: any) {
    if (!this.socket) {
      console.error(`[Socket] Cannot emit ${event}, not connected`);
      return;
    }
    this.socket.emit(event, data);
  }
}

export const socketClient = new SocketClient();
