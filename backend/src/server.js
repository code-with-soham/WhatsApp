import http from 'http';
import app from './app.js';
import { Server } from 'socket.io';
import connectDB from '../config/db.js';
import { setupSocket } from '../socket/index.js';
import { Logger } from './utils/Logger.js';

const PORT = process.env.PORT || 5000;
const server = http.createServer(app);

// Initialize Socket.io
const io = new Server(server, {
  pingTimeout: 60000,
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true,
  }
});

// Setup Socket events and authentication
setupSocket(io);

// Connect to MongoDB and start server
connectDB().then(() => {
  server.listen(PORT, () => {
    Logger.info(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
  });
}).catch(err => {
  Logger.error('Failed to connect to MongoDB', err);
  process.exit(1);
});
