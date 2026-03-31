import type { Escrow, Transaction, Message, User } from '../types';

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockAuth = {
  login: async (phone: string): Promise<{ user: User, token: string }> => {
    await sleep(1000);
    return {
      user: { 
        id: 'user-1', 
        phone, 
        isVerified: true,
        email: 'user@example.com',
        fullName: 'Demo User',
        balance: 1000000
      },
      token: 'mock-jwt-token'
    };
  },
  verifyOtp: async (otp: string): Promise<boolean> => {
    await sleep(1000);
    return otp === '1234';
  }
};

const MOCK_ESCROWS: Escrow[] = [
  {
    id: 'esc-1',
    title: 'iPhone 13 Pro',
    description: 'Used iPhone 13 Pro, 128GB, Blue.',
    amount: 450000,
    sellerId: 'user-2',
    buyerId: 'user-1',
    sellerPhone: '08123456789',
    status: 'FUNDED',
    deliveryMethod: 'GIG Logistics',
    inspectionPeriod: 2,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: 'esc-2',
    title: 'MacBook Air M2',
    description: 'Brand new MacBook Air M2, 8GB RAM, 256GB SSD.',
    amount: 950000,
    sellerId: 'user-1',
    buyerId: 'user-3',
    sellerPhone: '08123456780',
    status: 'CREATED',
    deliveryMethod: 'Pick up',
    inspectionPeriod: 1,
    createdAt: new Date(Date.now() - 43200000).toISOString(),
    updatedAt: new Date(Date.now() - 43200000).toISOString(),
  }
];

export const mockEscrow = {
  getAll: async (): Promise<Escrow[]> => {
    await sleep(1000);
    return MOCK_ESCROWS;
  },
  getById: async (id: string): Promise<Escrow | undefined> => {
    await sleep(800);
    return MOCK_ESCROWS.find(e => e.id === id);
  },
  create: async (data: Partial<Escrow>): Promise<Escrow> => {
    await sleep(1500);
    const newEscrow: Escrow = {
      id: `esc-${Math.random().toString(36).substr(2, 9)}`,
      title: data.title || '',
      description: data.description || '',
      amount: data.amount || 0,
      sellerId: 'user-2',
      buyerId: 'user-1',
      sellerPhone: data.sellerPhone || '',
      status: 'CREATED',
      deliveryMethod: data.deliveryMethod || 'Standard',
      inspectionPeriod: data.inspectionPeriod || 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    return newEscrow;
  }
};

export const mockTransactions = {
  getRecent: async (): Promise<Transaction[]> => {
    await sleep(800);
    return MOCK_ESCROWS.map(e => ({
      id: `tr-${e.id}`,
      escrowId: e.id,
      amount: e.amount,
      type: e.buyerId === 'user-1' ? 'DEBIT' : 'CREDIT',
      status: e.status,
      counterparty: e.buyerId === 'user-1' ? e.sellerPhone : 'Buyer',
      date: e.createdAt,
    }));
  }
};

export const mockChat = {
  getMessages: async (escrowId: string): Promise<Message[]> => {
    await sleep(500);
    return [
      {
        id: 'msg-1',
        escrowId,
        senderId: 'user-2',
        content: 'Hello, is the payment confirmed?',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        type: 'text'
      },
      {
        id: 'msg-2',
        escrowId,
        senderId: 'user-1',
        content: 'Yes, just funded the escrow. Please ship the item.',
        timestamp: new Date(Date.now() - 3000000).toISOString(),
        type: 'text'
      }
    ];
  },
  sendMessage: async (escrowId: string, content: string): Promise<Message> => {
    await sleep(300);
    return {
      id: Math.random().toString(36).substr(2, 9),
      escrowId,
      senderId: 'user-1',
      content,
      timestamp: new Date().toISOString(),
      type: 'text'
    };
  }
};
