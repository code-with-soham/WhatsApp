import { eventBus, EVENTS } from './EventBus.js';
import { socketGateway } from '../socket/SocketGateway.js';
import Notification from '../models/Notification.js';

export const setupEventSubscribers = () => {
  // 1. Message Created -> Emit Socket
  eventBus.subscribe(EVENTS.MESSAGE_CREATED, async (payload) => {
    const { chat, message } = payload;
    socketGateway.emitMessage(chat, message);
    
    // Auto-generate a notification for the recipient(s)
    // (In a real app, you'd filter out the sender)
    // Example: create Notification for each user in chat except sender
  });

  // 2. Group Created -> Emit Socket
  eventBus.subscribe(EVENTS.GROUP_CREATED, async (payload) => {
    const { chat } = payload;
    socketGateway.emitNewChat(chat);
  });

  // 3. User Joined Group -> Emit Socket & Notify
  eventBus.subscribe(EVENTS.USER_JOINED_GROUP, async (payload) => {
    const { chat, userId } = payload;
    
    // Notify the user they were added
    await Notification.create({
      user: userId,
      type: 'group_invite',
      title: 'Added to Group',
      body: `You were added to the group: ${chat.chatName}`,
      relatedData: { chatId: chat._id }
    });

    socketGateway.emitToUser(userId, 'group_added', chat);
  });
};
