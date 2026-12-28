import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { readStorage, writeStorage } from '../utils/storage.js';

const AuthContext = createContext(null);
const STORAGE_KEY = 'fintrack-demo-session';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    try {
      const saved = readStorage(STORAGE_KEY, null);
      if (saved && typeof saved.name === 'string' && saved.name.trim() && saved.id) setUser(saved);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
    setIsInitializing(false);
  }, []);

  function login(userData) {
    const name = String(userData.name || '').trim();
    if (!name) return false;
    const session = {
      id: String(userData.id || crypto.randomUUID()),
      name,
      role: String(userData.role || 'FinTrack user'),
      email: String(userData.email || '').trim(),
      country: String(userData.country || ''),
      avatarUrl: '/avatar-aidar.svg',
    };
    writeStorage(STORAGE_KEY, session);
    setUser(session);
    return true;
  }

  function logout() {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }

  const value = useMemo(() => ({ user, isAuthenticated: Boolean(user), isInitializing, login, logout }), [user, isInitializing]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
