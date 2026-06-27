import mongoose from 'mongoose';

const conversationSettingsSchema = new mongoose.Schema({
  chat: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Chat',
    required: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  mutedUntil: {
    type: Date,
    default: null,
  },
  pinned: {
    type: Boolean,
    default: false,
  },
  archived: {
    type: Boolean,
    default: false,
  },
  wallpaper: {
    type: String,
    default: null,
  },
  disappearingMessages: {
    type: Number, // duration in seconds, null if off
    default: null,
  },
  notificationPreference: {
    type: String,
    enum: ['all', 'mentions', 'none'],
    default: 'all',
  }
}, {
  timestamps: true,
});

conversationSettingsSchema.index({ chat: 1, user: 1 }, { unique: true });

const ConversationSettings = mongoose.model('ConversationSettings', conversationSettingsSchema);
export default ConversationSettings;
