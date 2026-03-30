import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import { User, Transaction } from '../models';
import { sequelize } from '../config/database';

export const deposit = async (req: AuthRequest, res: Response) => {
  const { amount, reference } = req.body;
  const userId = req.user!.id;

  const t = await sequelize.transaction();

  try {
    const user = await User.findByPk(userId, { transaction: t });
    if (!user) {
      await t.rollback();
      return res.status(404).json({ message: 'User not found' });
    }

    // Update user balance
    const newBalance = Number(user.balance) + Number(amount);
    await user.update({ balance: newBalance }, { transaction: t });

    // Create transaction log
    await Transaction.create({
      userId,
      type: 'deposit',
      amount,
      status: 'success',
      reference,
      description: 'Wallet deposit'
    }, { transaction: t });

    await t.commit();
    res.json({ message: 'Deposit successful', balance: newBalance });
  } catch (error: any) {
    await t.rollback();
    res.status(500).json({ message: error.message });
  }
};

export const withdraw = async (req: AuthRequest, res: Response) => {
  const { amount } = req.body;
  const userId = req.user!.id;

  const t = await sequelize.transaction();

  try {
    const user = await User.findByPk(userId, { transaction: t });
    if (!user) {
      await t.rollback();
      return res.status(404).json({ message: 'User not found' });
    }

    if (Number(user.balance) < Number(amount)) {
      await t.rollback();
      return res.status(400).json({ message: 'Insufficient balance' });
    }

    // Update user balance
    const newBalance = Number(user.balance) - Number(amount);
    await user.update({ balance: newBalance }, { transaction: t });

    // Create transaction log
    await Transaction.create({
      userId,
      type: 'withdrawal',
      amount,
      status: 'success',
      description: 'Wallet withdrawal'
    }, { transaction: t });

    await t.commit();
    res.json({ message: 'Withdrawal successful', balance: newBalance });
  } catch (error: any) {
    await t.rollback();
    res.status(500).json({ message: error.message });
  }
};

export const getWalletInfo = async (req: AuthRequest, res: Response) => {
  const userId = req.user!.id;

  try {
    const user = await User.findByPk(userId, {
      attributes: ['balance']
    });

    const transactions = await Transaction.findAll({
      where: { userId },
      order: [['createdAt', 'DESC']]
    });

    res.json({
      balance: user?.balance || 0,
      transactions
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
