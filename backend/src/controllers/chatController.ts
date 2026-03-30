import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import { ChatMessage, Escrow } from '../models';
import { getIO } from '../sockets/socket';
import { Op } from 'sequelize';

export const getMessages = async (req: AuthRequest, res: Response) => {
  const { escrowId } = req.params;
  const userId = req.user!.id;

  try {
    const escrow = await Escrow.findByPk(escrowId as string);
    if (!escrow) {
      return res.status(404).json({ message: 'Escrow not found' });
    }

    if (escrow.buyerId !== userId && escrow.sellerId !== userId) {
      return res.status(403).json({ message: 'Not authorized to view these messages' });
    }

    const messages = await ChatMessage.findAll({
      where: { escrowId },
      order: [['createdAt', 'ASC']],
    });

    res.json(messages);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const sendMessage = async (req: AuthRequest, res: Response) => {
  const { escrowId, content, type } = req.body;
  const senderId = req.user!.id;

  try {
    const escrow = await Escrow.findByPk(escrowId as string);
    if (!escrow) {
      return res.status(404).json({ message: 'Escrow not found' });
    }

    if (escrow.buyerId !== senderId && escrow.sellerId !== senderId) {
      return res.status(403).json({ message: 'Not authorized to send messages to this escrow' });
    }

    const message = await ChatMessage.create({
      escrowId,
      senderId,
      content,
      type: type || 'text',
    });

    // Notify room via socket
    getIO().to(escrowId).emit('new-message', message);

    res.status(201).json(message);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
