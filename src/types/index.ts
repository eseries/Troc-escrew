export type User = {
  id: string | number;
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
  sellerId: string | number;
  buyerId: string | number;
  sellerPhone: string;
  status: EscrowStatus;
  deliveryMethod: string;
  inspectionPeriod: number; // in days
  createdAt: string;
  updatedAt: string;
  seller?: {
    fullName: string;
    phone: string;
  };
  buyer?: {
    fullName: string;
    phone: string;
  };
};

export type Transaction = {
  id: string;
  escrowId?: string;
  amount: number;
  type: 'CREDIT' | 'DEBIT';
  status: string;
  counterparty?: string;
  description?: string;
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
