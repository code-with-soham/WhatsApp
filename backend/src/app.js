import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import compression from 'compression';
import morgan from 'morgan';
import mongoSanitize from 'express-mongo-sanitize';
import xss from 'xss-clean';
import hpp from 'hpp';
import rateLimit from 'express-rate-limit';
import { setupEventSubscribers } from '../events/EventSubscribers.js';

import authRoutes from '../routes/authRoutes.js';
import { notFound } from '../middleware/notFound.js';
import { errorHandler } from '../middleware/errorHandler.js';
import { Logger } from './utils/Logger.js';

dotenv.config();

const app = express();

// Trust Proxy for Render/Vercel behind reverse proxy
app.set('trust proxy', 1);

// Security Middlewares
app.use(helmet()); // Set security HTTP headers
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}));

// Request Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again in 15 minutes',
});
app.use('/api', limiter);

// Body Parsers
app.use(express.json({ limit: '10kb' })); 
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
app.use(cookieParser());
app.use(compression());

// Data Sanitization
app.use(mongoSanitize()); // against NoSQL query injection
app.use(xss()); // against XSS
app.use(hpp()); // against HTTP Parameter Pollution

// Logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

import userRoutes from '../routes/userRoutes.js';
import chatRoutes from '../routes/chatRoutes.js';
import messageRoutes from '../routes/messageRoutes.js';
import groupRoutes from '../routes/groupRoutes.js';
import notificationRoutes from '../routes/notificationRoutes.js';
import healthRoutes from '../routes/healthRoutes.js';

import swaggerUi from 'swagger-ui-express';
import swaggerJsDoc from 'swagger-jsdoc';

// Swagger Options
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Real-Time Messaging API',
      version: '1.0.0',
      description: 'API documentation for the messaging platform',
    },
    servers: [
      { url: 'http://localhost:5000/api/v1' }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },
  apis: ['./controllers/*.js', './routes/*.js'], // files containing annotations
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use('/api/v1/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// Routes
app.use('/api/v1/health', healthRoutes);
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/chats', chatRoutes);
app.use('/api/v1/messages', messageRoutes);
app.use('/api/v1/groups', groupRoutes);
app.use('/api/v1/notifications', notificationRoutes);

// Root Endpoint
app.get('/api/v1', (req, res) => {
  res.json({ message: 'Welcome to the Real-Time Messaging API' });
});

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

export default app;
