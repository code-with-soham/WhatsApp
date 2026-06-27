import { authService } from '../services/AuthService.js';
import { generateToken, clearTokens } from '../utils/generateToken.js';
import { asyncHandler } from '../src/utils/AsyncHandler.js';
import { ApiResponse } from '../src/utils/ApiResponse.js';
import { UserDTO } from '../dtos/UserDTO.js';
import jwt from 'jsonwebtoken';
import { ApiError } from '../src/utils/ApiError.js';

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 */
export const registerUser = asyncHandler(async (req, res) => {
  const user = await authService.registerUser(req.body);
  generateToken(res, user._id);
  
  res.status(201).json(
    new ApiResponse(201, UserDTO.fromEntity(user), 'User registered successfully')
  );
});

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login user
 *     tags: [Auth]
 */
export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await authService.loginUser(email, password);
  
  generateToken(res, user._id);
  
  res.json(
    new ApiResponse(200, UserDTO.fromEntity(user), 'User logged in successfully')
  );
});

/**
 * @swagger
 * /auth/logout:
 *   post:
 *     summary: Logout user
 *     tags: [Auth]
 */
export const logoutUser = asyncHandler(async (req, res) => {
  clearTokens(res);
  res.json(new ApiResponse(200, null, 'Logged out successfully'));
});

/**
 * @swagger
 * /auth/refresh:
 *   post:
 *     summary: Refresh JWT token
 *     tags: [Auth]
 */
export const refreshToken = asyncHandler(async (req, res) => {
  const token = req.cookies.jwtRefresh;
  if (!token) throw new ApiError(401, 'Not authorized, no refresh token');

  try {
    const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
    const newAccessToken = jwt.sign({ userId: decoded.userId }, process.env.JWT_SECRET, {
      expiresIn: process.env.ACCESS_TOKEN_EXPIRES || '15m'
    });

    res.cookie('jwt', newAccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV !== 'development',
      sameSite: 'strict',
      maxAge: 15 * 60 * 1000, 
    });

    res.json(new ApiResponse(200, null, 'Token refreshed'));
  } catch (error) {
    throw new ApiError(403, 'Invalid refresh token');
  }
});

/**
 * @swagger
 * /auth/profile:
 *   get:
 *     summary: Get current logged in user profile
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 */
export const getUserProfile = asyncHandler(async (req, res) => {
  res.json(new ApiResponse(200, UserDTO.fromEntity(req.user), 'Profile retrieved'));
});
