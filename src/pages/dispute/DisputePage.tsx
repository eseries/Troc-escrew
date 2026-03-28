import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, AlertTriangle, Upload, Info } from 'lucide-react';
import { Card, Button } from '../../components/ui';

const DisputePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [reason, setReason] = useState('Not delivered');
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      alert('Dispute raised successfully. Our team will review it within 24 hours.');
      navigate(`/escrow/${id}`);
    }, 1500);
  };

  return (
    <div className="p-4 space-y-6 pb-10">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full">
          <ArrowLeft size={24} className="text-gray-900" />
        </button>
        <h1 className="text-xl font-bold text-gray-900">Raise a Dispute</h1>
      </div>

      <div className="bg-red-50 p-4 rounded-2xl flex gap-3 border border-red-100">
        <AlertTriangle size={24} className="text-danger shrink-0" />
        <div>
          <p className="text-sm font-bold text-danger">Wait! Have you tried chatting with the seller?</p>
          <p className="text-xs text-danger/80 mt-1 leading-relaxed">
            Most issues can be resolved by talking. A dispute will freeze funds for up to 14 days.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card className="p-5 space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700 ml-1">Reason for Dispute</label>
            <select 
              className="input-field appearance-none bg-white"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            >
              <option>Not delivered</option>
              <option>Damaged item</option>
              <option>Wrong item</option>
              <option>Items missing</option>
              <option>Counterfeit item</option>
              <option>Other</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700 ml-1">Describe the Issue</label>
            <textarea 
              className="input-field min-h-[120px] py-3"
              placeholder="Provide as much detail as possible..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            ></textarea>
          </div>
        </Card>

        <Card className="p-5 space-y-4">
          <h3 className="font-bold text-sm text-gray-500 uppercase tracking-wider">Evidence</h3>
          <p className="text-xs text-gray-400">Upload photos of the item, shipping labels, or chat logs.</p>
          
          <div className="grid grid-cols-3 gap-3">
            <button type="button" className="aspect-square bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center text-gray-400 hover:bg-gray-100 transition-colors">
              <Upload size={20} />
              <span className="text-[10px] mt-1 font-medium">Upload</span>
            </button>
          </div>
        </Card>

        <div className="bg-blue-50 p-4 rounded-2xl flex gap-3">
          <Info size={20} className="text-primary shrink-0" />
          <p className="text-[10px] text-primary-dark leading-relaxed">
            Our dispute resolution team will contact both parties. You may be asked to provide additional information via email.
          </p>
        </div>

        <Button variant="danger" type="submit" className="w-full h-14" isLoading={isLoading}>
          Submit Dispute
        </Button>
      </form>
    </div>
  );
};

export default DisputePage;
