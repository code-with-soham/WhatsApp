import express from 'express';
import { sendMessage, fetchMessages } from '../controllers/messageController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.post('/', sendMessage);
router.get('/:chatId', fetchMessages);

export default router;
