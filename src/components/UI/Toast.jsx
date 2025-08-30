import React, { useEffect } from 'react';

const Toast = ({ message, type = 'info', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000); // auto close after 3s
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColors = {
    info: 'bg-blue-500',
    success: 'bg-green-500',
    warning: 'bg-yellow-500',
    error: 'bg-red-500',
  };

  return (
    <div
      className={`flex items-center text-white px-4 py-2 rounded shadow-md mb-2 ${bgColors[type]}`}
    >
      <span className="flex-1">{message}</span>
      <button onClick={onClose} className="ml-2 font-bold">×</button>
    </div>
  );
};

export default Toast;
