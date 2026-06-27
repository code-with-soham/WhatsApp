import { UserDTO } from './UserDTO.js';

export class MessageDTO {
  constructor(message) {
    this.id = message._id;
    this.sender = message.sender ? (message.sender._id ? UserDTO.fromEntity(message.sender) : message.sender) : null;
    this.content = message.content;
    this.chat = message.chat ? (message.chat._id ? message.chat._id : message.chat) : null;
    this.messageType = message.messageType;
    this.attachments = message.attachments;
    this.readBy = message.readBy ? message.readBy.map(u => u._id ? UserDTO.fromEntity(u) : u) : [];
    this.createdAt = message.createdAt;
    
    // Future/Advanced
    this.isEncrypted = message.isEncrypted;
    this.replyTo = message.replyTo;
  }

  static fromEntity(message) {
    return message ? new MessageDTO(message) : null;
  }

  static fromList(messages) {
    return messages.map(msg => new MessageDTO(msg));
  }
}
