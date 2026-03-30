import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export type EscrowStatus = 'pending' | 'funded' | 'shipped' | 'delivered' | 'released' | 'disputed';

class Escrow extends Model {
  public id!: number;
  public title!: string;
  public description!: string;
  public amount!: number;
  public sellerId!: number;
  public buyerId!: number;
  public status!: EscrowStatus;
  public deliveryMethod!: string;
  public inspectionPeriod!: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Escrow.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  amount: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false,
  },
  sellerId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  buyerId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('pending', 'funded', 'shipped', 'delivered', 'released', 'disputed'),
    defaultValue: 'pending',
  },
  deliveryMethod: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  inspectionPeriod: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
  },
}, {
  sequelize,
  modelName: 'Escrow',
});

export default Escrow;
