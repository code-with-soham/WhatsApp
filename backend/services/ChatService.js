import { chatRepository } from '../repositories/ChatRepository.js';
import ConversationSettings from '../models/ConversationSettings.js';
import { socketGateway } from '../socket/SocketGateway.js';

class ChatService {
  async accessPrivateChat(currentUserId, targetUserId) {
    let chat = await chatRepository.findPrivateChat(currentUserId, targetUserId);

    if (!chat) {
      chat = await chatRepository.createPrivateChat(currentUserId, targetUserId);
      
      // Initialize default ConversationSettings for both users
      await ConversationSettings.insertMany([
        { chat: chat._id, user: currentUserId },
        { chat: chat._id, user: targetUserId }
      ]);

      socketGateway.emitNewChat(chat);
    }

    return chat;
  }

  async fetchChats(userId, skip = 0, limit = 20) {
    return chatRepository.getUserChats(userId, skip, limit);
  }
}

export const chatService = new ChatService();
