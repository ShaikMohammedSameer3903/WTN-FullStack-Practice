import { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { appConfig } from '../config/env';
import { AUTH_STORAGE_KEY, AUTH_UNAUTHORIZED_EVENT } from '../services/studentService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const syncLogout = () => setUser(null);
    const handleStorage = (event) => {
      if (event.key === AUTH_STORAGE_KEY && !event.newValue) {
        setUser(null);
      }
    };
    window.addEventListener(AUTH_UNAUTHORIZED_EVENT, syncLogout);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(AUTH_UNAUTHORIZED_EVENT, syncLogout);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const login = async (username, password) => {
    const response = await axios.post(
      `${appConfig.authApiUrl}/login`,
      { username, password },
      { timeout: 10000 }
    );
    const session = response.data;
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
    setUser(session);
    return session;
  };

  const logout = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: Boolean(user?.token), login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
