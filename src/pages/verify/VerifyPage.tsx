import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { Button, Input, Card } from '../../components/ui';
import { verifyApi } from '../../services/api';

const VerifyPage: React.FC = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    bvn: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await verifyApi.verify(formData);
      navigate('/dashboard');
    } catch (err) {
      console.error('Verification failed:', err);
      alert('Verification failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-4 space-y-8 bg-white min-h-screen">
      <div className="pt-10 space-y-4">
        <div className="w-20 h-20 bg-primary/10 rounded-[32px] flex items-center justify-center text-primary mb-6 mx-auto">
          <ShieldCheck size={48} strokeWidth={2.5} />
        </div>
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">One last step!</h1>
          <p className="text-gray-500 font-medium">Verify your identity to unlock all features</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card className="p-6 space-y-4 border-none shadow-soft">
          <Input 
            label="Full Name" 
            placeholder="As it appears on ID" 
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            required 
          />
          <Input 
            label="Phone Number" 
            placeholder="Verified phone" 
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            required 
          />
          <Input 
            label="BVN (Optional)" 
            placeholder="11-digit number" 
            type="number"
            value={formData.bvn}
            onChange={(e) => setFormData({ ...formData, bvn: e.target.value })}
          />
        </Card>

        <div className="space-y-4 pt-4">
          <Button type="submit" className="w-full h-14 group" isLoading={isLoading}>
            Complete Verification <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
          </Button>
          <button 
            type="button"
            onClick={() => navigate('/dashboard')}
            className="w-full text-center text-sm font-bold text-gray-400 py-2"
          >
            I'll do this later
          </button>
        </div>
      </form>
    </div>
  );
};

export default VerifyPage;
