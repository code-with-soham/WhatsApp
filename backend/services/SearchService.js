import User from '../models/User.js';
import Chat from '../models/Chat.js';
import Message from '../models/Message.js';
import { isFeatureEnabled } from '../config/featureFlags.js';

class SearchService {
  /**
   * Abstracted search across the platform.
   * Currently uses MongoDB Regex, prepared for ElasticSearch substitution.
   */
  async globalSearch(keyword, currentUserId) {
    if (!keyword || keyword.trim().length === 0) return { users: [], groups: [], messages: [] };
    
    const regex = new RegExp(keyword, 'i');

    const [users, groups, messages] = await Promise.all([
      // 1. Search Users
      User.find({
        isDeleted: false,
        _id: { $ne: currentUserId },
        $or: [{ name: regex }, { email: regex }]
      }).select('name email avatar').limit(10),

      // 2. Search Groups (where user is member)
      Chat.find({
        isGroupChat: true,
        isDeleted: false,
        users: { $elemMatch: { $eq: currentUserId } },
        $or: [{ chatName: regex }, { groupDescription: regex }]
      }).select('chatName groupDescription groupAvatar').limit(10),

      // 3. Search Messages (in chats user is part of)
      // This is expensive in Mongo without Text Indexes, so this is where ElasticSearch thrives.
      // For now, doing a basic lookup.
      Message.find({
        isDeleted: false,
        content: regex
      })
      .populate({
        path: 'chat',
        match: { users: { $elemMatch: { $eq: currentUserId } } }
      })
      .populate('sender', 'name avatar')
      .limit(10)
      .then(msgs => msgs.filter(m => m.chat != null)) // filter out msgs from chats user isn't in
    ]);

    return { users, groups, messages };
  }
}

export const searchService = new SearchService();
