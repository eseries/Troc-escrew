import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, MessageCircle, AlertTriangle, CheckCircle2, Truck, Package, Clock, ShieldCheck, Loader2 } from 'lucide-react';
import { Card, Button, Badge, cn } from '../../components/ui';
import { escrowApi } from '../../services/api';
import { useAuthStore } from '../../store';
import { toast } from 'react-hot-toast';

const EscrowDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user } = useAuthStore();
  
  const { data: escrow, isLoading } = useQuery({
    queryKey: ['escrow', id],
    queryFn: () => escrowApi.getById(id!),
    enabled: !!id,
  });

  const fundMutation = useMutation({
    mutationFn: () => escrowApi.fund(id!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['escrow', id] });
      queryClient.invalidateQueries({ queryKey: ['wallet-info'] });
      toast.success('Escrow funded successfully');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to fund escrow');
    }
  });

  const releaseMutation = useMutation({
    mutationFn: () => escrowApi.release(id!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['escrow', id] });
      queryClient.invalidateQueries({ queryKey: ['wallet-info'] });
      toast.success('Funds released successfully');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to release funds');
    }
  });

  const updateStatusMutation = useMutation({
    mutationFn: (status: string) => escrowApi.updateStatus(id!, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['escrow', id] });
      toast.success('Status updated successfully');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to update status');
    }
  });

  if (isLoading) return <div className="p-8 text-center flex flex-col items-center gap-2">
    <Loader2 className="animate-spin text-primary" />
    <p className="text-gray-500 font-medium">Loading details...</p>
  </div>;

  if (!escrow) return <div className="p-8 text-center">Escrow not found</div>;

  const steps = [
    { label: 'Pending', status: 'CREATED', icon: Clock },
    { label: 'Funded', status: 'FUNDED', icon: ShieldCheck },
    { label: 'Shipped', status: 'SHIPPED', icon: Truck },
    { label: 'Delivered', status: 'DELIVERED', icon: Package },
    { label: 'Released', status: 'RELEASED', icon: CheckCircle2 },
  ];

  const currentStepIndex = steps.findIndex(s => s.status === escrow.status);
  const isBuyer = String(user?.id) === String(escrow.buyerId);
  const isSeller = String(user?.id) === String(escrow.sellerId);

  return (
    <div className="p-4 space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft size={24} className="text-gray-900" />
        </button>
        <Badge variant={escrow.status === 'RELEASED' ? 'success' : 'primary'} className="capitalize px-3 py-1 font-bold">
          {escrow.status}
        </Badge>
      </div>

      <div className="space-y-1">
        <h1 className="text-2xl font-black text-gray-900 leading-tight">{escrow.title}</h1>
        <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Escrow ID: {escrow.id}</p>
      </div>

      <Card className="bg-primary text-white border-none p-6 flex justify-between items-center shadow-blue relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
        <div className="relative z-10 space-y-1">
          <p className="text-white/70 text-[10px] font-bold uppercase tracking-widest">Escrow Amount</p>
          <p className="text-3xl font-black">₦{Number(escrow.amount).toLocaleString()}</p>
        </div>
        <div className="relative z-10 text-right">
          <p className="text-white/60 text-[10px] font-bold uppercase tracking-widest">Service Fee (1%)</p>
          <p className="text-sm font-black">₦{(Number(escrow.amount) * 0.01).toLocaleString()}</p>
        </div>
      </Card>

      {/* Timeline */}
      <div className="space-y-4 pt-2">
        <h3 className="font-extrabold text-gray-900 text-sm flex items-center gap-2">
          <Clock size={16} className="text-primary" />
          Transaction Timeline
        </h3>
        <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:h-full before:w-0.5 before:bg-gray-100 pb-2">
          {steps.map((step, index) => {
            const isCompleted = index <= currentStepIndex;
            const isCurrent = index === currentStepIndex;
            const Icon = step.icon;

            return (
              <div key={step.label} className="relative flex items-center gap-4 group">
                <div className={cn(
                  'relative z-10 w-10 h-10 rounded-2xl flex items-center justify-center border-2 transition-all duration-500 shadow-sm',
                  isCompleted ? 'bg-primary border-primary text-white' : 'bg-white border-gray-100 text-gray-300'
                )}>
                  <Icon size={18} />
                </div>
                <div className="flex flex-col">
                  <span className={cn(
                    'font-extrabold text-sm tracking-tight',
                    isCompleted ? 'text-gray-900' : 'text-gray-300'
                  )}>
                    {step.label}
                  </span>
                  {isCurrent && <span className="text-[10px] text-primary font-black uppercase tracking-tighter animate-pulse">In Progress</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-1 gap-3 pt-2">
        {isBuyer && escrow.status === 'CREATED' && (
          <Button 
            onClick={() => fundMutation.mutate()}
            disabled={fundMutation.isPending}
            className="w-full h-14 rounded-2xl font-black text-sm shadow-blue active:scale-95 transition-all"
          >
            {fundMutation.isPending ? <Loader2 className="animate-spin mr-2" /> : <ShieldCheck size={20} className="mr-2" />}
            Fund Escrow Now
          </Button>
        )}

        {isSeller && escrow.status === 'FUNDED' && (
          <Button 
            onClick={() => updateStatusMutation.mutate('SHIPPED')}
            disabled={updateStatusMutation.isPending}
            className="w-full h-14 rounded-2xl font-black text-sm shadow-blue active:scale-95 transition-all"
          >
            {updateStatusMutation.isPending ? <Loader2 className="animate-spin mr-2" /> : <Truck size={20} className="mr-2" />}
            Mark as Shipped
          </Button>
        )}

        {isSeller && escrow.status === 'SHIPPED' && (
          <Button 
            onClick={() => updateStatusMutation.mutate('DELIVERED')}
            disabled={updateStatusMutation.isPending}
            className="w-full h-14 rounded-2xl font-black text-sm shadow-blue active:scale-95 transition-all"
          >
            {updateStatusMutation.isPending ? <Loader2 className="animate-spin mr-2" /> : <Package size={20} className="mr-2" />}
            Mark as Delivered
          </Button>
        )}

        {isBuyer && escrow.status === 'DELIVERED' && (
          <Button 
            onClick={() => releaseMutation.mutate()}
            disabled={releaseMutation.isPending}
            className="w-full h-14 rounded-2xl font-black text-sm shadow-blue active:scale-95 transition-all"
          >
            {releaseMutation.isPending ? <Loader2 className="animate-spin mr-2" /> : <CheckCircle2 size={20} className="mr-2" />}
            Release Funds to Seller
          </Button>
        )}

        <Button 
          onClick={() => navigate(`/chat/${id}`)}
          variant="secondary" 
          className="w-full h-14 rounded-2xl font-black text-sm border-gray-100 bg-white text-gray-900 shadow-soft active:scale-95 transition-all"
        >
          <MessageCircle size={20} className="mr-2 text-primary" />
          Chat with {isBuyer ? 'Seller' : 'Buyer'}
        </Button>
        
        <button 
          onClick={() => navigate(`/dispute/${id}`)}
          className="flex items-center justify-center gap-2 py-4 text-danger font-black text-xs uppercase tracking-widest hover:opacity-80 transition-opacity active:scale-95"
        >
          <AlertTriangle size={16} />
          Raise a Dispute
        </button>
      </div>

      {/* Details Card */}
      <Card className="p-6 space-y-5 rounded-3xl border-gray-100 shadow-soft">
        <h3 className="font-black text-[10px] text-gray-400 uppercase tracking-widest">Transaction Details</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-gray-500">Counterparty</span>
            <span className="text-sm font-black text-gray-900">{isBuyer ? escrow.seller?.fullName || escrow.sellerPhone : escrow.buyer?.fullName || 'Buyer'}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-gray-500">Delivery Method</span>
            <span className="text-sm font-black text-gray-900 capitalize">{escrow.deliveryMethod}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-gray-500">Inspection Period</span>
            <span className="text-sm font-black text-gray-900">{escrow.inspectionPeriod} Days</span>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default EscrowDetailsPage;
