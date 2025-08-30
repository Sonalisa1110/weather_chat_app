import { useState, useEffect } from 'react';

const useConnectionStatus = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [connectionQuality, setConnectionQuality] = useState('good');

  useEffect(() => {
    const updateOnlineStatus = () => setIsOnline(navigator.onLine);

    const updateConnectionQuality = () => {
      const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      if (connection && connection.downlink) {
        if (connection.downlink > 2) setConnectionQuality('good');
        else if (connection.downlink > 0.5) setConnectionQuality('moderate');
        else setConnectionQuality('poor');
      }
    };

    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);

    updateConnectionQuality();

    if (navigator.connection) {
      navigator.connection.addEventListener('change', updateConnectionQuality);
    }

    return () => {
      window.removeEventListener('online', updateOnlineStatus);
      window.removeEventListener('offline', updateOnlineStatus);
      if (navigator.connection) {
        navigator.connection.removeEventListener('change', updateConnectionQuality);
      }
    };
  }, []);

  return { isOnline, connectionQuality };
};

export default useConnectionStatus;
