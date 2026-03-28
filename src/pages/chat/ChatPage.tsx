import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, Send, Image as ImageIcon, MoreVertical } from 'lucide-react';
import { cn } from '../../components/ui';
import { mockChat, mockEscrow } from '../../services/mockApi';

const ChatPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [message, setMessage] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  const { data: escrow } = useQuery({
    queryKey: ['escrow', id],
    queryFn: () => mockEscrow.getById(id!),
  });

  const { data: messages, isLoading } = useQuery({
    queryKey: ['messages', id],
    queryFn: () => mockChat.getMessages(id!),
  });

  const mutation = useMutation({
    mutationFn: (content: string) => mockChat.sendMessage(id!, content),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['messages', id] });
      setMessage('');
    },
  });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      mutation.mutate(message);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white max-w-md mx-auto relative overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white z-10">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="p-1">
            <ArrowLeft size={24} className="text-gray-900" />
          </button>
          <div>
            <h3 className="font-bold text-sm text-gray-900">{escrow?.title || 'Chat'}</h3>
            <p className="text-[10px] text-success font-bold uppercase tracking-widest">Online</p>
          </div>
        </div>
        <button className="p-2">
          <MoreVertical size={20} className="text-gray-400" />
        </button>
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50 pb-24"
      >
        {isLoading ? (
          <div className="text-center text-gray-400 text-sm py-10">Loading messages...</div>
        ) : messages?.map((msg) => {
          const isMe = msg.senderId === 'user-1';
          return (
            <div 
              key={msg.id} 
              className={cn(
                'flex flex-col max-w-[80%]',
                isMe ? 'ml-auto items-end' : 'mr-auto items-start'
              )}
            >
              <div className={cn(
                'px-4 py-3 rounded-2xl text-sm shadow-sm',
                isMe 
                  ? 'bg-primary text-white rounded-br-none' 
                  : 'bg-white text-gray-900 rounded-bl-none border border-gray-100'
              )}>
                {msg.content}
              </div>
              <span className="text-[10px] text-gray-400 mt-1 px-1">
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          );
        })}
      </div>

      {/* Input */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 pb-8">
        <form onSubmit={handleSend} className="flex items-center gap-2">
          <button type="button" className="p-3 text-gray-400 hover:bg-gray-100 rounded-xl transition-colors">
            <ImageIcon size={20} />
          </button>
          <div className="flex-1 relative">
            <input 
              type="text" 
              placeholder="Type a message..."
              className="w-full bg-gray-100 border-none rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
          <button 
            type="submit" 
            disabled={!message.trim() || mutation.isPending}
            className="p-3 bg-primary text-white rounded-xl shadow-lg shadow-primary/20 active:scale-95 disabled:opacity-50 transition-all"
          >
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatPage;
