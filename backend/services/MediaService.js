import Attachment from '../models/Attachment.js';
import { storageProvider } from '../providers/CloudinaryProvider.js';
import { ApiError } from '../src/utils/ApiError.js';

class MediaService {
  /**
   * Universal upload pipeline for images, videos, audio, docs.
   */
  async uploadMedia(uploaderId, file, attachmentType = 'image') {
    if (!file || !file.buffer) {
      throw new ApiError(400, 'No file provided for upload');
    }

    let resourceType = 'auto';
    if (attachmentType === 'document' || attachmentType === 'zip') {
      resourceType = 'raw';
    }

    try {
      const uploadResult = await storageProvider.uploadFile(file.buffer, 'nexuschat', resourceType);

      const attachment = await Attachment.create({
        uploader: uploaderId,
        url: uploadResult.url,
        publicId: uploadResult.publicId,
        mimeType: file.mimetype,
        fileSize: uploadResult.bytes,
        width: uploadResult.width,
        height: uploadResult.height,
        duration: uploadResult.duration,
        attachmentType,
      });

      return attachment;
    } catch (error) {
      throw new ApiError(500, `Media upload failed: ${error.message}`);
    }
  }

  async deleteMedia(attachmentId) {
    const attachment = await Attachment.findById(attachmentId);
    if (!attachment) throw new ApiError(404, 'Attachment not found');

    const resourceType = ['image', 'video'].includes(attachment.attachmentType) ? 'image' : 'raw';
    
    await storageProvider.deleteFile(attachment.publicId, resourceType);
    
    attachment.isDeleted = true;
    await attachment.save();
    
    return true;
  }
}

export const mediaService = new MediaService();
