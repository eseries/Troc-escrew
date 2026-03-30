import axios from 'axios';
import { io } from 'socket.io-client';
import type { Escrow, Transaction, Message } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: "https://your-backend.onrender.com",
});

// Add interceptor for auth token
api.interceptors.request.use((config) => {
  const authStorage = localStorage.getItem('auth-storage');
  if (authStorage) {
    const { state } = JSON.parse(authStorage);
    if (state.token) {
      config.headers.Authorization = `Bearer ${state.token}`;
    }
  }
  return config;
});

export const socket = io(SOCKET_URL);

export const authApi = {
  register: async (data: any) => {
    const res = await api.post('/auth/register', data);
    return res.data;
  },
  login: async (data: any) => {
    const res = await api.post('/auth/login', data);
    return res.data;
  },
  verifyOtp: async (otp: string): Promise<boolean> => {
    // Mock OTP verification for now, as backend doesn't have it yet
    return otp === '1234';
  }
};

export const escrowApi = {
  getAll: async (): Promise<Escrow[]> => {
    const res = await api.get('/escrow');
    return res.data;
  },
  getById: async (id: string): Promise<Escrow> => {
    const res = await api.get(`/escrow/${id}`);
    return res.data;
  },
  create: async (data: Partial<Escrow>): Promise<Escrow> => {
    const res = await api.post('/escrow/create', data);
    return res.data;
  },
  fund: async (id: string): Promise<Escrow> => {
    const res = await api.patch(`/escrow/${id}/fund`);
    return res.data;
  },
  release: async (id: string): Promise<Escrow> => {
    const res = await api.patch(`/escrow/${id}/release`);
    return res.data;
  },
  updateStatus: async (id: string, status: string): Promise<Escrow> => {
    const res = await api.patch(`/escrow/${id}/status`, { status });
    return res.data;
  }
};

export const transactionApi = {
  getRecent: async (): Promise<Transaction[]> => {
    const res = await api.get('/wallet/info');
    return res.data.transactions.map((t: any) => ({
      id: t.id,
      amount: t.amount,
      type: t.type === 'deposit' || t.type === 'escrow_release' ? 'CREDIT' : 'DEBIT',
      status: t.status,
      description: t.description,
      date: t.createdAt,
      escrowId: t.escrowId,
    }));
  }
};

export const chatApi = {
  getMessages: async (escrowId: string): Promise<Message[]> => {
    const res = await api.get(`/chat/${escrowId}`);
    return res.data;
  },
  sendMessage: async (data: { escrowId: string, content: string }): Promise<Message> => {
    const res = await api.post('/chat', data);
    return res.data;
  }
};

export const verifyApi = {
  verify: async (data: any) => {
    const res = await api.post('/verify', data);
    return res.data;
  }
};

export const walletApi = {
  getInfo: async () => {
    const res = await api.get('/wallet/info');
    return res.data;
  },
  deposit: async (data: { amount: number, reference: string }) => {
    const res = await api.post('/wallet/deposit', data);
    return res.data;
  },
  withdraw: async (data: { amount: number }) => {
    const res = await api.post('/wallet/withdraw', data);
    return res.data;
  }
};
