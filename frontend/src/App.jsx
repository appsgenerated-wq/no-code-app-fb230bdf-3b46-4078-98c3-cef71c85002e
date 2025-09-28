import React, { useState, useEffect, useCallback } from 'react';
import Manifest from '@mnfst/sdk';
import LandingPage from './screens/LandingPage';
import DashboardPage from './screens/DashboardPage';
import config from './constants';
import './index.css';

const manifest = new Manifest({
  baseURL: config.BACKEND_URL,
  appId: config.APP_ID
});

function App() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [backendConnected, setBackendConnected] = useState(false);
  const [activeScreen, setActiveScreen] = useState('landing');

  const checkBackendStatus = useCallback(async () => {
    try {
      const response = await fetch('/api/health');
      if (response.ok) {
        setBackendConnected(true);
        return true;
      } else {
        setBackendConnected(false);
        return false;
      }
    } catch (error) {
      console.error('Backend health check failed:', error);
      setBackendConnected(false);
      return false;
    }
  }, []);

  const checkUserSession = useCallback(async () => {
    setIsLoading(true);
    try {
      const currentUser = await manifest.from('User').me();
      setUser(currentUser);
      setActiveScreen('dashboard');
    } catch (error) {
      setUser(null);
      setActiveScreen('landing');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const initializeApp = async () => {
      const isConnected = await checkBackendStatus();
      if (isConnected) {
        await checkUserSession();
      }
      else {
        setIsLoading(false);
      }
    };
    initializeApp();
  }, [checkBackendStatus, checkUserSession]);

  const handleLogin = async (email, password) => {
    try {
      await manifest.login(email, password);
      await checkUserSession();
    } catch (error) {
      console.error('Login failed:', error);
      alert('Login failed. Please check your credentials.');
    }
  };

  const handleSignup = async (name, email, password) => {
    try {
      await manifest.from('User').signup({ name, email, password, role: 'customer' });
      await handleLogin(email, password);
    } catch (error) {
      console.error('Signup failed:', error);
      alert('Signup failed. Please try again.');
    }
  };

  const handleLogout = async () => {
    await manifest.logout();
    setUser(null);
    setActiveScreen('landing');
  };

  const renderContent = () => {
    if (isLoading) {
      return <div className="min-h-screen flex items-center justify-center bg-gray-100">Loading...</div>;
    }

    if (activeScreen === 'landing' || !user) {
      return <LandingPage onLogin={handleLogin} onSignup={handleSignup} />;
    }

    return <DashboardPage user={user} onLogout={handleLogout} manifest={manifest} />;
  };

  return (
    <div className="font-sans">
      <div className="fixed top-4 right-4 z-50 flex items-center space-x-2">
        <div className={`w-3 h-3 rounded-full ${backendConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
        <span className={`text-sm font-medium ${backendConnected ? 'text-gray-700' : 'text-red-600'}`}>
          {backendConnected ? 'API Connected' : 'API Disconnected'}
        </span>
      </div>
      {renderContent()}
    </div>
  );
}

export default App;
