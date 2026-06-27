import Message from '../models/Message.js';
import mongoose from 'mongoose';

class MessageRepository {
  /**
   * Fetches messages with cursor-based pagination
   * @param {String} chatId 
   * @param {String} cursor (optional message _id to fetch messages older than this)
   * @param {Number} limit 
   */
  async getMessagesByChatId(chatId, cursor, limit = 50) {
    const query = { chat: chatId, isDeleted: false };
    
    if (cursor) {
      query._id = { $lt: cursor };
    }

    return Message.find(query)
      .populate('sender', 'name avatar email')
      .populate('chat')
      .populate('attachments')
      .sort({ createdAt: -1 })
      .limit(limit);
  }

  /**
   * Creates a message using a MongoDB transaction
   */
  async createMessageWithTransaction(messageData, session) {
    const messages = await Message.create([messageData], { session });
    const message = messages[0];
    
    return Message.findById(message._id)
      .populate('sender', 'name avatar')
      .populate('chat')
      .populate('attachments')
      .session(session);
  }
}

export const messageRepository = new MessageRepository();
