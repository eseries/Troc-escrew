import express from 'express';
import { getMessages, sendMessage } from '../controllers/chatController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/:escrowId', protect, getMessages);
router.post('/', protect, sendMessage);

export default router;
