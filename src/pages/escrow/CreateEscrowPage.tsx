import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { Button, Input, Card } from '../../components/ui';
import { ArrowLeft, Info } from 'lucide-react';
import { mockEscrow } from '../../services/mockApi';

const CreateEscrowPage: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    amount: '',
    sellerPhone: '',
    deliveryMethod: 'GIG Logistics',
    inspectionPeriod: '2',
  });

  const mutation = useMutation({
    mutationFn: async (data: any) => {
      // Create in mock for UI
      const mockResult = await mockEscrow.create(data);
      
      // Also notify backend to trigger real-time event
      try {
        await fetch('http://localhost:5000/api/escrow', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            amount: data.amount,
            status: 'PENDING',
            counterparty: data.sellerPhone,
            description: data.title
          }),
        });
      } catch (err) {
        console.error('Failed to notify backend:', err);
      }
      
      return mockResult;
    },
    onSuccess: (data) => {
      navigate(`/escrow/${data.id}`);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate({
      ...formData,
      amount: parseFloat(formData.amount),
      inspectionPeriod: parseInt(formData.inspectionPeriod),
    });
  };

  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full">
          <ArrowLeft size={24} className="text-gray-900" />
        </button>
        <h1 className="text-xl font-bold text-gray-900">Create New Escrow</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 pb-10">
        <Card className="space-y-4 p-5">
          <Input 
            label="Item Name" 
            placeholder="e.g. iPhone 13 Pro" 
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
          />
          <Input 
            label="Description" 
            placeholder="Condition, specs, etc." 
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
          <Input 
            label="Amount (₦)" 
            type="number"
            placeholder="0.00" 
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            required
          />
        </Card>

        <Card className="space-y-4 p-5">
          <h3 className="font-bold text-sm text-gray-500 uppercase tracking-wider">Counterparty Details</h3>
          <Input 
            label="Seller Phone Number" 
            placeholder="080 000 0000" 
            value={formData.sellerPhone}
            onChange={(e) => setFormData({ ...formData, sellerPhone: e.target.value })}
            required
          />
        </Card>

        <Card className="space-y-4 p-5">
          <h3 className="font-bold text-sm text-gray-500 uppercase tracking-wider">Terms</h3>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700 ml-1">Delivery Method</label>
              <select 
                className="input-field appearance-none bg-white"
                value={formData.deliveryMethod}
                onChange={(e) => setFormData({ ...formData, deliveryMethod: e.target.value })}
              >
                <option>GIG Logistics</option>
                <option>DHL Express</option>
                <option>Pick up</option>
                <option>Other</option>
              </select>
            </div>
            
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700 ml-1">Inspection Period (Days)</label>
              <select 
                className="input-field appearance-none bg-white"
                value={formData.inspectionPeriod}
                onChange={(e) => setFormData({ ...formData, inspectionPeriod: e.target.value })}
              >
                <option value="1">1 Day</option>
                <option value="2">2 Days</option>
                <option value="3">3 Days</option>
                <option value="5">5 Days</option>
                <option value="7">7 Days</option>
              </select>
            </div>
          </div>
        </Card>

        <div className="bg-blue-50 p-4 rounded-2xl flex gap-3">
          <Info size={20} className="text-primary shrink-0" />
          <p className="text-xs text-primary-dark leading-relaxed">
            Funds will be held securely by troc.ng until the inspection period is over or delivery is confirmed.
          </p>
        </div>

        <Button type="submit" className="w-full h-14" isLoading={mutation.isPending}>
          Create Escrow & Continue
        </Button>
      </form>
    </div>
  );
};

export default CreateEscrowPage;
