import express from 'express';
import { accessChat, fetchChats } from '../controllers/chatController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect); // all chat routes protected

router.post('/private', accessChat);
router.get('/', fetchChats);

export default router;
