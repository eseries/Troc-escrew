export type User = {
  id: number;
  email: string;
  phone: string;
  fullName: string;
  balance: number;
  isVerified: boolean;
};

export type EscrowStatus = 'CREATED' | 'FUNDED' | 'SHIPPED' | 'DELIVERED' | 'RELEASED' | 'DISPUTED';

export type Escrow = {
  id: string;
  title: string;
  description: string;
  amount: number;
  sellerId: string;
  buyerId: string;
  sellerPhone: string;
  status: EscrowStatus;
  deliveryMethod: string;
  inspectionPeriod: number; // in days
  createdAt: string;
  updatedAt: string;
};

export type Transaction = {
  id: string;
  escrowId: string;
  amount: number;
  type: 'CREDIT' | 'DEBIT';
  status: EscrowStatus;
  counterparty: string;
  date: string;
};

export type Message = {
  id: string;
  escrowId: string;
  senderId: string;
  content: string;
  timestamp: string;
  type: 'text' | 'image';
  imageUrl?: string;
};
