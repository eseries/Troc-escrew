import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

class TransactionLog extends Model {
  public id!: number;
  public escrowId!: number;
  public userId!: number;
  public action!: string;
  public previousStatus!: string;
  public newStatus!: string;
  public readonly createdAt!: Date;
}

TransactionLog.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  escrowId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  action: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  previousStatus: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  newStatus: {
    type: DataTypes.STRING,
    allowNull: true,
  },
}, {
  sequelize,
  modelName: 'TransactionLog',
  updatedAt: false,
});

export default TransactionLog;
