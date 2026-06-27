import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  content: {
    type: String,
    trim: true,
  },
  chat: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Chat',
    required: true,
  },
  messageType: {
    type: String,
    enum: ['text', 'image', 'video', 'document', 'audio', 'voice'],
    default: 'text',
  },
  attachments: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Attachment'
  }],
  readBy: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  }],
  deliveredTo: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  }],
  replyTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Message',
    default: null,
  },
  
  // Future AI Features
  aiSummary: { type: String, default: null },
  aiTranslation: { type: String, default: null },

  // Encryption Ready
  isEncrypted: { type: Boolean, default: false },
  encryptionVersion: { type: String, default: 'v1' },
  keyFingerprint: { type: String, default: null },

  // Message Status
  isEdited: { type: Boolean, default: false },
  isStarred: { type: Boolean, default: false },
  isPinned: { type: Boolean, default: false },

  // Message Interactivity
  reactions: [{
    emoji: { type: String, required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
  }],
  forwardedFrom: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Message',
    default: null,
  },
  replyPreview: { type: String, default: null },
  replySender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },

  // Soft Delete
  isDeleted: { type: Boolean, default: false },
  deletedAt: { type: Date, default: null },
  deletedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null }
}, {
  timestamps: true,
});

// Indexing for performance
messageSchema.index({ chat: 1, createdAt: -1 });
messageSchema.index({ sender: 1 });

const Message = mongoose.model('Message', messageSchema);
export default Message;
