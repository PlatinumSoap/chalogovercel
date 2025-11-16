
import React from 'react';
import { useAuth } from './hooks/useAuth';
import { Login } from './components/Login';
import { TravelerDashboard } from './components/TravelerDashboard';
import { ConductorPanel } from './components/ConductorPanel';
import { UserRole } from './types';
import { Header } from './components/Header';

const App: React.FC = () => {
  const { appUser, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl font-semibold text-gray-600">Loading Chalo Go...</div>
      </div>
    );
  }

  if (!appUser) {
    return <Login />;
  }
  
  return (
    <div>
      <Header />
      <main>
        {appUser.role === UserRole.CONDUCTOR ? <ConductorPanel /> : <TravelerDashboard />}
      </main>
    </div>
  );
};

export default App;
