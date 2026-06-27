import { userService } from '../services/UserService.js';
import { asyncHandler } from '../src/utils/AsyncHandler.js';
import { ApiResponse } from '../src/utils/ApiResponse.js';
import { UserDTO } from '../dtos/UserDTO.js';

/**
 * @swagger
 * /users/me:
 *   get:
 *     summary: Get current logged in user details
 *     tags: [Users]
 */
export const getMe = asyncHandler(async (req, res) => {
  const user = await userService.getProfile(req.user._id);
  res.json(new ApiResponse(200, UserDTO.fromEntity(user), 'Profile retrieved'));
});

/**
 * @swagger
 * /users/search:
 *   get:
 *     summary: Search users by name or email
 *     tags: [Users]
 *     parameters:
 *       - in: query
 *         name: q
 *         schema:
 *           type: string
 *         description: Search keyword
 */
export const searchUsers = asyncHandler(async (req, res) => {
  const keyword = req.query.q;
  const users = await userService.searchUsers(keyword, req.user._id);
  res.json(new ApiResponse(200, UserDTO.fromList(users), 'Users fetched successfully'));
});
