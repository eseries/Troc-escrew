import express from 'express';
import { deposit, withdraw, getWalletInfo } from '../controllers/walletController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/info', protect, getWalletInfo);
router.post('/deposit', protect, deposit);
router.post('/withdraw', protect, withdraw);

export default router;
