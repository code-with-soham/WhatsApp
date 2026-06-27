import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { Logger } from '../src/utils/Logger.js';
import { presenceService } from '../services/PresenceService.js';
import { socketGateway } from './SocketGateway.js';
import { SOCKET_EVENTS } from '../src/utils/socketEvents.js';

export const setupSocket = (io) => {
  // Initialize the gateway singleton
  socketGateway.init(io);

  // Middleware to authenticate socket connection
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token || socket.handshake.headers?.cookie?.split('jwt=')[1]?.split(';')[0];
      if (!token) {
        return next(new Error('Authentication error: No token provided'));
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.userId).select('-password');
      
      if (!user) {
        return next(new Error('Authentication error: User not found'));
      }

      socket.user = user;
      next();
    } catch (error) {
      Logger.error('Socket authentication failed', error);
      next(new Error('Authentication error: Invalid token'));
    }
  });

  io.on(SOCKET_EVENTS.CONNECT, (socket) => {
    const userId = socket.user._id.toString();
    
    // Add socket to multi-device map
    presenceService.addSocket(userId, socket.id);
    
    // Broadcast user online (can optimize this later to only emit to friends/active chats)
    io.emit(SOCKET_EVENTS.USER_ONLINE, userId);

    socket.on(SOCKET_EVENTS.JOIN_CHAT, (room) => {
      socket.join(room);
      Logger.info(`User ${socket.user.name} joined room: ${room}`);
    });

    socket.on(SOCKET_EVENTS.LEAVE_CHAT, (room) => {
      socket.leave(room);
    });

    socket.on(SOCKET_EVENTS.USER_TYPING, (room) => socketGateway.emitTyping(room, userId));
    socket.on(SOCKET_EVENTS.USER_STOP_TYPING, (room) => socketGateway.emitStopTyping(room, userId));

    socket.on(SOCKET_EVENTS.DISCONNECT, () => {
      presenceService.removeSocket(userId, socket.id);
      if (!presenceService.isUserOnline(userId)) {
        io.emit(SOCKET_EVENTS.USER_OFFLINE, userId);
      }
    });
  });
};
