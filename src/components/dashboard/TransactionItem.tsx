import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { Transaction } from '../../types';
import { Card, Badge, cn } from '../ui';
import { ArrowDownLeft, ArrowUpRight, ChevronRight, Wallet } from 'lucide-react';

interface TransactionItemProps {
  transaction: Transaction;
}

export const TransactionItem: React.FC<TransactionItemProps> = ({ transaction }) => {
  const navigate = useNavigate();

  const getStatusVariant = (status: string) => {
    switch (status.toLowerCase()) {
      case 'success':
      case 'released':
      case 'funded': return 'success';
      case 'pending': return 'warning';
      case 'disputed': return 'danger';
      default: return 'primary';
    }
  };

  const handleClick = () => {
    if (transaction.escrowId) {
      navigate(`/escrow/${transaction.escrowId}`);
    }
  };

  return (
    <div onClick={handleClick} className={cn(
      "active:scale-[0.98] transition-transform",
      transaction.escrowId ? "cursor-pointer" : "cursor-default"
    )}>
      <Card className="flex items-center justify-between hover:bg-gray-50/50 transition-colors p-4 border-gray-100 rounded-2xl shadow-soft">
        <div className="flex items-center gap-4">
          <div className={cn(
            'w-12 h-12 rounded-2xl flex items-center justify-center transition-colors shadow-sm',
            transaction.type === 'DEBIT' ? 'bg-danger/10 text-danger' : 'bg-success/10 text-success'
          )}>
            {transaction.type === 'DEBIT' ? <ArrowUpRight size={22} /> : <ArrowDownLeft size={22} />}
          </div>
          <div className="space-y-1">
            <p className="font-extrabold text-sm text-gray-900 leading-tight">
              {transaction.description || (transaction.type === 'DEBIT' ? 'Withdrawal' : 'Deposit')}
            </p>
            <div className="flex items-center gap-2">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                {new Date(transaction.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
              </p>
              {transaction.escrowId && (
                <span className="w-1 h-1 bg-gray-200 rounded-full" />
              )}
              {transaction.escrowId && (
                <p className="text-[10px] font-extrabold text-primary uppercase tracking-tighter">Escrow #{transaction.escrowId}</p>
              )}
            </div>
          </div>
        </div>
        
        <div className="flex flex-col items-end gap-1.5">
          <p className={cn(
            'font-black text-sm tracking-tight',
            transaction.type === 'DEBIT' ? 'text-gray-900' : 'text-success'
          )}>
            {transaction.type === 'DEBIT' ? '-' : '+'}₦{Number(transaction.amount).toLocaleString()}
          </p>
          <div className="flex items-center gap-1">
            <Badge variant={getStatusVariant(transaction.status)} className="text-[9px] px-2 py-0.5 font-black uppercase tracking-widest">
              {transaction.status}
            </Badge>
            {transaction.escrowId && <ChevronRight size={14} className="text-gray-300" />}
          </div>
        </div>
      </Card>
    </div>
  );
};
