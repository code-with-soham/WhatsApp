import { userRepository } from '../repositories/UserRepository.js';
import { ApiError } from '../src/utils/ApiError.js';
import AuditLog from '../models/AuditLog.js';

class AuthService {
  async registerUser(userData) {
    const { name, email, password } = userData;

    const userExists = await userRepository.findByEmail(email);
    if (userExists) {
      throw new ApiError(400, 'User already exists');
    }

    const user = await userRepository.create({ name, email, password });
    if (!user) throw new ApiError(400, 'Invalid user data');

    // Audit Trail
    await AuditLog.create({
      user: user._id,
      action: 'login', // consider registration as first login
      targetResource: { resourceId: user._id, resourceModel: 'User' },
      metadata: { method: 'email_password' }
    });

    return user;
  }

  async loginUser(email, password) {
    const user = await userRepository.findByEmail(email);

    if (user && (await user.matchPassword(password))) {
      await AuditLog.create({
        user: user._id,
        action: 'login',
        targetResource: { resourceId: user._id, resourceModel: 'User' },
      });
      return user;
    } else {
      throw new ApiError(401, 'Invalid email or password');
    }
  }
}

export const authService = new AuthService();
