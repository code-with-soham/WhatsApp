import { messageService } from '../services/MessageService.js';
import { asyncHandler } from '../src/utils/AsyncHandler.js';
import { ApiResponse } from '../src/utils/ApiResponse.js';
import { MessageDTO } from '../dtos/MessageDTO.js';

/**
 * @swagger
 * /messages:
 *   post:
 *     summary: Send a new message
 *     tags: [Messages]
 */
export const sendMessage = asyncHandler(async (req, res) => {
  const { content, chatId, messageType, attachments } = req.body;

  const message = await messageService.sendMessage(
    req.user._id,
    chatId,
    content,
    messageType,
    attachments
  );

  res.status(201).json(new ApiResponse(201, MessageDTO.fromEntity(message), 'Message sent'));
});

/**
 * @swagger
 * /messages/{chatId}:
 *   get:
 *     summary: Fetch messages for a specific chat
 *     tags: [Messages]
 */
export const fetchMessages = asyncHandler(async (req, res) => {
  const { chatId } = req.params;
  const cursor = req.query.cursor; // for cursor pagination
  const limit = parseInt(req.query.limit, 10) || 50;

  const messages = await messageService.fetchMessages(chatId, cursor, limit);
  
  const responseData = {
    messages: MessageDTO.fromList(messages),
    nextCursor: messages.length === limit ? messages[messages.length - 1]._id : null
  };

  res.json(new ApiResponse(200, responseData, 'Messages fetched'));
});
