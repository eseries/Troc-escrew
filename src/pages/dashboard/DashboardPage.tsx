import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Plus, Wallet, Bell, Search } from 'lucide-react';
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
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center py-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg">
            T
          </div>
          <div>
            <h2 className="text-sm font-medium text-gray-500">Welcome back</h2>
            <p className="font-bold text-gray-900">John Doe</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="p-2 bg-white rounded-xl shadow-soft border border-gray-100">
            <Search size={20} className="text-gray-400" />
          </button>
          <button className="p-2 bg-white rounded-xl shadow-soft border border-gray-100 relative">
            <Bell size={20} className="text-gray-400" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-danger rounded-full border-2 border-white"></span>
          </button>
        </div>
      </div>

      {/* Wallet Card */}
      <Card className="bg-primary text-white border-none p-6 relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="space-y-4 relative z-10">
          <div className="flex justify-between items-center">
            <p className="text-primary-light text-sm font-medium">Wallet Balance</p>
            <Wallet size={20} className="text-primary-light" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">₦1,250,000.00</h1>
          <div className="flex gap-3 pt-2">
            <Button variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-none flex-1 py-2 text-sm">
              Deposit
            </Button>
            <Button variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-none flex-1 py-2 text-sm">
              Withdraw
            </Button>
          </div>
        </div>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 gap-4">
        <Button 
          onClick={() => navigate('/escrow/new')}
          className="h-16 rounded-2xl flex items-center justify-center gap-3 text-lg"
        >
          <Plus size={24} />
          Create New Escrow
        </Button>
      </div>

      {/* Recent Transactions */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-gray-900">Recent Transactions</h3>
          <button className="text-primary text-sm font-semibold">See all</button>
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
            <Card className="text-center py-10 space-y-2">
              <p className="text-gray-400 text-sm">No transactions yet</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
