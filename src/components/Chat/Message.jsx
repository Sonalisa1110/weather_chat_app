import React from 'react';
import { getWeatherIcon, formatTime } from '../../utils/helper';
import '../../styles/components/chat.css';
import { Bot, User } from 'lucide-react';

const Message = ({ message }) => {
  const isUser = message.role === 'user';
  const isError = message.isError;

   return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-6 animate-fade-in`}>
      <div className={`flex items-end space-x-3 max-w-[85%] ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>

        <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-md flex-shrink-0 ${
          isUser 
            ? 'bg-gradient-to-br from-gray-600 to-gray-700' 
            : 'bg-gradient-to-br from-blue-500 to-blue-600'
        }`}>
          {isUser ? (
            <User className="w-4 h-4 text-white" />
          ) : (
            <Bot className="w-4 h-4 text-white" />
          )}
        </div>

        <div className="flex flex-col">
          <div
            className={`
              px-4 py-3 shadow-sm transition-all duration-200 hover:shadow-md
              ${isUser 
                ? 'bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-2xl rounded-br-md' 
                : isError
                  ? 'bg-gradient-to-br from-red-50 to-red-100 text-red-800 border border-red-200 rounded-2xl rounded-bl-md'
                  : 'bg-white text-gray-800 border border-gray-100 rounded-2xl rounded-bl-md'
              }
            `}
          >
            {!isUser && !isError && (
              <div className="flex items-center mb-2 opacity-75">
                {getWeatherIcon(message.content)}
                <span className="ml-2 text-xs font-medium text-blue-600">Weather Agent</span>
              </div>
            )}
            <div className="text-sm leading-relaxed whitespace-pre-wrap">
              {message.content}
            </div>
          </div>
          <div className={`text-xs text-gray-500 mt-1 px-1 ${isUser ? 'text-right' : 'text-left'}`}>
            {formatTime(message.timestamp)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Message;