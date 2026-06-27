import mongoose from 'mongoose';

const chatSchema = new mongoose.Schema({
  isGroupChat: {
    type: Boolean,
    default: false,
  },
  chatName: {
    type: String,
    trim: true,
  },
  users: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  }],
  latestMessage: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Message',
  },
  groupAdmin: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  groupAdmins: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  }],
  groupModerators: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  }],
  groupDescription: { type: String, default: '' },
  groupAvatar: { type: String, default: '' },
  
  // Future AI Features
  aiChatSummary: { type: String, default: null },

  // Soft Delete
  isDeleted: { type: Boolean, default: false },
  deletedAt: { type: Date, default: null },
  deletedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null }
}, {
  timestamps: true,
});

// Indexing for performance
chatSchema.index({ users: 1 });
chatSchema.index({ 'latestMessage.createdAt': -1 });

const Chat = mongoose.model('Chat', chatSchema);
export default Chat;
