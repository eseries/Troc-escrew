import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, PlusCircle, MessageSquare, User, ShieldCheck } from 'lucide-react';
import { cn } from '../ui';

export const Navbar: React.FC = () => {
  const navItems = [
    { icon: Home, label: 'Home', path: '/dashboard' },
    { icon: PlusCircle, label: 'Create', path: '/escrow/new' },
    { icon: ShieldCheck, label: 'Verify', path: '/verify' },
    { icon: MessageSquare, label: 'Analytics', path: '/analytics' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-3 flex justify-between items-center z-50">
      {navItems.map(({ icon: Icon, label, path }) => (
        <NavLink
          key={path}
          to={path}
          className={({ isActive }) => 
            cn('flex flex-col items-center gap-1 transition-colors duration-200', 
            isActive ? 'text-primary' : 'text-gray-400')
          }
        >
          <Icon size={24} />
          <span className="text-[10px] font-medium">{label}</span>
        </NavLink>
      ))}
    </nav>
  );
};
