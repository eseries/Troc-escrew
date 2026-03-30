import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

class ChatMessage extends Model {
  public id!: number;
  public escrowId!: number;
  public senderId!: number;
  public content!: string;
  public type!: 'text' | 'image';
  public imageUrl?: string;
  public readonly createdAt!: Date;
}

ChatMessage.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  escrowId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  senderId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  type: {
    type: DataTypes.ENUM('text', 'image'),
    defaultValue: 'text',
  },
  imageUrl: {
    type: DataTypes.STRING,
    allowNull: true,
  },
}, {
  sequelize,
  modelName: 'ChatMessage',
  updatedAt: false,
});

export default ChatMessage;
