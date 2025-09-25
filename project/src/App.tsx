import React, { useState } from 'react';
import { LoginForm } from './components/auth/LoginForm';
import { RegisterForm } from './components/auth/RegisterForm';
import { MainLayout } from './components/layout/MainLayout';
import { useAuth } from './hooks/useAuth';

function App() {
  const { user, isAuthenticated, loading, login, register, logout } = useAuth();
  const [isLoginMode, setIsLoginMode] = useState(true);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-800 mx-auto"></div>
          <p className="mt-4 text-slate-600">Loading Virtual Legal Assistant...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
        {isLoginMode ? (
          <LoginForm
            onLogin={login}
            onSwitchToRegister={() => setIsLoginMode(false)}
            loading={loading}
          />
        ) : (
          <RegisterForm
            onRegister={register}
            onSwitchToLogin={() => setIsLoginMode(true)}
            loading={loading}
          />
        )}
      </div>
    );
  }

  return <MainLayout user={user} onLogout={logout} />;
}

export default App;