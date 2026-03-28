import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Plus, Wallet, Bell, Search, TrendingUp, ShieldCheck, ChevronRight, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Card, Button } from '../../components/ui';
import { TransactionItem } from '../../components/dashboard/TransactionItem';
import { mockTransactions } from '../../services/mockApi';

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { data: transactions, isLoading } = useQuery({
    queryKey: ['transactions'],
    queryFn: mockTransactions.getRecent,
  });

  return (
    <div className="p-4 space-y-6 bg-gray-50/50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center py-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-blue">
            T
          </div>
          <div>
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Welcome back</h2>
            <p className="font-extrabold text-gray-900 text-lg">John Doe</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="p-2.5 bg-white rounded-xl shadow-soft border border-gray-100 active:scale-95 transition-all">
            <Bell size={20} className="text-gray-400" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-danger rounded-full border-2 border-white"></span>
          </button>
        </div>
      </div>

      {/* KYC Prompt */}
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

      {/* Wallet Card */}
      <Card className="bg-primary text-white border-none p-6 relative overflow-hidden shadow-blue-lg min-h-[180px] flex flex-col justify-between">
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-blue-400/20 rounded-full blur-3xl"></div>
        
        <div className="space-y-1 relative z-10">
          <div className="flex justify-between items-center opacity-80">
            <p className="text-[10px] font-bold uppercase tracking-widest">Total Balance</p>
            <Wallet size={16} />
          </div>
          <h1 className="text-3xl font-black tracking-tight">₦1,250,000.00</h1>
        </div>

        <div className="flex gap-3 pt-4 relative z-10">
          <Button className="bg-white text-primary hover:bg-gray-100 border-none flex-1 py-3 text-xs font-bold h-11 rounded-xl">
            Deposit
          </Button>
          <Button className="bg-white/20 hover:bg-white/30 text-white border-none flex-1 py-3 text-xs font-bold h-11 rounded-xl">
            Withdraw
          </Button>
        </div>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <Button 
          onClick={() => navigate('/escrow/new')}
          className="h-20 rounded-2xl flex flex-col items-center justify-center gap-1.5 text-xs font-bold shadow-soft"
        >
          <Plus size={24} />
          Create Escrow
        </Button>
        <Button 
          onClick={() => navigate('/analytics')}
          variant="secondary"
          className="h-20 rounded-2xl flex flex-col items-center justify-center gap-1.5 text-xs font-bold shadow-soft border-gray-100 bg-white text-gray-900"
        >
          <Activity size={24} className="text-primary" />
          Live Analytics
        </Button>
      </div>

      {/* Recent Transactions */}
      <div className="space-y-4 pb-4">
        <div className="flex justify-between items-center">
          <h3 className="font-extrabold text-gray-900">Recent Deals</h3>
          <button onClick={() => navigate('/escrows')} className="text-primary text-xs font-bold flex items-center gap-1">
            See all <ChevronRight size={14} />
          </button>
        </div>

        <div className="space-y-3">
          {isLoading ? (
            Array(3).fill(0).map((_, i) => (
              <div key={i} className="h-20 bg-gray-100 animate-pulse rounded-2xl w-full" />
            ))
          ) : transactions?.length ? (
            transactions.map(transaction => (
              <TransactionItem key={transaction.id} transaction={transaction} />
            ))
          ) : (
            <Card className="text-center py-10 space-y-2 border-dashed border-2 border-gray-100 bg-transparent">
              <p className="text-gray-400 text-sm font-medium">No transactions yet</p>
              <Button variant="ghost" className="text-xs" onClick={() => navigate('/escrow/new')}>Start your first deal</Button>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
