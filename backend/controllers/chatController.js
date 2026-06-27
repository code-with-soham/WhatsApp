import { chatService } from '../services/ChatService.js';
import { asyncHandler } from '../src/utils/AsyncHandler.js';
import { ApiResponse } from '../src/utils/ApiResponse.js';
import { ChatDTO } from '../dtos/ChatDTO.js';
import { getPaginationOptions, formatPaginationResponse } from '../src/utils/pagination.js';

/**
 * @swagger
 * /chats/private:
 *   post:
 *     summary: Create or fetch a 1-on-1 private chat
 *     tags: [Chats]
 */
export const accessChat = asyncHandler(async (req, res) => {
  const { userId } = req.body; // target user ID
  
  if (!userId) {
    return res.status(400).json(new ApiResponse(400, null, 'UserId parameter is required'));
  }

  const chat = await chatService.accessPrivateChat(req.user._id, userId);
  res.status(200).json(new ApiResponse(200, ChatDTO.fromEntity(chat), 'Chat accessed'));
});

/**
 * @swagger
 * /chats:
 *   get:
 *     summary: Fetch all chats for the current user
 *     tags: [Chats]
 */
export const fetchChats = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPaginationOptions(req.query);
  
  const chats = await chatService.fetchChats(req.user._id, skip, limit);
  // Optional: In a production app, we would query total count for pagination meta
  
  const responseData = formatPaginationResponse(ChatDTO.fromList(chats), 100, page, limit); // hardcoded 100 total for now
  
  res.status(200).json(new ApiResponse(200, responseData, 'Chats fetched'));
});
