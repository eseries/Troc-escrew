import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export type TransactionType = 'deposit' | 'withdrawal' | 'escrow_fund' | 'escrow_release';
export type TransactionStatus = 'success' | 'pending' | 'failed';

class Transaction extends Model {
  public id!: number;
  public userId!: number;
  public escrowId?: number;
  public type!: TransactionType;
  public amount!: number;
  public status!: TransactionStatus;
  public reference?: string;
  public description?: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Transaction.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  escrowId: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  type: {
    type: DataTypes.ENUM('deposit', 'withdrawal', 'escrow_fund', 'escrow_release'),
    allowNull: false,
  },
  amount: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('success', 'pending', 'failed'),
    defaultValue: 'pending',
  },
  reference: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  description: {
    type: DataTypes.STRING,
    allowNull: true,
  },
}, {
  sequelize,
  modelName: 'Transaction',
});

export default Transaction;
