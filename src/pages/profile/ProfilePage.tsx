import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store';
import { Card, Button, Badge } from '../../components/ui';
import { 
  User, 
  Settings, 
  ShieldCheck, 
  HelpCircle, 
  LogOut, 
  ChevronRight, 
  CreditCard,
  FileText
} from 'lucide-react';

const ProfilePage: React.FC = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { icon: ShieldCheck, label: 'Identity Verification', status: 'Verified', variant: 'success' },
    { icon: CreditCard, label: 'Payment Methods', status: '2 cards' },
    { icon: FileText, label: 'Transaction History', path: '/history' },
    { icon: Settings, label: 'Settings', path: '/settings' },
    { icon: HelpCircle, label: 'Support & Help', path: '/support' },
  ];

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 py-2">Profile</h1>

      {/* Profile Header */}
      <Card className="flex items-center gap-4 p-6 bg-white border-none shadow-soft">
        <div className="w-16 h-16 bg-primary/10 rounded-3xl flex items-center justify-center text-primary">
          <User size={32} />
        </div>
        <div>
          <h2 className="text-lg font-bold text-gray-900">{user?.phone || '08123456789'}</h2>
          <div className="flex items-center gap-2 mt-1">
            <Badge variant="success">Level 2 Verified</Badge>
          </div>
        </div>
      </Card>

      {/* Menu List */}
      <div className="space-y-3">
        {menuItems.map((item, index) => (
          <button 
            key={index}
            className="w-full flex items-center justify-between p-4 bg-white rounded-2xl border border-gray-50 hover:bg-gray-50 transition-colors shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400">
                <item.icon size={20} />
              </div>
              <span className="font-semibold text-sm text-gray-700">{item.label}</span>
            </div>
            <div className="flex items-center gap-2">
              {item.status && <span className={item.variant === 'success' ? 'text-[10px] font-bold text-success' : 'text-[10px] font-bold text-gray-400'}>{item.status}</span>}
              <ChevronRight size={18} className="text-gray-300" />
            </div>
          </button>
        ))}
      </div>

      <div className="pt-4">
        <Button 
          variant="danger" 
          className="w-full h-14 bg-red-50 text-danger border-none hover:bg-red-100"
          onClick={handleLogout}
        >
          <LogOut size={20} />
          Logout
        </Button>
      </div>

      <div className="text-center pt-6 space-y-1">
        <p className="text-[10px] text-gray-400 font-medium uppercase tracking-widest">troc.ng v1.0.0</p>
        <p className="text-[10px] text-gray-300">© 2026 Troc Escrow Limited</p>
      </div>
    </div>
  );
};

export default ProfilePage;
