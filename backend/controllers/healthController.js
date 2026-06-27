import mongoose from 'mongoose';
import { asyncHandler } from '../src/utils/AsyncHandler.js';
import { ApiResponse } from '../src/utils/ApiResponse.js';

/**
 * @swagger
 * /health/live:
 *   get:
 *     summary: Basic liveness probe
 *     tags: [Monitoring]
 */
export const checkLiveness = asyncHandler(async (req, res) => {
  res.status(200).json(new ApiResponse(200, { status: 'ok', uptime: process.uptime() }, 'Liveness check passed'));
});

/**
 * @swagger
 * /health/ready:
 *   get:
 *     summary: Readiness probe (checks DB and external services)
 *     tags: [Monitoring]
 */
export const checkReadiness = asyncHandler(async (req, res) => {
  const isMongoConnected = mongoose.connection.readyState === 1;
  const memoryUsage = process.memoryUsage();

  if (!isMongoConnected) {
    return res.status(503).json(new ApiResponse(503, null, 'Service Unavailable - Database Down'));
  }

  const metrics = {
    database: 'connected',
    memory: {
      rss: `${Math.round(memoryUsage.rss / 1024 / 1024)} MB`,
      heapTotal: `${Math.round(memoryUsage.heapTotal / 1024 / 1024)} MB`,
      heapUsed: `${Math.round(memoryUsage.heapUsed / 1024 / 1024)} MB`,
    },
    version: process.env.npm_package_version || '1.0.0'
  };

  res.status(200).json(new ApiResponse(200, metrics, 'System is ready'));
});
