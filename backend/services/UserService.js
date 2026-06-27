import { userRepository } from '../repositories/UserRepository.js';
import { ApiError } from '../src/utils/ApiError.js';
import AuditLog from '../models/AuditLog.js';

class UserService {
  async getProfile(userId) {
    const user = await userRepository.findById(userId);
    if (!user) throw new ApiError(404, 'User not found');
    return user;
  }

  async searchUsers(keyword, currentUserId) {
    if (!keyword) {
      return [];
    }
    return userRepository.searchUsers(keyword, currentUserId);
  }

  // Future features like update profile, block, etc. can go here.
}

export const userService = new UserService();
