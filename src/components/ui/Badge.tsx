import React from 'react';
import { cn } from './utils/cn';

export const Badge: React.FC<{ 
  children: React.ReactNode; 
  variant?: 'success' | 'warning' | 'danger' | 'primary' | 'gray';
  className?: string;
}> = ({ children, variant = 'gray', className }) => {
  const variants = {
    success: 'bg-success/10 text-success border-success/20',
    warning: 'bg-warning/10 text-warning border-warning/20',
    danger: 'bg-danger/10 text-danger border-danger/20',
    primary: 'bg-primary/10 text-primary border-primary/20',
    gray: 'bg-gray-100 text-gray-600 border-gray-200',
  };

  return (
    <span className={cn('px-2.5 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wider', variants[variant], className)}>
      {children}
    </span>
  );
};
