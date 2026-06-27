import EventEmitter from 'events';
import { Logger } from '../src/utils/Logger.js';

class EventBus extends EventEmitter {
  constructor() {
    super();
  }

  publish(eventName, payload) {
    Logger.info(`[EventBus] Publishing event: ${eventName}`);
    this.emit(eventName, payload);
  }

  subscribe(eventName, callback) {
    this.on(eventName, async (payload) => {
      try {
        await callback(payload);
      } catch (error) {
        Logger.error(`[EventBus] Error processing event ${eventName}`, error);
      }
    });
  }
}

export const eventBus = new EventBus();

// Core Event Types
export const EVENTS = {
  MESSAGE_CREATED: 'MessageCreated',
  MESSAGE_DELETED: 'MessageDeleted',
  MESSAGE_EDITED: 'MessageEdited',
  USER_ONLINE: 'UserOnline',
  USER_OFFLINE: 'UserOffline',
  GROUP_CREATED: 'GroupCreated',
  USER_JOINED_GROUP: 'UserJoinedGroup',
  REACTION_ADDED: 'ReactionAdded',
};
