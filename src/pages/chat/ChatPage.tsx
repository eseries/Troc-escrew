import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Send, MoreVertical, Paperclip, Smile } from 'lucide-react';
import { cn, Button } from '../../components/ui';
import { chatApi, socket } from '../../services/api';
import { useAuthStore } from '../../store';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

const ChatPage: React.FC = () => {
  const { id: escrowId } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [messageText, setMessageText] = useState('');
  const user = useAuthStore(state => state.user);
  const queryClient = useQueryClient();
  const scrollRef = useRef<HTMLDivElement>(null);

  const { data: messages, isLoading } = useQuery({
    queryKey: ['chat', escrowId],
    queryFn: () => chatApi.getMessages(escrowId!),
    enabled: !!escrowId,
  });

  const sendMessageMutation = useMutation({
    mutationFn: (content: string) => chatApi.sendMessage({ escrowId: escrowId!, content }),
    onSuccess: () => {
      setMessageText('');
      queryClient.invalidateQueries({ queryKey: ['chat', escrowId] });
    },
  });

  useEffect(() => {
    if (escrowId) {
      socket.emit('join-escrow', escrowId);
      
      const handleNewMessage = (newMessage: any) => {
        queryClient.setQueryData(['chat', escrowId], (oldData: any) => {
          if (!oldData) return [newMessage];
          // Avoid duplicate messages if mutation already added it
          if (oldData.find((m: any) => m.id === newMessage.id)) return oldData;
          return [...oldData, newMessage];
        });
      };

      socket.on('new-message', handleNewMessage);

      return () => {
        socket.off('new-message', handleNewMessage);
      };
    }
  }, [escrowId, queryClient]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim() || sendMessageMutation.isPending) return;
    sendMessageMutation.mutate(messageText);
  };

  return (
    <div className="flex flex-col h-[100vh] bg-gray-50 max-w-md mx-auto relative overflow-hidden">
      {/* Header */}
      <div className="bg-white px-4 py-3 flex items-center gap-3 shadow-sm z-10">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-50 rounded-full">
          <ArrowLeft size={20} className="text-gray-900" />
        </button>
        <div className="flex-1 flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">
            ES
          </div>
          <div>
            <h2 className="text-sm font-bold text-gray-900">Escrow Chat</h2>
            <p className="text-[10px] text-success font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-success rounded-full"></span> Online
            </p>
          </div>
        </div>
        <button className="p-2 text-gray-400">
          <MoreVertical size={20} />
        </button>
      </div>

      {/* Messages area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 pb-24"
      >
        {isLoading ? (
          <div className="text-center text-gray-400 text-sm py-10">Loading messages...</div>
        ) : (
          messages?.map((msg: any) => (
            <div 
              key={msg.id}
              className={cn(
                "max-w-[80%] p-3 rounded-2xl text-sm font-medium",
                msg.senderId === user?.id 
                  ? "bg-primary text-white ml-auto rounded-tr-none" 
                  : "bg-white text-gray-800 rounded-tl-none shadow-sm"
              )}
            >
              {msg.content}
              <div className={cn(
                "text-[10px] mt-1 opacity-70",
                msg.senderId === user?.id ? "text-right" : "text-left"
              )}>
                {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Input area */}
      <div className="absolute bottom-0 left-0 right-0 bg-white p-4 pb-8 border-t border-gray-100 flex items-center gap-3">
        <button className="text-gray-400 p-2">
          <Paperclip size={20} />
        </button>
        <form onSubmit={handleSend} className="flex-1 relative">
          <input 
            type="text"
            placeholder="Type a message..."
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            className="w-full bg-gray-50 border-none rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 outline-none"
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
            <Smile size={18} />
          </button>
        </form>
        <Button 
          onClick={handleSend}
          className="w-11 h-11 rounded-full p-0 flex items-center justify-center shrink-0 shadow-lg shadow-primary/20"
          disabled={!messageText.trim()}
          isLoading={sendMessageMutation.isPending}
        >
          <Send size={18} className="ml-0.5" />
        </Button>
      </div>
    </div>
  );
};

export default ChatPage;
