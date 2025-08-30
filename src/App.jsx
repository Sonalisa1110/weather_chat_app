
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout/Layout';
import ChatContainer from './components/Chat/ChatContainer';
import LoadingSpinner from './components/UI/LoadingSpinner';
import Toast from './components/UI/Toast';
import ConnectionIndicator from './components/UI/ConnectionIndicator';
import ErrorBoundary from './utils/ErrorBoundary';
import useConnectionStatus from './hooks/useConnectionStauts';
import './App.css';

function App() {
  const [isAppReady, setIsAppReady] = useState(false);
  const [toasts, setToasts] = useState([]);
  const { isOnline, connectionQuality } = useConnectionStatus();

  useEffect(() => {
    const timer = setTimeout(() => setIsAppReady(true), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOnline) addToast('You are offline. Some features may not work.', 'warning');
  }, [isOnline]);

  const addToast = (message, type = 'info') => {
    setToasts(prev => [...prev, { id: Date.now(), message, type }]);
  };

  const removeToast = id => setToasts(prev => prev.filter(t => t.id !== id));

  if (!isAppReady) {
    return (
      <div className="loading-overlay">
        <div className="loading-content">
          <LoadingSpinner size="lg" color="blue" />
          <h2 className="mt-4 text-xl font-semibold">Loading Weather Agent...</h2>
          <p className="mt-2 text-gray-600">Preparing your weather assistant</p>
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <div className="App">
        <a href="#main-chat" className="skip-link">Skip to main content</a>
        <Layout>
          <div id="main-chat" className="app-container">
            <ChatContainer />
          </div>
        </Layout>
        <ConnectionIndicator isOnline={isOnline} quality={connectionQuality} />
        <div className="toast-container">
          {toasts.map(t => (
            <Toast key={t.id} {...t} onClose={() => removeToast(t.id)} />
          ))}
        </div>
      </div>
    </ErrorBoundary>
  );
}

export default App;
