import { groupService } from '../services/GroupService.js';
import { asyncHandler } from '../src/utils/AsyncHandler.js';
import { ApiResponse } from '../src/utils/ApiResponse.js';
import { ChatDTO } from '../dtos/ChatDTO.js';

/**
 * @swagger
 * /groups:
 *   post:
 *     summary: Create a new group
 *     tags: [Groups]
 */
export const createGroup = asyncHandler(async (req, res) => {
  const { name, users } = req.body;
  const group = await groupService.createGroup(name, users, req.user._id);
  res.status(201).json(new ApiResponse(201, ChatDTO.fromEntity(group), 'Group created successfully'));
});

/**
 * @swagger
 * /groups/{id}/rename:
 *   patch:
 *     summary: Rename a group
 *     tags: [Groups]
 */
export const renameGroup = asyncHandler(async (req, res) => {
  const { name } = req.body;
  const group = await groupService.renameGroup(req.params.id, name, req.user._id);
  res.json(new ApiResponse(200, ChatDTO.fromEntity(group), 'Group renamed successfully'));
});

/**
 * @swagger
 * /groups/{id}/members:
 *   post:
 *     summary: Add member to group
 *     tags: [Groups]
 */
export const addMemberToGroup = asyncHandler(async (req, res) => {
  const { userId } = req.body;
  const group = await groupService.addMember(req.params.id, userId, req.user._id);
  res.json(new ApiResponse(200, ChatDTO.fromEntity(group), 'User added to group'));
});
