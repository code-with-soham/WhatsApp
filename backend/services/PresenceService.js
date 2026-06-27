// backend/services/PresenceService.js
import { Logger } from '../src/utils/Logger.js';

class PresenceService {
  constructor() {
    // Map<UserId (String), Set<SocketId>>
    this.userSockets = new Map();
  }

  addSocket(userId, socketId) {
    if (!this.userSockets.has(userId)) {
      this.userSockets.set(userId, new Set());
    }
    this.userSockets.get(userId).add(socketId);
    Logger.info(`User ${userId} connected socket ${socketId}. Active sockets: ${this.userSockets.get(userId).size}`);
  }

  removeSocket(userId, socketId) {
    if (this.userSockets.has(userId)) {
      const sockets = this.userSockets.get(userId);
      sockets.delete(socketId);
      
      if (sockets.size === 0) {
        this.userSockets.delete(userId);
        Logger.info(`User ${userId} went completely offline (no active sockets).`);
      } else {
        Logger.info(`User ${userId} disconnected socket ${socketId}. Active sockets: ${sockets.size}`);
      }
    }
  }

  getSocketsForUser(userId) {
    const sockets = this.userSockets.get(userId);
    return sockets ? Array.from(sockets) : [];
  }

  isUserOnline(userId) {
    return this.userSockets.has(userId);
  }
}

// Export as Singleton
export const presenceService = new PresenceService();
