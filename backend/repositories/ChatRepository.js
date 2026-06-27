import Chat from '../models/Chat.js';

class ChatRepository {
  async findPrivateChat(user1Id, user2Id) {
    return Chat.findOne({
      isGroupChat: false,
      isDeleted: false,
      $and: [
        { users: { $elemMatch: { $eq: user1Id } } },
        { users: { $elemMatch: { $eq: user2Id } } }
      ]
    }).populate('users', '-password').populate('latestMessage');
  }

  async createPrivateChat(user1Id, user2Id) {
    const chatData = {
      chatName: 'sender',
      isGroupChat: false,
      users: [user1Id, user2Id],
    };
    
    const createdChat = await Chat.create(chatData);
    return Chat.findById(createdChat._id).populate('users', '-password');
  }

  async getUserChats(userId, skip = 0, limit = 20) {
    return Chat.find({ users: { $elemMatch: { $eq: userId } }, isDeleted: false })
      .populate('users', '-password')
      .populate('groupAdmin', '-password')
      .populate({
        path: 'latestMessage',
        populate: { path: 'sender', select: 'name avatar email' }
      })
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(limit);
  }
}

export const chatRepository = new ChatRepository();
