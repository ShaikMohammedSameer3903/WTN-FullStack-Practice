import { createContext, useContext, useEffect, useState } from 'react';
import httpClient, { setUnauthorizedListener } from '../api/httpClient';
import {
  clearAuthSession,
  getAuthToken,
  getAuthUser,
  saveAuthSession
} from '../utils/tokenStorage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getAuthUser());
  const [token, setToken] = useState(() => getAuthToken());

  useEffect(() => {
    setUnauthorizedListener(() => {
      setUser(null);
      setToken(null);
    });
    return () => setUnauthorizedListener(null);
  }, []);

  const persistLogin = (data) => {
    const userPayload = {
      username: data.username,
      fullName: data.fullName,
      role: data.role,
      linkedStudentId: data.linkedStudentId ?? null
    };
    saveAuthSession(data.token, userPayload);
    setToken(data.token);
    setUser(userPayload);
    return userPayload;
  };

  const login = async (credentials) => {
    const { data } = await httpClient.post('/api/auth/login', credentials);
    return persistLogin(data);
  };

  const registerAccount = async (payload) => {
    const { data } = await httpClient.post('/api/auth/register', payload);
    return persistLogin(data);
  };

  const logout = () => {
    clearAuthSession();
    setToken(null);
    setUser(null);
  };

  const value = {
    user,
    token,
    isAuthenticated: Boolean(token && user),
    login,
    registerAccount,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
