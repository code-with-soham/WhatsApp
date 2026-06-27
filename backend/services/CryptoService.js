import crypto from 'crypto';

/**
 * Abstraction layer for future End-to-End Encryption (E2EE)
 * Currently acts as a placeholder / symmetric test layer.
 */
class CryptoService {
  constructor() {
    this.algorithm = 'aes-256-gcm';
    this.secretKey = process.env.ENCRYPTION_SECRET || crypto.randomBytes(32).toString('hex');
  }

  /**
   * Encrypts a plaintext message
   * @param {string} text - The message to encrypt
   * @returns {Object} { encryptedData, iv, authTag }
   */
  encryptMessage(text) {
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv(this.algorithm, Buffer.from(this.secretKey, 'hex'), iv);
    
    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    const authTag = cipher.getAuthTag().toString('hex');

    return {
      encryptedData: encrypted,
      iv: iv.toString('hex'),
      authTag,
      version: 'v1'
    };
  }

  /**
   * Decrypts an encrypted payload
   */
  decryptMessage(encryptedData, iv, authTag) {
    const decipher = crypto.createDecipheriv(
      this.algorithm, 
      Buffer.from(this.secretKey, 'hex'), 
      Buffer.from(iv, 'hex')
    );
    decipher.setAuthTag(Buffer.from(authTag, 'hex'));
    
    let decrypted = decipher.update(encryptedData, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    
    return decrypted;
  }
}

export const cryptoService = new CryptoService();
