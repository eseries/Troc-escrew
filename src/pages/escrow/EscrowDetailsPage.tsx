import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, MessageCircle, AlertTriangle, CheckCircle2, Truck, Package, Clock, ShieldCheck } from 'lucide-react';
import { Card, Button, Badge, cn } from '../../components/ui';
import { mockEscrow } from '../../services/mockApi';

const EscrowDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const { data: escrow, isLoading } = useQuery({
    queryKey: ['escrow', id],
    queryFn: () => mockEscrow.getById(id!),
    enabled: !!id,
  });

  if (isLoading) return <div className="p-8 text-center">Loading details...</div>;
  if (!escrow) return <div className="p-8 text-center">Escrow not found</div>;

  const steps = [
    { label: 'Created', status: 'CREATED', icon: Clock },
    { label: 'Funded', status: 'FUNDED', icon: ShieldCheck },
    { label: 'Shipped', status: 'SHIPPED', icon: Truck },
    { label: 'Delivered', status: 'DELIVERED', icon: Package },
    { label: 'Released', status: 'RELEASED', icon: CheckCircle2 },
  ];

  const currentStepIndex = steps.findIndex(s => s.status === escrow.status);

  return (
    <div className="p-4 space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full">
          <ArrowLeft size={24} className="text-gray-900" />
        </button>
        <Badge variant={escrow.status === 'RELEASED' ? 'success' : 'primary'}>{escrow.status}</Badge>
      </div>

      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-gray-900">{escrow.title}</h1>
        <p className="text-gray-500 text-sm">Escrow ID: {escrow.id}</p>
      </div>

      <Card className="bg-primary/5 border-primary/10 p-6 flex justify-between items-center">
        <div className="space-y-1">
          <p className="text-primary text-xs font-bold uppercase tracking-wider">Total Amount</p>
          <p className="text-3xl font-extrabold text-primary">₦{escrow.amount.toLocaleString()}</p>
        </div>
        <div className="text-right">
          <p className="text-gray-500 text-xs font-medium">Fee (1%)</p>
          <p className="text-sm font-semibold text-gray-700">₦{(escrow.amount * 0.01).toLocaleString()}</p>
        </div>
      </Card>

      {/* Timeline */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">Transaction Progress</h3>
        <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:h-full before:w-0.5 before:bg-gray-200">
          {steps.map((step, index) => {
            const isCompleted = index <= currentStepIndex;
            const isCurrent = index === currentStepIndex;
            const Icon = step.icon;

            return (
              <div key={step.label} className="relative flex items-center gap-4">
                <div className={cn(
                  'relative z-10 w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors duration-500',
                  isCompleted ? 'bg-primary border-primary text-white' : 'bg-white border-gray-200 text-gray-300'
                )}>
                  <Icon size={20} />
                </div>
                <div className="flex flex-col">
                  <span className={cn(
                    'font-bold text-sm',
                    isCompleted ? 'text-gray-900' : 'text-gray-300'
                  )}>
                    {step.label}
                  </span>
                  {isCurrent && <span className="text-[10px] text-primary font-bold uppercase tracking-tighter">Current Status</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-1 gap-3">
        <Button 
          onClick={() => navigate(`/chat/${id}`)}
          variant="secondary" 
          className="w-full h-14"
        >
          <MessageCircle size={20} />
          Chat with Seller
        </Button>
        
        {escrow.status === 'SHIPPED' && (
          <Button className="w-full h-14">
            Confirm Delivery
          </Button>
        )}

        <button 
          onClick={() => navigate(`/dispute/${id}`)}
          className="flex items-center justify-center gap-2 py-4 text-danger font-bold text-sm hover:underline"
        >
          <AlertTriangle size={18} />
          Raise a Dispute
        </button>
      </div>

      {/* Details Card */}
      <Card className="p-5 space-y-4">
        <h3 className="font-bold text-sm text-gray-400 uppercase">Transaction Details</h3>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-sm text-gray-500">Seller</span>
            <span className="text-sm font-semibold">{escrow.sellerPhone}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-500">Delivery Method</span>
            <span className="text-sm font-semibold">{escrow.deliveryMethod}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-500">Inspection Period</span>
            <span className="text-sm font-semibold">{escrow.inspectionPeriod} Days</span>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default EscrowDetailsPage;
