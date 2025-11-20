import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import apiClient from '../utils/api';

export type User = {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
};

export type AuthContextType = {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string, remember?: boolean) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function getTokenStorage(remember: boolean) {
  return remember ? localStorage : sessionStorage;
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load token/user from storage
  useEffect(() => {
    const localToken = localStorage.getItem('token');
    const sessionToken = sessionStorage.getItem('token');
    const storedToken = localToken || sessionToken;
    if (storedToken) {
      setToken(storedToken);
      setIsAuthenticated(true);
      apiClient.get('/api/auth/me', { token: storedToken })
        .then((data) => {
          setUser(data.user);
        })
        .catch(() => {
          setUser(null);
          setIsAuthenticated(false);
        })
        .finally(() => setIsLoading(false));
    } else {
      setIsLoading(false);
    }
  }, []);

  // Persist token/user
  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
      sessionStorage.removeItem('token');
    }
  }, [token]);

  const login = async (email: string, password: string, remember = false) => {
    setIsLoading(true);
    try {
      const res = await apiClient.post('/api/auth/login', { email, password });
      setToken(res.token);
      setUser(res.user);
      setIsAuthenticated(true);
      getTokenStorage(remember).setItem('token', res.token);
      if (!remember) localStorage.removeItem('token');
    } catch (err) {
      setUser(null);
      setToken(null);
      setIsAuthenticated(false);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setIsAuthenticated(false);
    localStorage.removeItem('token');
    sessionStorage.removeItem('token');
  };

  const refreshUser = async () => {
    if (!token) return;
    setIsLoading(true);
    try {
      const res = await apiClient.post('/api/auth/refresh', {}, { token });
      setToken(res.token);
      setUser(res.user);
      setIsAuthenticated(true);
      localStorage.setItem('token', res.token);
    } catch {
      logout();
    } finally {
      setIsLoading(false);
    }
  };

  // Auto-logout on tab close (optional)
  useEffect(() => {
    const handleUnload = () => logout();
    window.addEventListener('beforeunload', handleUnload);
    return () => window.removeEventListener('beforeunload', handleUnload);
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated, isLoading, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
