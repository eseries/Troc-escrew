import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { Transaction } from '../../types';
import { Card, Badge, cn } from '../ui';
import { ArrowDownLeft, ArrowUpRight, ChevronRight } from 'lucide-react';

interface TransactionItemProps {
  transaction: Transaction;
}

export const TransactionItem: React.FC<TransactionItemProps> = ({ transaction }) => {
  const navigate = useNavigate();

  const getStatusVariant = (status: Transaction['status']) => {
    switch (status) {
      case 'RELEASED': return 'success';
      case 'FUNDED': return 'primary';
      case 'DISPUTED': return 'danger';
      default: return 'warning';
    }
  };

  return (
    <div onClick={() => navigate(`/escrow/${transaction.escrowId}`)} className="active:scale-[0.98] transition-transform">
      <Card className="flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer p-4">
        <div className="flex items-center gap-4">
          <div className={cn(
            'w-10 h-10 rounded-full flex items-center justify-center',
            transaction.type === 'DEBIT' ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-500'
          )}>
            {transaction.type === 'DEBIT' ? <ArrowUpRight size={20} /> : <ArrowDownLeft size={20} />}
          </div>
          <div className="space-y-1">
            <p className="font-semibold text-sm text-gray-900">{transaction.counterparty}</p>
            <p className="text-xs text-gray-400">{new Date(transaction.date).toLocaleDateString()}</p>
          </div>
        </div>
        
        <div className="flex flex-col items-end gap-2">
          <p className={cn(
            'font-bold text-sm',
            transaction.type === 'DEBIT' ? 'text-gray-900' : 'text-success'
          )}>
            {transaction.type === 'DEBIT' ? '-' : '+'}₦{transaction.amount.toLocaleString()}
          </p>
          <div className="flex items-center gap-1">
            <Badge variant={getStatusVariant(transaction.status)}>{transaction.status}</Badge>
            <ChevronRight size={16} className="text-gray-300" />
          </div>
        </div>
      </Card>
    </div>
  );
};
