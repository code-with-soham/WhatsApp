import { notificationService } from '../services/NotificationService.js';
import { asyncHandler } from '../src/utils/AsyncHandler.js';
import { ApiResponse } from '../src/utils/ApiResponse.js';

/**
 * @swagger
 * /notifications:
 *   get:
 *     summary: Get user notifications
 *     tags: [Notifications]
 */
export const getNotifications = asyncHandler(async (req, res) => {
  const notifications = await notificationService.getNotifications(req.user._id);
  res.json(new ApiResponse(200, notifications, 'Notifications fetched'));
});

/**
 * @swagger
 * /notifications/{id}/read:
 *   patch:
 *     summary: Mark notification as read
 *     tags: [Notifications]
 */
export const markAsRead = asyncHandler(async (req, res) => {
  const notification = await notificationService.markAsRead(req.params.id, req.user._id);
  res.json(new ApiResponse(200, notification, 'Notification marked as read'));
});

/**
 * @swagger
 * /notifications/read-all:
 *   patch:
 *     summary: Mark all notifications as read
 *     tags: [Notifications]
 */
export const markAllAsRead = asyncHandler(async (req, res) => {
  await notificationService.markAllAsRead(req.user._id);
  res.json(new ApiResponse(200, null, 'All notifications marked as read'));
});
