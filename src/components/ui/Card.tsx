import React from 'react';
import { cn } from './utils/cn';

export const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <div className={cn('card', className)}>{children}</div>
);
