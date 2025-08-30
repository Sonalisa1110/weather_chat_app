import React from 'react';

const ConnectionIndicator = ({ isOnline, quality }) => {
  const getColor = () => {
    if (!isOnline) return 'bg-red-500';
    if (quality === 'good') return 'bg-green-500';
    if (quality === 'moderate') return 'bg-yellow-500';
    return 'bg-gray-400';
  };

  return (
    <div
      className={`fixed bottom-4 right-4 px-4 py-2 text-white text-sm rounded shadow ${getColor()}`}
    >
      {isOnline ? `Online (${quality})` : 'Offline'}
    </div>
  );
};

export default ConnectionIndicator;
