import React from 'react';
import ChatHeader from './ChatHeader';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import useChat from '../../hooks/useChat';
import '../../styles/components/chat.css';


const ChatContainer = () => {
  const { messages, isLoading, error, sendMessage, clearChat } = useChat();

   return (
    <div className="h-screen bg-gray-50 flex flex-col overflow-hidden">
      <ChatHeader onClear={clearChat} messageCount={messages.length} />
      <MessageList messages={messages} isLoading={isLoading} />
      <MessageInput onSend={sendMessage} isLoading={isLoading} error={error} />
      
      {/* Custom styles */}
      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
        
        /* Custom scrollbar */
        .overflow-y-auto::-webkit-scrollbar {
          width: 6px;
        }
        
        .overflow-y-auto::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 3px;
        }
        
        .overflow-y-auto::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 3px;
        }
        
        .overflow-y-auto::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
        
        /* Smooth textarea resize */
        textarea {
          transition: height 0.1s ease-out;
        }
      `}</style>
    </div>
  );
};

export default ChatContainer;