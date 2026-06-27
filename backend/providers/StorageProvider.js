/**
 * Abstract class defining the contract for Storage Providers (e.g., Cloudinary, S3).
 */
class StorageProvider {
  /**
   * Uploads a file buffer
   * @param {Buffer} fileBuffer
   * @param {String} folder 
   * @param {String} resourceType ('image', 'video', 'raw')
   * @returns {Object} { url, publicId, width, height, duration, format, bytes }
   */
  async uploadFile(fileBuffer, folder, resourceType = 'auto') {
    throw new Error('Method not implemented.');
  }

  /**
   * Deletes a file by its public ID
   * @param {String} publicId
   * @param {String} resourceType 
   */
  async deleteFile(publicId, resourceType = 'image') {
    throw new Error('Method not implemented.');
  }
}

export default StorageProvider;
