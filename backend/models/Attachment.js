import mongoose from 'mongoose';

const attachmentSchema = new mongoose.Schema({
  uploader: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  url: {
    type: String,
    required: true,
  },
  publicId: {
    type: String,
    required: true,
  },
  mimeType: {
    type: String,
    required: true,
  },
  fileSize: {
    type: Number, // in bytes
    required: true,
  },
  width: {
    type: Number, // for images/videos
  },
  height: {
    type: Number, // for images/videos
  },
  duration: {
    type: Number, // for audio/videos in seconds
  },
  thumbnail: {
    type: String, // url to cloudinary generated thumbnail
  },
  attachmentType: {
    type: String,
    enum: ['image', 'video', 'audio', 'document', 'voice_note', 'sticker'],
    default: 'document',
  },
  isDeleted: { type: Boolean, default: false }
}, {
  timestamps: true,
});

attachmentSchema.index({ uploader: 1 });

const Attachment = mongoose.model('Attachment', attachmentSchema);
export default Attachment;
