import React from 'react';
import { cn } from './utils/cn';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, className, ...props }) => {
  return (
    <div className="w-full space-y-1.5">
      {label && <label className="text-sm font-medium text-gray-700 ml-1">{label}</label>}
      <input 
        className={cn('input-field', error && 'border-danger focus:ring-danger/10 focus:border-danger', className)} 
        {...props} 
      />
      {error && <p className="text-xs text-danger ml-1">{error}</p>}
    </div>
  );
};
