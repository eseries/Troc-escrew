import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Lock, CreditCard, ChevronRight, CheckCircle, Smartphone } from 'lucide-react';
import { Button } from '../../components/ui';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white text-gray-900 min-h-screen">
      {/* Hero Section */}
      <section className="px-6 py-20 flex flex-col items-center text-center space-y-8 bg-gradient-to-b from-blue-50/50 to-white">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-bold text-xs uppercase tracking-wider">
          <Shield size={16} /> Secure Nigerian Escrow
        </div>
        <h1 className="text-5xl font-extrabold tracking-tight leading-tight">
          Trust for every <span className="text-primary">transaction.</span>
        </h1>
        <p className="text-lg text-gray-500 max-w-sm mx-auto font-medium">
          Buy and sell anywhere in Nigeria with zero fear of scams. ₦1M+ protected daily.
        </p>
        <Button 
          onClick={() => navigate('/login')}
          className="h-16 w-full max-w-xs text-lg rounded-2xl flex items-center justify-center gap-2"
        >
          Get Started <ChevronRight size={20} />
        </Button>
      </section>

      {/* How it works */}
      <section className="px-6 py-20 space-y-12">
        <div className="space-y-4 text-center">
          <h2 className="text-3xl font-bold">How it works</h2>
          <p className="text-gray-500 font-medium">3 simple steps to secure your deal</p>
        </div>

        <div className="space-y-8">
          {[
            { 
              icon: <Lock className="text-primary" />, 
              title: "Create Escrow", 
              desc: "Buyer and seller agree on terms and create a secure transaction." 
            },
            { 
              icon: <CreditCard className="text-primary" />, 
              title: "Fund Transaction", 
              desc: "Buyer pays into the secure troc.ng escrow account." 
            },
            { 
              icon: <CheckCircle className="text-primary" />, 
              title: "Confirm & Release", 
              desc: "Once item is delivered, buyer confirms and seller gets paid instantly." 
            }
          ].map((item, i) => (
            <div key={i} className="bg-gray-50 p-6 rounded-3xl flex items-start gap-5 border border-gray-100">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-soft shrink-0">
                {item.icon}
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-lg">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed font-medium">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Security Section */}
      <section className="px-6 py-20 bg-primary text-white space-y-8 rounded-t-[40px]">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold">Safe & Transparent</h2>
          <p className="text-primary-light font-medium leading-relaxed">
            Our dispute resolution system ensures no one gets cheated. Every transaction is legally protected.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6">
          <div className="bg-white/10 p-6 rounded-3xl backdrop-blur-sm border border-white/10">
            <Smartphone className="mb-4 text-primary-light" size={32} />
            <h4 className="font-bold text-xl mb-2 text-white">Mobile First</h4>
            <p className="text-sm text-primary-light leading-relaxed">Built specifically for the way Nigerians trade on WhatsApp and IG.</p>
          </div>
        </div>
        <Button 
          onClick={() => navigate('/login')}
          className="bg-white text-primary hover:bg-gray-100 w-full h-16 rounded-2xl text-lg border-none"
        >
          Secure Your Deal Now
        </Button>
      </section>
    </div>
  );
};

export default LandingPage;
