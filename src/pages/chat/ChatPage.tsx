import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, Image as ImageIcon, MoreVertical, Paperclip, Smile } from 'lucide-react';
import { cn, Button, Input, Card } from '../../components/ui';

const ChatPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [message, setMessage] = useState('');

  const mockMessages = [
    { id: 1, text: "Hello, I've seen the item on IG. Is it still available?", sender: 'other', time: '10:00 AM' },
    { id: 2, text: "Yes it is! I can ship it today if you're ready.", sender: 'me', time: '10:05 AM' },
    { id: 3, text: "Great. Can we use troc.ng for escrow?", sender: 'other', time: '10:06 AM' },
    { id: 4, text: "Definitely. I'll create the escrow link now.", sender: 'me', time: '10:10 AM' },
  ];

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b bg-white sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-600 active:scale-90 transition-transform">
            <ArrowLeft size={24} />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center font-bold text-primary">
              JD
            </div>
            <div>
              <h3 className="font-bold text-sm text-gray-900">John Doe</h3>
              <p className="text-[10px] text-success font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-success rounded-full"></span> ONLINE
              </p>
            </div>
          </div>
        </div>
        <button className="p-2 text-gray-400">
          <MoreVertical size={20} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-gray-50/50">
        <div className="text-center">
          <span className="text-[10px] font-bold text-gray-400 bg-white px-3 py-1 rounded-full shadow-sm border border-gray-100 uppercase tracking-widest">
            Today
          </span>
        </div>

        {mockMessages.map((msg) => (
          <div key={msg.id} className={cn(
            "flex flex-col max-w-[80%]",
            msg.sender === 'me' ? "ml-auto items-end" : "items-start"
          )}>
            <div className={cn(
              "px-4 py-3 rounded-2xl text-sm font-medium leading-relaxed shadow-sm",
              msg.sender === 'me' 
                ? "bg-primary text-white rounded-tr-none" 
                : "bg-white text-gray-800 rounded-tl-none border border-gray-100"
            )}>
              {msg.text}
            </div>
            <span className="text-[10px] text-gray-400 mt-1.5 font-bold px-1">{msg.time}</span>
          </div>
        ))}

        {/* System Message */}
        <div className="bg-blue-50/50 border border-blue-100 p-4 rounded-3xl space-y-3 mx-4">
          <p className="text-xs text-blue-600 font-medium text-center">
            Buyer is requesting an escrow transaction for <span className="font-bold">₦45,000.00</span>
          </p>
          <div className="flex gap-2">
            <Button className="flex-1 h-10 text-xs rounded-xl shadow-blue">Accept</Button>
            <Button variant="ghost" className="flex-1 h-10 text-xs rounded-xl bg-white border border-blue-100">View Terms</Button>
          </div>
        </div>
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t space-y-4">
        <div className="flex items-center gap-2 bg-gray-50 rounded-2xl px-4 py-2 border border-gray-100">
          <button className="text-gray-400 p-1">
            <Paperclip size={20} />
          </button>
          <input 
            type="text" 
            placeholder="Type a message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none text-sm py-2 font-medium"
          />
          <button className="text-gray-400 p-1">
            <Smile size={20} />
          </button>
        </div>
        <div className="flex justify-between items-center">
          <div className="flex gap-4">
            <button className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 border border-gray-100">
              <ImageIcon size={20} />
            </button>
          </div>
          <button className="h-12 w-12 bg-primary rounded-xl flex items-center justify-center text-white shadow-blue active:scale-90 transition-transform">
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
