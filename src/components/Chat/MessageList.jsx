import React, { useRef, useEffect } from 'react';
import Message from './Message';
import TypingIndicator from '../UI/TypingIndicator';
import '../../styles/components/chat.css';
import { Cloud } from 'lucide-react';

const MessageList = ({ messages, isLoading }) => {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

   return (
    <div className="flex-1 overflow-y-auto p-6 bg-gradient-to-b from-gray-50 via-white to-gray-50 relative">
      <div className="absolute inset-0 opacity-5">
        <div className="h-full w-full" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%234F46E5' fill-opacity='0.03'%3E%3Cpath d='M50 20c16.569 0 30 13.431 30 30s-13.431 30-30 30-30-13.431-30-30 13.431-30 30-30zm0 5c-13.807 0-25 11.193-25 25s11.193 25 25 25 25-11.193 25-25-11.193-25-25-25z'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px'
        }}></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {messages.map((message) => (
          <Message key={message.id} message={message} />
        ))}
        {isLoading && <TypingIndicator />}

        {messages.length === 1 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Cloud className="w-12 h-12 text-blue-500" />
            </div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Welcome to Weather Agent</h2>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              I can help you with current weather conditions, forecasts, and weather-related questions. Try asking me something!
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-lg mx-auto">
              {[
                "What's today's weather?",
                "Will it rain this week?",
                "Temperature in Mumbai",
                "7-day forecast"
              ].map((suggestion, index) => (
                <div key={index} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-sm text-gray-700">
                  💬 "{suggestion}"
                </div>
              ))}
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};

export default MessageList;