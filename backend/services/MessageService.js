import mongoose from 'mongoose';
import { messageRepository } from '../repositories/MessageRepository.js';
import Chat from '../models/Chat.js';
import { eventBus, EVENTS } from '../events/EventBus.js';
import { cryptoService } from './CryptoService.js';
import { ApiError } from '../src/utils/ApiError.js';

class MessageService {
  async sendMessage(senderId, chatId, content, messageType = 'text', attachments = []) {
    if (!content && attachments.length === 0) {
      throw new ApiError(400, 'Message cannot be empty');
    }

    // In a real E2EE system, the client sends encrypted content. 
    // We will build client-side E2EE later. For now, store as plain text.

    const messageData = {
      sender: senderId,
      content: content,
      chat: chatId,
      messageType,
      attachments,
      isEncrypted: false,
      encryptionVersion: 'v1',
      keyFingerprint: null
    };

    try {
      const message = await messageRepository.createMessage(messageData);
      
      // Update Chat's latest message
      await Chat.findByIdAndUpdate(chatId, { latestMessage: message._id });

      const fullChat = await Chat.findById(chatId).populate('users', '-password');

      // Publish to EventBus instead of directly calling socket
      eventBus.publish(EVENTS.MESSAGE_CREATED, { chat: fullChat, message });

      return message;
    } catch (error) {
      console.error('MESSAGE CREATION ERROR:', error);
      throw new ApiError(500, `Failed to send message: ${error.message}`);
    }
  }

  async fetchMessages(chatId, cursor, limit) {
    return messageRepository.getMessagesByChatId(chatId, cursor, limit);
  }
}

export const messageService = new MessageService();
