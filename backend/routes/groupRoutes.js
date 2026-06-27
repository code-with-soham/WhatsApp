import express from 'express';
import { createGroup, renameGroup, addMemberToGroup } from '../controllers/groupController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.post('/', createGroup);
router.patch('/:id/rename', renameGroup);
router.post('/:id/members', addMemberToGroup);

export default router;
