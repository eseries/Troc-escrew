import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import { User } from '../models';

export const verifyUser = async (req: AuthRequest, res: Response) => {
  const { fullName, phone, bvn } = req.body;
  const userId = req.user!.id;

  try {
    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.fullName = fullName || user.fullName;
    user.phone = phone || user.phone;
    user.bvn = bvn || user.bvn;
    user.isVerified = true;
    await user.save();

    res.json({
      message: 'User verified successfully',
      user: {
        id: user.id,
        fullName: user.fullName,
        phone: user.phone,
        isVerified: user.isVerified,
      },
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
