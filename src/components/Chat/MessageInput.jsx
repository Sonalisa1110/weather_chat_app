import React, { useState, useRef, useEffect } from 'react';
import { Send } from 'lucide-react';
import '../../styles/components/chat.css';

const MessageInput = ({ onSend, isLoading, error }) => {
  const [input, setInput] = useState('');
  const inputRef = useRef(null);

  const handleSubmit = () => {
    if (input.trim() && !isLoading) {
      onSend(input.trim());
      setInput('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
      inputRef.current.style.height = Math.min(inputRef.current.scrollHeight, 120) + 'px';
    }
  }, [input]);

  const suggestedQuestions = [
    "What's the weather like today?",
    "Will it rain tomorrow?",
    "Show me the 5-day forecast",
    "What's the temperature in Mumbai?"
  ];

  return (
    <div className="bg-white border-t border-gray-200 p-6">
      {error && (
        <div className="mb-4 p-4 bg-gradient-to-r from-red-50 to-red-100 border border-red-200 rounded-xl text-sm text-red-700 flex items-center">
          <div className="w-2 h-2 bg-red-500 rounded-full mr-3 flex-shrink-0"></div>
          <span>Connection error: {error}</span>
        </div>
      )}

      {input === '' && !isLoading && (
        <div className="mb-4">
          <p className="text-xs font-medium text-gray-500 mb-3 uppercase tracking-wide">Suggested Questions</p>
          <div className="flex flex-wrap gap-2">
            {suggestedQuestions.map((question, index) => (
              <button
                key={index}
                onClick={() => setInput(question)}
                className="px-3 py-2 text-sm bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-full border border-gray-200 transition-all duration-200 hover:shadow-sm"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-end space-x-4">
        <div className="flex-1 relative">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me about the weather..."
            className="w-full px-4 py-3 pr-16 border border-gray-300 rounded-2xl resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-500 shadow-sm"
            rows="1"
            disabled={isLoading}
            maxLength={500}
            style={{ minHeight: '48px', maxHeight: '120px' }}
          />

          <div className="absolute bottom-2 right-14 text-xs text-gray-400 pointer-events-none">
            {input.length}/500
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={!input.trim() || isLoading}
          className={`
            w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-200 shadow-lg
            ${input.trim() && !isLoading
              ? 'bg-gradient-to-br from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 hover:shadow-xl transform hover:scale-105 active:scale-95'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
            }
          `}
          aria-label="Send message"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <Send className="w-5 h-5" />
          )}
        </button>
      </div>
    </div>
  );
};

export default MessageInput;