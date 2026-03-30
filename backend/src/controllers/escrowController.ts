import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import { Escrow, TransactionLog, User, Transaction } from '../models';
import { emitNewTransaction, getIO } from '../sockets/socket';
import { sequelize } from '../config/database';
import { Op } from 'sequelize';

export const createEscrow = async (req: AuthRequest, res: Response) => {
  const { title, description, amount, sellerPhone, deliveryMethod, inspectionPeriod } = req.body;
  const buyerId = req.user!.id;

  try {
    const seller = await User.findOne({ where: { phone: sellerPhone } });
    if (!seller) {
      return res.status(404).json({ message: 'Seller not found with this phone number' });
    }

    const escrow = await Escrow.create({
      title,
      description,
      amount,
      sellerId: seller.id,
      buyerId,
      deliveryMethod,
      inspectionPeriod,
      status: 'pending',
    });

    await TransactionLog.create({
      escrowId: escrow.id,
      userId: buyerId,
      action: 'pending',
      newStatus: 'pending',
    });

    emitNewTransaction({
      id: escrow.id,
      amount: escrow.amount,
      status: escrow.status,
      title: escrow.title,
    });

    res.status(201).json(escrow);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getEscrows = async (req: AuthRequest, res: Response) => {
  const userId = req.user!.id;

  try {
    const escrows = await Escrow.findAll({
      where: {
        [Op.or]: [{ buyerId: userId }, { sellerId: userId }],
      },
      include: [
        { model: User, as: 'seller', attributes: ['id', 'phone', 'fullName'] },
        { model: User, as: 'buyer', attributes: ['id', 'phone', 'fullName'] },
      ],
      order: [['createdAt', 'DESC']],
    });
    res.json(escrows);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getEscrowById = async (req: AuthRequest, res: Response) => {
  const id = Number(req.params.id);
  if (!id || isNaN(id)) {
    return res.status(400).json({ error: "Invalid ID" });
  }

  const userId = req.user!.id;

  try {
    const escrow = await Escrow.findByPk(id, {
      include: [
        { model: User, as: 'seller', attributes: ['id', 'phone', 'fullName'] },
        { model: User, as: 'buyer', attributes: ['id', 'phone', 'fullName'] },
        { model: TransactionLog, order: [['createdAt', 'DESC']] }
      ],
    });

    if (!escrow) {
      return res.status(404).json({ message: 'Escrow not found' });
    }

    if (escrow.buyerId !== userId && escrow.sellerId !== userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json(escrow);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const fundEscrow = async (req: AuthRequest, res: Response) => {
  const id = Number(req.params.id);
  if (!id || isNaN(id)) {
    return res.status(400).json({ error: "Invalid ID" });
  }
  
  const buyerId = req.user!.id;
  const t = await sequelize.transaction();

  try {
    const escrow = await Escrow.findByPk(id, { transaction: t });
    if (!escrow) {
      await t.rollback();
      return res.status(404).json({ message: 'Escrow not found' });
    }

    if (escrow.buyerId !== buyerId) {
      await t.rollback();
      return res.status(403).json({ message: 'Only buyer can fund this escrow' });
    }

    if (escrow.status !== 'pending') {
      await t.rollback();
      return res.status(400).json({ message: 'Escrow is already funded or in another state' });
    }

    const buyer = await User.findByPk(buyerId, { transaction: t });
    if (!buyer || Number(buyer.balance) < Number(escrow.amount)) {
      await t.rollback();
      return res.status(400).json({ message: 'Insufficient balance in wallet' });
    }

    // Deduct from buyer
    const newBalance = Number(buyer.balance) - Number(escrow.amount);
    await buyer.update({ balance: newBalance }, { transaction: t });

    // Update escrow
    const previousStatus = escrow.status;
    await escrow.update({ status: 'funded' }, { transaction: t });

    // Transaction Log
    await TransactionLog.create({
      escrowId: escrow.id,
      userId: buyerId,
      action: 'funded',
      previousStatus,
      newStatus: 'funded',
    }, { transaction: t });

    // Financial Transaction Record
    await Transaction.create({
      userId: buyerId,
      escrowId: escrow.id,
      type: 'escrow_fund',
      amount: escrow.amount,
      status: 'success',
      description: `Funding escrow: ${escrow.title}`
    }, { transaction: t });

    await t.commit();

    getIO().to(String(escrow.id)).emit('status-updated', {
      escrowId: escrow.id,
      status: 'funded',
    });

    getIO().emit('new-transaction', { amount: escrow.amount, status: 'funded', escrowId: escrow.id });

    res.json(escrow);
  } catch (error: any) {
    await t.rollback();
    res.status(500).json({ message: error.message });
  }
};

export const updateEscrowStatus = async (req: AuthRequest, res: Response) => {
  const id = Number(req.params.id);
  if (!id || isNaN(id)) {
    return res.status(400).json({ error: "Invalid ID" });
  }

  const { status } = req.body; // shipped, delivered
  const userId = req.user!.id;

  try {
    const escrow = await Escrow.findByPk(id);
    if (!escrow) return res.status(404).json({ message: 'Escrow not found' });

    // Basic validation
    if (status === 'shipped' && escrow.sellerId !== userId) return res.status(403).json({ message: 'Only seller can mark as shipped' });
    if (status === 'delivered' && escrow.sellerId !== userId) return res.status(403).json({ message: 'Only seller can mark as delivered' });

    const previousStatus = escrow.status;
    await escrow.update({ status });

    await TransactionLog.create({
      escrowId: escrow.id,
      userId,
      action: status,
      previousStatus,
      newStatus: status,
    });

    getIO().to(String(escrow.id)).emit('status-updated', {
      escrowId: escrow.id,
      status,
    });

    res.json(escrow);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const releaseEscrow = async (req: AuthRequest, res: Response) => {
  const id = Number(req.params.id);
  if (!id || isNaN(id)) {
    return res.status(400).json({ error: "Invalid ID" });
  }

  const buyerId = req.user!.id;
  const t = await sequelize.transaction();

  try {
    const escrow = await Escrow.findByPk(id, { transaction: t });
    if (!escrow) {
      await t.rollback();
      return res.status(404).json({ message: 'Escrow not found' });
    }

    if (escrow.buyerId !== buyerId) {
      await t.rollback();
      return res.status(403).json({ message: 'Only buyer can release funds' });
    }

    if (escrow.status !== 'delivered') {
      await t.rollback();
      return res.status(400).json({ message: 'Funds can only be released after delivery' });
    }

    const seller = await User.findByPk(escrow.sellerId, { transaction: t });
    if (!seller) {
      await t.rollback();
      return res.status(404).json({ message: 'Seller not found' });
    }

    // Add to seller balance
    const newBalance = Number(seller.balance) + Number(escrow.amount);
    await seller.update({ balance: newBalance }, { transaction: t });

    // Update escrow
    const previousStatus = escrow.status;
    await escrow.update({ status: 'released' }, { transaction: t });

    // Transaction Log
    await TransactionLog.create({
      escrowId: escrow.id,
      userId: buyerId,
      action: 'released',
      previousStatus,
      newStatus: 'released',
    }, { transaction: t });

    // Financial Transaction Record
    await Transaction.create({
      userId: seller.id,
      escrowId: escrow.id,
      type: 'escrow_release',
      amount: escrow.amount,
      status: 'success',
      description: `Earnings from escrow: ${escrow.title}`
    }, { transaction: t });

    await t.commit();

    getIO().to(String(escrow.id)).emit('status-updated', {
      escrowId: escrow.id,
      status: 'released',
    });

    getIO().emit('escrow-released', { amount: escrow.amount, status: 'released', escrowId: escrow.id });

    res.json(escrow);
  } catch (error: any) {
    await t.rollback();
    res.status(500).json({ message: error.message });
  }
};
