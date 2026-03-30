import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Wallet, Bell, ShieldCheck, ChevronRight, Activity, X, Loader2, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Card, Button, Input } from '../../components/ui';
import { TransactionItem } from '../../components/dashboard/TransactionItem';
import { transactionApi, walletApi } from '../../services/api';
import { useAuthStore } from '../../store';
import { toast } from 'react-hot-toast';

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user } = useAuthStore();
  const [isDepositOpen, setIsDepositOpen] = useState(false);
  const [isWithdrawOpen, setIsWithdrawOpen] = useState(false);
  const [amount, setAmount] = useState('');
  
  const { data: transactions, isLoading: isLoadingTransactions } = useQuery({
    queryKey: ['transactions'],
    queryFn: transactionApi.getRecent,
    refetchInterval: 10000,
  });

  const { data: walletInfo } = useQuery({
    queryKey: ['wallet-info'],
    queryFn: walletApi.getInfo,
    refetchInterval: 30000,
  });

  const depositMutation = useMutation({
    mutationFn: (amount: number) => walletApi.deposit({ amount, reference: `DEP-${Date.now()}` }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wallet-info'] });
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
      setIsDepositOpen(false);
      setAmount('');
      toast.success('Deposit successful');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Deposit failed');
    }
  });

  const withdrawMutation = useMutation({
    mutationFn: (amount: number) => walletApi.withdraw({ amount }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wallet-info'] });
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
      setIsWithdrawOpen(false);
      setAmount('');
      toast.success('Withdrawal successful');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Withdrawal failed');
    }
  });

  const currentBalance = walletInfo?.balance ?? user?.balance ?? 0;

  const handleDeposit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || isNaN(Number(amount))) return;
    depositMutation.mutate(Number(amount));
  };

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || isNaN(Number(amount))) return;
    withdrawMutation.mutate(Number(amount));
  };

  return (
    <div className="p-4 space-y-6 bg-gray-50/50 min-h-screen relative">
      {/* Header */}
      <div className="flex justify-between items-center py-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-blue">
            {user?.fullName?.charAt(0) || 'U'}
          </div>
          <div>
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Welcome back</h2>
            <p className="font-extrabold text-gray-900 text-lg">{user?.fullName || 'User'}</p>
          </div>
        </div>
        <div className="flex gap-2 relative">
          <button className="p-2.5 bg-white rounded-xl shadow-soft border border-gray-100 active:scale-95 transition-all">
            <Bell size={20} className="text-gray-400" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-danger rounded-full border-2 border-white"></span>
          </button>
        </div>
      </div>

      {/* KYC Prompt */}
      {!user?.isVerified && (
        <Card className="bg-warning/10 border-warning/20 p-4 flex items-center justify-between group active:scale-[0.98] transition-all cursor-pointer" onClick={() => navigate('/verify')}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-warning shadow-sm">
              <ShieldCheck size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900">Verify your profile</p>
              <p className="text-[11px] text-gray-500 font-medium">Complete KYC to increase transaction limits.</p>
            </div>
          </div>
          <ChevronRight size={18} className="text-warning group-hover:translate-x-1 transition-transform" />
        </Card>
      )}

      {/* Wallet Card */}
      <Card className="bg-primary text-white border-none p-6 relative overflow-hidden shadow-blue-lg min-h-[180px] flex flex-col justify-between rounded-[32px]">
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-blue-400/20 rounded-full blur-3xl"></div>
        
        <div className="space-y-1 relative z-10">
          <div className="flex justify-between items-center opacity-80">
            <p className="text-[10px] font-bold uppercase tracking-widest">Total Balance</p>
            <Wallet size={16} />
          </div>
          <h1 className="text-4xl font-black tracking-tight">
            ₦{Number(currentBalance).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </h1>
        </div>

        <div className="flex gap-3 pt-4 relative z-10">
          <Button 
            onClick={() => setIsDepositOpen(true)}
            className="bg-white text-primary hover:bg-gray-100 border-none flex-1 py-3 text-xs font-black h-12 rounded-2xl active:scale-95 transition-all"
          >
            <ArrowDownLeft size={16} className="mr-1.5" />
            Deposit
          </Button>
          <Button 
            onClick={() => setIsWithdrawOpen(true)}
            className="bg-white/20 hover:bg-white/30 text-white border-none flex-1 py-3 text-xs font-black h-12 rounded-2xl active:scale-95 transition-all"
          >
            <ArrowUpRight size={16} className="mr-1.5" />
            Withdraw
          </Button>
        </div>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <Button 
          onClick={() => navigate('/escrow/new')}
          className="h-24 rounded-[28px] flex flex-col items-center justify-center gap-2 text-xs font-black shadow-blue active:scale-95 transition-all"
        >
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <Plus size={24} />
          </div>
          Create Escrow
        </Button>
        <Button 
          onClick={() => navigate('/analytics')}
          variant="secondary"
          className="h-24 rounded-[28px] flex flex-col items-center justify-center gap-2 text-xs font-black shadow-soft border-gray-100 bg-white text-gray-900 active:scale-95 transition-all"
        >
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
            <Activity size={24} className="text-primary" />
          </div>
          Live Analytics
        </Button>
      </div>

      {/* Recent Transactions */}
      <div className="space-y-4 pb-4">
        <div className="flex justify-between items-center">
          <h3 className="font-black text-gray-900">Recent Activity</h3>
          <button onClick={() => navigate('/escrows')} className="text-primary text-xs font-black flex items-center gap-1">
            See all <ChevronRight size={14} />
          </button>
        </div>

        <div className="space-y-3">
          {isLoadingTransactions ? (
            Array(3).fill(0).map((_, i) => (
              <div key={i} className="h-20 bg-gray-100 animate-pulse rounded-2xl w-full" />
            ))
          ) : transactions?.length ? (
            transactions.map(transaction => (
              <TransactionItem key={transaction.id} transaction={transaction} />
            ))
          ) : (
            <Card className="text-center py-12 space-y-3 border-dashed border-2 border-gray-200 bg-transparent rounded-[28px]">
              <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mx-auto">
                <Activity size={24} className="text-gray-300" />
              </div>
              <div className="space-y-1">
                <p className="text-gray-500 text-sm font-bold">No activity yet</p>
                <p className="text-gray-400 text-[11px] font-medium">Your transactions will appear here</p>
              </div>
              <Button variant="ghost" className="text-xs font-black text-primary" onClick={() => navigate('/escrow/new')}>Start your first deal</Button>
            </Card>
          )}
        </div>
      </div>

      {/* Deposit Modal */}
      {isDepositOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <Card className="w-full max-w-md bg-white rounded-t-[32px] sm:rounded-[32px] p-6 shadow-2xl animate-in slide-in-from-bottom duration-300">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-black text-gray-900">Deposit Funds</h2>
              <button onClick={() => setIsDepositOpen(false)} className="p-2 bg-gray-100 rounded-full text-gray-400 hover:text-gray-900 transition-colors">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleDeposit} className="space-y-6">
              <Input 
                label="Amount (₦)" 
                type="number" 
                placeholder="Enter amount to deposit" 
                autoFocus
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="text-lg font-bold"
              />
              <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10">
                <p className="text-[11px] text-primary font-bold uppercase tracking-widest mb-1">Payment Method</p>
                <p className="text-sm font-black text-gray-900">Bank Transfer / Card (Mock)</p>
              </div>
              <Button 
                type="submit" 
                className="w-full h-14 rounded-2xl font-black text-sm shadow-blue"
                disabled={depositMutation.isPending || !amount}
              >
                {depositMutation.isPending ? <Loader2 className="animate-spin mr-2" /> : <ArrowDownLeft size={20} className="mr-2" />}
                Complete Deposit
              </Button>
            </form>
          </Card>
        </div>
      )}

      {/* Withdraw Modal */}
      {isWithdrawOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <Card className="w-full max-w-md bg-white rounded-t-[32px] sm:rounded-[32px] p-6 shadow-2xl animate-in slide-in-from-bottom duration-300">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-black text-gray-900">Withdraw Funds</h2>
              <button onClick={() => setIsWithdrawOpen(false)} className="p-2 bg-gray-100 rounded-full text-gray-400 hover:text-gray-900 transition-colors">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleWithdraw} className="space-y-6">
              <div className="flex justify-between items-center px-1">
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Available Balance</p>
                <p className="text-xs font-black text-primary">₦{Number(currentBalance).toLocaleString()}</p>
              </div>
              <Input 
                label="Amount (₦)" 
                type="number" 
                placeholder="Enter amount to withdraw" 
                autoFocus
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="text-lg font-bold"
              />
              <Button 
                type="submit" 
                className="w-full h-14 rounded-2xl font-black text-sm shadow-blue"
                disabled={withdrawMutation.isPending || !amount || Number(amount) > Number(currentBalance)}
              >
                {withdrawMutation.isPending ? <Loader2 className="animate-spin mr-2" /> : <ArrowUpRight size={20} className="mr-2" />}
                Confirm Withdrawal
              </Button>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
