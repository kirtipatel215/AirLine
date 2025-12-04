
'use client';
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '@/lib/types';
import { store } from '@/lib/store';

interface AuthContextType {
  user: User | null;
  login: (u: User) => void;
  logout: () => void;
  isAuthModalOpen: boolean;
  openAuth: () => void;
  closeAuth: () => void;
  notifications: string[];
  addNotification: (msg: string) => void;
  removeNotification: (index: number) => void;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [notifications, setNotifications] = useState<string[]>([]);

  useEffect(() => {
    // Sync with store on mount
    const u = store.getCurrentUser();
    if (u) setUser(u);
  }, []);

  const login = (u: User) => {
    setUser(u);
    window.location.href = u.role === 'admin' ? '/dashboard/admin' : u.role === 'operator' ? '/dashboard/operator' : '/dashboard/customer';
  };

  const logout = () => {
    store.logout();
    setUser(null);
    window.location.href = '/';
  };

  return (
    <AuthContext.Provider value={{
      user, login, logout,
      isAuthModalOpen, openAuth: () => setIsAuthModalOpen(true), closeAuth: () => setIsAuthModalOpen(false),
      notifications, addNotification: (msg) => setNotifications(p => [...p, msg]), removeNotification: (i) => setNotifications(p => p.filter((_, idx) => idx !== i))
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
