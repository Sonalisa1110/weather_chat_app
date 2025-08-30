import React, { useState } from 'react';
import { Cloud, Trash2, Moon, Sun } from 'lucide-react';
import '../../styles/components/chat.css';

const ChatHeader = ({ onClear, messageCount }) => {
  const [isDark, setIsDark] = useState(false);

  const toggleDarkMode = () => {
    setIsDark(!isDark);
    document.body.classList.toggle('dark', !isDark); 
  };

  return (
    <div className={`relative shadow-2xl transition-colors duration-300 ${
      isDark
        ? 'bg-gray-900 text-white'
        : 'bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 text-white'
    }`}>
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      <div className="relative z-10 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">

            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border shadow-lg transition-colors duration-300 ${
              isDark
                ? 'bg-gray-800 border-gray-700'
                : 'bg-white bg-opacity-15 border-white border-opacity-20'
            }`}>
              <Cloud className={`w-8 h-8 ${isDark ? 'text-gray-200' : 'text-white'}`} />
            </div>

            <div>
              <h1 className="text-2xl font-bold drop-shadow-sm">{isDark ? 'Weather Agent 🌙' : 'Weather Agent'}</h1>
              <p className={`text-sm font-medium transition-colors duration-300 ${isDark ? 'text-gray-300' : 'text-blue-100'}`}>
                Get real-time weather information
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={toggleDarkMode}
              className="p-3 rounded-xl transition-all duration-200 border backdrop-blur-sm hover:opacity-80"
              title="Toggle theme"
              aria-label="Toggle dark mode"
            >
              {isDark ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-gray-100" />}
            </button>
            <button
              onClick={onClear}
              className="p-3 rounded-xl transition-all duration-200 border backdrop-blur-sm hover:opacity-80"
              title="Clear chat"
              aria-label="Clear chat history"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-sm">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className={isDark ? 'text-gray-300' : 'text-blue-100'}>Online</span>
          </div>
          <div className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-blue-100'}`}>
            {messageCount > 1 ? `${messageCount - 1} messages` : 'Start a conversation'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatHeader;
