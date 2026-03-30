import express from 'express';
import { verifyUser } from '../controllers/verifyController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/', protect, verifyUser);

export default router;
