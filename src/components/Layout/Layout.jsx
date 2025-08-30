import React, { useState, useEffect } from 'react';
import { Wifi, WifiOff } from 'lucide-react';


const Layout = ({ children }) => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'dark' : ''}`}>

      {!isOnline && (
        <div className="bg-red-500 text-white text-center py-2 text-sm flex items-center justify-center">
          <WifiOff className="w-4 h-4 mr-2" />
          You're offline. Some features may not work.
        </div>
      )}

      <main className="relative">
        {children}
      </main>

      <div className="hidden">
        <button onClick={toggleTheme} data-theme={theme}>
          Theme Toggle (Hidden - accessed via header)
        </button>
      </div>
    </div>
  );
};

export default Layout;