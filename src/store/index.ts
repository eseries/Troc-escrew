import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Escrow } from '../types';

interface AuthState {
  user: User | null;
  token: string | null;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      setAuth: (user, token) => set({ user, token }),
      logout: () => set({ user: null, token: null }),
    }),
    {
      name: 'auth-storage',
    }
  )
);

interface EscrowState {
  currentEscrow: Escrow | null;
  setCurrentEscrow: (escrow: Escrow | null) => void;
}

export const useEscrowStore = create<EscrowState>((set) => ({
  currentEscrow: null,
  setCurrentEscrow: (escrow) => set({ currentEscrow: escrow }),
}));
