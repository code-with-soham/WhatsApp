import express from 'express';
import { getMe, searchUsers } from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect); // all user routes protected

router.get('/me', getMe);
router.get('/search', searchUsers);

export default router;
