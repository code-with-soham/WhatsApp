// backend/socket/SocketGateway.js
import { presenceService } from '../services/PresenceService.js';
import { SOCKET_EVENTS } from '../src/utils/socketEvents.js';
import { Logger } from '../src/utils/Logger.js';

class SocketGateway {
  constructor() {
    this.io = null;
  }

  init(io) {
    this.io = io;
  }

  // Generic method to emit to a specific user across all their active devices
  emitToUser(userId, event, data) {
    if (!this.io) return Logger.warn('SocketGateway not initialized');
    
    const sockets = presenceService.getSocketsForUser(userId.toString());
    if (sockets.length > 0) {
      sockets.forEach(socketId => {
        this.io.to(socketId).emit(event, data);
      });
    }
  }

  // Generic method to emit to a chat room
  emitToRoom(roomId, event, data) {
    if (!this.io) return Logger.warn('SocketGateway not initialized');
    this.io.to(roomId.toString()).emit(event, data);
  }

  emitMessage(chat, message) {
    // chat.users may be populated objects or IDs. Safely extract the ID string.
    chat.users.forEach(user => {
      const userId = user._id ? user._id.toString() : user.toString();
      this.emitToUser(userId, SOCKET_EVENTS.RECEIVE_MESSAGE, message);
    });
  }

  emitNewChat(chat) {
    chat.users.forEach(user => {
      const userId = user._id ? user._id.toString() : user.toString();
      this.emitToUser(userId, SOCKET_EVENTS.NEW_CHAT, chat);
    });
  }

  emitTyping(roomId, userId) {
    this.emitToRoom(roomId, SOCKET_EVENTS.USER_TYPING, { userId, roomId });
  }

  emitStopTyping(roomId, userId) {
    this.emitToRoom(roomId, SOCKET_EVENTS.USER_STOP_TYPING, { userId, roomId });
  }
}

// Export as Singleton
export const socketGateway = new SocketGateway();
