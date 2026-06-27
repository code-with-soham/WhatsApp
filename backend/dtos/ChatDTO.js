import { UserDTO } from './UserDTO.js';
import { MessageDTO } from './MessageDTO.js';

export class ChatDTO {
  constructor(chat) {
    this.id = chat._id;
    this.isGroupChat = chat.isGroupChat;
    this.chatName = chat.chatName;
    this.users = chat.users ? UserDTO.fromList(chat.users) : [];
    
    if (chat.latestMessage) {
      // Avoid circular dependency if latestMessage is just an ID
      this.latestMessage = chat.latestMessage._id 
        ? MessageDTO.fromEntity(chat.latestMessage) 
        : chat.latestMessage;
    }
    
    this.groupAdmin = chat.groupAdmin ? UserDTO.fromEntity(chat.groupAdmin) : null;
    this.createdAt = chat.createdAt;
    this.updatedAt = chat.updatedAt;
  }

  static fromEntity(chat) {
    return chat ? new ChatDTO(chat) : null;
  }

  static fromList(chats) {
    return chats.map(chat => new ChatDTO(chat));
  }
}
