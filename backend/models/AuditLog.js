import mongoose from 'mongoose';

const auditLogSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  action: {
    type: String,
    enum: [
      'login', 'logout', 'profile_update', 
      'message_deleted', 'group_created', 'admin_changed', 
      'user_blocked', 'user_unblocked'
    ],
    required: true,
  },
  targetResource: {
    resourceId: { type: mongoose.Schema.Types.ObjectId },
    resourceModel: { type: String, enum: ['User', 'Chat', 'Message', 'Group'] }
  },
  metadata: {
    type: mongoose.Schema.Types.Mixed,
  },
  ipAddress: String,
  userAgent: String,
}, {
  timestamps: true,
});

auditLogSchema.index({ user: 1, action: 1 });
auditLogSchema.index({ createdAt: -1 });

const AuditLog = mongoose.model('AuditLog', auditLogSchema);
export default AuditLog;
