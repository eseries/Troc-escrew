import React from 'react';
import { cn } from './utils/cn';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  isLoading, 
  className, 
  ...props 
}) => {
  const variants = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    danger: 'bg-danger hover:bg-danger-dark text-white font-semibold py-3 px-6 rounded-2xl transition-all duration-200 active:scale-95 disabled:opacity-50',
    ghost: 'bg-transparent hover:bg-gray-100 text-gray-600 font-medium py-2 px-4 rounded-xl transition-all duration-200',
  };

  return (
    <button 
      className={cn(variants[variant], className)} 
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? (
        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      ) : children}
    </button>
  );
};
