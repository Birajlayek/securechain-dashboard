import React, { useEffect, useRef } from 'react';
import { useAuth } from './context/AuthContext';
import { useToasts } from './context/ToastContext';
import MainApplication from './pages/MainApplication';
import LoginScreen from './pages/LoginScreen';
import { Icons } from './components/Icons';

function App() {
  const { user, login, isLoading } = useAuth();
  const addToast = useToasts();
  const prevUser = useRef(user);

  useEffect(() => {
    // Show welcome message on login
    if (prevUser.current === null && user !== null) {
      addToast(`Welcome back, ${user.name}!`, "success");
    }
    prevUser.current = user;
  }, [user, addToast]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Icons.Loader />
      </div>
    );
  }

  return user ? <MainApplication /> : <LoginScreen onLogin={login} />;
}

export default App;