import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Input } from '../../components/ui';
import { ShieldCheck } from 'lucide-react';
import { mockAuth } from '../../services/mockApi';

const LoginPage: React.FC = () => {
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 10) return;
    
    setIsLoading(true);
    try {
      // In a real app, this would send an OTP
      await mockAuth.login(phone);
      navigate('/otp', { state: { phone } });
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-8 flex flex-col justify-center min-h-[90vh] bg-white">
      <div className="space-y-4 mb-10 text-center">
        <div className="mx-auto w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6">
          <ShieldCheck size={40} strokeWidth={2.5} />
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">troc.ng</h1>
        <p className="text-gray-500 font-medium">Safe & secure escrow for your transactions</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-6">
        <Input 
          label="Phone Number" 
          placeholder="e.g. 0812 345 6789" 
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />
        <Button type="submit" className="w-full" isLoading={isLoading}>
          Continue
        </Button>
      </form>

      <p className="mt-8 text-center text-xs text-gray-400">
        By continuing, you agree to our Terms of Service and Privacy Policy.
      </p>
    </div>
  );
};

export default LoginPage;
