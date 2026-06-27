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

    // Prepare encryption (E2EE future-proofing)
    let finalContent = content;
    let isEncrypted = false;
    let keyFingerprint = null;
    let encryptionVersion = 'v1';

    // In a real E2EE system, the client sends encrypted content. 
    // Here we simulate the abstraction.
    if (content) {
      const encryptedPayload = cryptoService.encryptMessage(content);
      finalContent = encryptedPayload.encryptedData; // storing encrypted string
      isEncrypted = true;
      keyFingerprint = 'default-system-key';
    }

    const messageData = {
      sender: senderId,
      content: finalContent,
      chat: chatId,
      messageType,
      attachments,
      isEncrypted,
      encryptionVersion,
      keyFingerprint
    };

    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      const message = await messageRepository.createMessageWithTransaction(messageData, session);
      
      // Update Chat's latest message
      await Chat.findByIdAndUpdate(chatId, { latestMessage: message._id }, { session });

      await session.commitTransaction();
      session.endSession();

      const fullChat = await Chat.findById(chatId).populate('users', '-password');

      // Publish to EventBus instead of directly calling socket
      eventBus.publish(EVENTS.MESSAGE_CREATED, { chat: fullChat, message });

      return message;
    } catch (error) {
      await session.abortTransaction();
      session.endSession();
      throw new ApiError(500, 'Failed to send message via transaction');
    }
  }

  async fetchMessages(chatId, cursor, limit) {
    return messageRepository.getMessagesByChatId(chatId, cursor, limit);
  }
}

export const messageService = new MessageService();
