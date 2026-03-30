import express from 'express';
import { 
  createEscrow, 
  getEscrows, 
  getEscrowById, 
  fundEscrow, 
  releaseEscrow, 
  updateEscrowStatus 
} from '../controllers/escrowController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/create', protect, createEscrow);
router.get('/', protect, getEscrows);
router.get('/:id', protect, getEscrowById);
router.patch('/:id/fund', protect, fundEscrow);
router.patch('/:id/release', protect, releaseEscrow);
router.patch('/:id/status', protect, updateEscrowStatus);

export default router;
