import User from '../models/User.js';

class UserRepository {
  async findById(id) {
    return User.findById(id).where({ isDeleted: false });
  }

  async findByEmail(email) {
    return User.findOne({ email, isDeleted: false });
  }

  async create(userData) {
    return User.create(userData);
  }

  async searchUsers(keyword, currentUserId) {
    const query = {
      isDeleted: false,
      _id: { $ne: currentUserId },
      $or: [
        { name: { $regex: keyword, $options: 'i' } },
        { email: { $regex: keyword, $options: 'i' } }
      ]
    };
    return User.find(query).limit(10);
  }
}

export const userRepository = new UserRepository();
