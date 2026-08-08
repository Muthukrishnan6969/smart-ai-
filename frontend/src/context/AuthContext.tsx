import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { MOCK_USER, MOCK_ADMIN_USER } from '../services/mockData';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, password?: string) => Promise<void>;
  register: (name: string, email: string, password?: string) => Promise<void>;
  logout: () => void;
  switchRole: (role: 'user' | 'admin') => void;
  switchDemoUser: (role: 'user' | 'admin') => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('smartreco_user');
    return saved ? JSON.parse(saved) : MOCK_USER; // Default logged in as user for effortless evaluation
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('smartreco_user', JSON.stringify(user));
      localStorage.setItem('smartreco_token', 'mock_jwt_token_smartreco');
    } else {
      localStorage.removeItem('smartreco_user');
      localStorage.removeItem('smartreco_token');
    }
  }, [user]);

  const login = async (email: string, _password?: string) => {
    const loggedUser = email.includes('admin') ? MOCK_ADMIN_USER : { ...MOCK_USER, email };
    setUser(loggedUser);
  };

  const register = async (name: string, email: string, _password?: string) => {
    const newUser: User = {
      id: `usr_${Date.now()}`,
      name,
      email,
      role: 'user',
      preferences: ['Laptops', 'Audio'],
      createdAt: new Date().toISOString(),
    };
    setUser(newUser);
  };

  const logout = () => {
    setUser(null);
  };

  const switchRole = (role: 'user' | 'admin') => {
    setUser(role === 'admin' ? MOCK_ADMIN_USER : MOCK_USER);
  };

  const switchDemoUser = (role: 'user' | 'admin') => {
    setUser(role === 'admin' ? MOCK_ADMIN_USER : MOCK_USER);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin',
        login,
        register,
        logout,
        switchRole,
        switchDemoUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
