import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, Filter, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Card, Badge } from '../../components/ui';
import { TransactionItem } from '../../components/dashboard/TransactionItem';
import { mockTransactions } from '../../services/mockApi';

const EscrowsPage: React.FC = () => {
  const navigate = useNavigate();
  const { data: transactions, isLoading } = useQuery({
    queryKey: ['transactions-full'],
    queryFn: mockTransactions.getRecent,
  });

  return (
    <div className="p-4 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-4 py-2">
        <button 
          onClick={() => navigate(-1)}
          className="p-3 bg-white rounded-2xl shadow-soft border border-gray-100 text-gray-600 active:scale-90 transition-transform"
        >
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-2xl font-bold text-gray-900">Escrows</h2>
      </div>

      {/* Search & Filter */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search transactions..." 
            className="w-full h-14 bg-white rounded-2xl pl-12 pr-4 shadow-soft border-none text-sm font-medium outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
        <button className="w-14 h-14 bg-white rounded-2xl shadow-soft flex items-center justify-center text-gray-600 active:scale-95 transition-all">
          <Filter size={20} />
        </button>
      </div>

      {/* Stats Summary */}
      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        {['All', 'Pending', 'Released', 'Disputed'].map((filter, i) => (
          <button 
            key={i}
            className={`px-6 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
              i === 0 ? 'bg-primary text-white shadow-blue' : 'bg-white text-gray-500 border border-gray-100'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Transactions List */}
      <div className="space-y-4">
        {isLoading ? (
          Array(5).fill(0).map((_, i) => (
            <div key={i} className="h-20 bg-gray-100 animate-pulse rounded-2xl w-full" />
          ))
        ) : (
          <div className="space-y-3">
            {transactions?.map(transaction => (
              <TransactionItem key={transaction.id} transaction={transaction} />
            ))}
          </div>
        )}
      </div>

      {!isLoading && !transactions?.length && (
        <Card className="text-center py-20 space-y-4 border-dashed border-2 border-gray-200 bg-transparent">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto text-gray-400">
            <Search size={32} />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-gray-900">No escrows found</h4>
            <p className="text-sm text-gray-500 max-w-[200px] mx-auto">Try adjusting your search or filters to find what you're looking for.</p>
          </div>
        </Card>
      )}
    </div>
  );
};

export default EscrowsPage;
