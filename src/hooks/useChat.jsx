import { useState } from 'react';
import { streamWeatherResponse } from '../services/weatherAPI';

const useChat = () => {
  const [messages, setMessages] = useState([
    {
      id: '1',
      role: 'agent',
      content: "Hello! I'm your weather assistant. Ask me about weather conditions, forecasts, or any weather-related questions!",
      timestamp: new Date()
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = async (userMessage) => {
    const userMsg = {
      id: Date.now().toString(),
      role: 'user',
      content: userMessage,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMsg]);

    setIsLoading(true);
    setError(null);

    try {
      await streamWeatherResponse(userMessage, setMessages);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([{
      id: '1',
      role: 'agent',
      content: "Hello! I'm your weather assistant. Ask me about weather conditions, forecasts, or any weather-related questions!",
      timestamp: new Date()
    }]);
    setError(null);
  };

  return { messages, isLoading, error, sendMessage, clearChat };
};

export default useChat;
