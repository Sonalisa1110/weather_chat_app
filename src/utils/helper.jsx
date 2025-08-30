import { Sun, CloudRain, Snowflake, Wind, Cloud } from 'lucide-react';
import React from 'react';

export const formatTime = (date) => {
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  }).format(date);
};

export const getWeatherIcon = (text) => {
  const lowerText = text.toLowerCase();
  if (lowerText.includes('sunny') || lowerText.includes('sun')) return <Sun className="w-4 h-4 text-amber-500" />;
  if (lowerText.includes('rain') || lowerText.includes('shower')) return <CloudRain className="w-4 h-4 text-blue-600" />;
  if (lowerText.includes('snow') || lowerText.includes('blizzard')) return <Snowflake className="w-4 h-4 text-blue-300" />;
  if (lowerText.includes('wind') || lowerText.includes('breeze')) return <Wind className="w-4 h-4 text-gray-500" />;
  return <Cloud className="w-4 h-4 text-blue-500" />;
};
