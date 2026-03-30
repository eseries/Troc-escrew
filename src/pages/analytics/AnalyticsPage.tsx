import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Activity, ArrowUpRight, Zap } from 'lucide-react';
import { Card } from '../../components/ui';
import { socket } from '../../services/api';

const initialData = [
  { time: '10:00', amount: 50000 },
  { time: '10:05', amount: 120000 },
  { time: '10:10', amount: 85000 },
  { time: '10:15', amount: 200000 },
  { time: '10:20', amount: 150000 },
];

const AnalyticsPage: React.FC = () => {
  const [chartData, setChartData] = useState(initialData);
  const [liveCount, setLiveCount] = useState(0);

  useEffect(() => {
    socket.on('new-transaction', (data: { amount: number, timestamp: string }) => {
      setLiveCount(prev => prev + 1);
      setChartData(prevData => {
        const newData = [...prevData, { time: data.timestamp, amount: data.amount }];
        return newData.slice(-7); // Keep last 7 data points
      });
    });

    return () => {
      socket.off('new-transaction');
    };
  }, []);

  const totalVolume = chartData.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="p-4 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center py-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
            <Activity size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Live Analytics</h2>
            <p className="text-xs font-medium text-gray-400">Real-time platform activity</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-success/10 text-success rounded-full text-xs font-bold animate-pulse">
          <span className="w-2 h-2 bg-success rounded-full"></span> LIVE
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="p-5 border-none shadow-soft space-y-1">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">New Deals</p>
          <div className="flex items-end gap-2">
            <h3 className="text-2xl font-bold text-gray-900">{liveCount}</h3>
            <span className="text-[10px] text-success font-bold flex items-center gap-0.5 mb-1">
              <TrendingUp size={10} /> +100%
            </span>
          </div>
        </Card>
        <Card className="p-5 border-none shadow-soft space-y-1">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Total Flow</p>
          <div className="flex items-end gap-2">
            <h3 className="text-2xl font-bold text-gray-900">₦{(totalVolume / 1000).toFixed(0)}k</h3>
            <span className="text-[10px] text-success font-bold flex items-center gap-0.5 mb-1">
              <TrendingUp size={10} /> +5.2%
            </span>
          </div>
        </Card>
      </div>

      {/* Chart */}
      <Card className="p-6 border-none shadow-soft space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-gray-900 flex items-center gap-2">
            Transaction Velocity <Zap size={16} className="text-warning fill-warning" />
          </h3>
          <select className="bg-gray-50 text-xs font-bold text-gray-500 border-none rounded-lg px-2 py-1 outline-none">
            <option>Last 5 mins</option>
          </select>
        </div>
        
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="time" 
                axisLine={false} 
                tickLine={false} 
                tick={{fontSize: 10, fill: '#94a3b8', fontWeight: 600}}
                dy={10}
              />
              <YAxis 
                hide 
                domain={['auto', 'auto']}
              />
              <Tooltip 
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                itemStyle={{ color: '#0066FF', fontWeight: 'bold' }}
                labelStyle={{ color: '#64748b', marginBottom: '4px', fontSize: '10px' }}
                formatter={(value: any) => [`₦${Number(value ?? 0).toLocaleString()}`, 'Amount']}
              />
              <Line 
                type="monotone" 
                dataKey="amount" 
                stroke="#0066FF" 
                strokeWidth={4} 
                dot={{ r: 6, fill: '#0066FF', strokeWidth: 4, stroke: '#fff' }}
                activeDot={{ r: 8, strokeWidth: 0 }}
                animationDuration={1000}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="bg-primary/5 p-6 rounded-[32px] border border-primary/10 flex items-center gap-4">
        <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shrink-0">
          <ArrowUpRight size={24} />
        </div>
        <div className="space-y-0.5">
          <p className="font-bold text-gray-900">Market Insights</p>
          <p className="text-xs text-gray-500 font-medium leading-relaxed">Platform activity is 24% higher than yesterday. Seller trust index is rising.</p>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
