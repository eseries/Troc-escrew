import User from './User';
import Escrow from './Escrow';
import TransactionLog from './TransactionLog';
import ChatMessage from './ChatMessage';
import Transaction from './Transaction';

// User <-> Escrow
User.hasMany(Escrow, { as: 'sellerEscrows', foreignKey: 'sellerId' });
User.hasMany(Escrow, { as: 'buyerEscrows', foreignKey: 'buyerId' });
Escrow.belongsTo(User, { as: 'seller', foreignKey: 'sellerId' });
Escrow.belongsTo(User, { as: 'buyer', foreignKey: 'buyerId' });

// Escrow <-> TransactionLog
Escrow.hasMany(TransactionLog, { foreignKey: 'escrowId' });
TransactionLog.belongsTo(Escrow, { foreignKey: 'escrowId' });

// User <-> TransactionLog
User.hasMany(TransactionLog, { foreignKey: 'userId' });
TransactionLog.belongsTo(User, { foreignKey: 'userId' });

// Escrow <-> ChatMessage
Escrow.hasMany(ChatMessage, { foreignKey: 'escrowId' });
ChatMessage.belongsTo(Escrow, { foreignKey: 'escrowId' });

// User <-> ChatMessage
User.hasMany(ChatMessage, { foreignKey: 'senderId' });
ChatMessage.belongsTo(User, { foreignKey: 'senderId' });

// User <-> Transaction
User.hasMany(Transaction, { foreignKey: 'userId' });
Transaction.belongsTo(User, { foreignKey: 'userId' });

// Escrow <-> Transaction
Escrow.hasMany(Transaction, { foreignKey: 'escrowId' });
Transaction.belongsTo(Escrow, { foreignKey: 'escrowId' });

export {
  User,
  Escrow,
  TransactionLog,
  ChatMessage,
  Transaction
};
