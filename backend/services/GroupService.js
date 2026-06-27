import { chatRepository } from '../repositories/ChatRepository.js';
import Chat from '../models/Chat.js';
import { ApiError } from '../src/utils/ApiError.js';
import { eventBus, EVENTS } from '../events/EventBus.js';

class GroupService {
  async createGroup(name, members, adminId) {
    if (!members || members.length < 2) {
      throw new ApiError(400, 'Group chat requires at least 2 other members');
    }
    
    // Add admin to members
    members.push(adminId);

    const chatData = {
      chatName: name,
      isGroupChat: true,
      users: members,
      groupAdmin: adminId,
      groupAdmins: [adminId] // RBAC
    };

    const createdChat = await Chat.create(chatData);
    const fullChat = await Chat.findById(createdChat._id).populate('users', '-password');

    eventBus.publish(EVENTS.GROUP_CREATED, { chat: fullChat });

    return fullChat;
  }

  async renameGroup(chatId, newName, userId) {
    const chat = await Chat.findById(chatId);
    if (!chat) throw new ApiError(404, 'Chat Not Found');
    
    // Authorization check
    if (!chat.groupAdmins.includes(userId)) {
      throw new ApiError(403, 'Only admins can rename the group');
    }

    chat.chatName = newName;
    await chat.save();
    return chat;
  }

  async addMember(chatId, newUserId, adminId) {
    const chat = await Chat.findById(chatId);
    if (!chat.groupAdmins.includes(adminId)) {
      throw new ApiError(403, 'Only admins can add members');
    }
    if (chat.users.includes(newUserId)) {
      throw new ApiError(400, 'User already in group');
    }

    chat.users.push(newUserId);
    await chat.save();

    const fullChat = await Chat.findById(chatId).populate('users', '-password');
    eventBus.publish(EVENTS.USER_JOINED_GROUP, { chat: fullChat, userId: newUserId });
    
    return fullChat;
  }

  // promoteAdmin, removeMember, leaveGroup would be implemented similarly here
}

export const groupService = new GroupService();
