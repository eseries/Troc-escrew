import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Phone, ShieldCheck, ArrowRight } from 'lucide-react';
import { Button, Input, Card } from '../../components/ui';

const VerifyPage: React.FC = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="p-6 flex flex-col justify-center min-h-[90vh] space-y-8 bg-gray-50">
      <div className="space-y-2 text-center">
        <div className="mx-auto w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6">
          <ShieldCheck size={36} />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">KYC Verification</h1>
        <p className="text-gray-500 font-medium max-w-[250px] mx-auto">Complete your profile to build trust and increase limits.</p>
      </div>

      <Card className="p-6 bg-white border-none shadow-soft">
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input 
            label="Full Name" 
            placeholder="Enter your full name" 
            required 
            className="h-12"
          />
          <Input 
            label="Phone Number" 
            placeholder="08123456789" 
            type="tel"
            required 
            className="h-12"
          />
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700 ml-1 flex items-center gap-1.5">
              BVN (Optional) <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded-md text-gray-400">ENCRYPTED</span>
            </label>
            <input 
              className="input-field h-12" 
              placeholder="222XXXXXXXX"
              maxLength={11}
              type="password"
            />
          </div>
          <Button type="submit" className="w-full h-14 text-lg rounded-2xl flex items-center justify-center gap-2" isLoading={isLoading}>
            Verify Account <ArrowRight size={20} />
          </Button>
        </form>
      </Card>

      <p className="text-center text-xs text-gray-400 font-medium">
        We use industry-standard encryption to protect your data. Your information is never shared with 3rd parties.
      </p>
    </div>
  );
};

export default VerifyPage;
