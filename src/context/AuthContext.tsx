import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '@/types';
import { users } from '@/data/mockData';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, email: string, password: string, role: 'customer' | 'vendor') => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, _password: string): Promise<{ success: boolean; error?: string }> => {
    // Mock API call - in production, this would call the backend
    const foundUser = users.find(u => u.email === email);
    if (foundUser) {
      setUser(foundUser);
      return { success: true };
    }
    return { success: false, error: 'Invalid email or password' };
  };

  const register = async (
    name: string,
    email: string,
    _password: string,
    role: 'customer' | 'vendor'
  ): Promise<{ success: boolean; error?: string }> => {
    // Mock API call - in production, this would call the backend
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return { success: false, error: 'Email already registered' };
    }
    const newUser: User = {
      id: `user_${Date.now()}`,
      name,
      email,
      role,
    };
    setUser(newUser);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
