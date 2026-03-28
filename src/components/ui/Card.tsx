import React from 'react';
import { cn } from './utils/cn';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ children, className, ...props }) => (
  <div className={cn('card', className)} {...props}>{children}</div>
);
