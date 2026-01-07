import React, { createContext, useState, useEffect, useContext, ReactNode, useCallback } from 'react';
import { AuthContextType, User, UserRole } from '../types';
import * as authService from '../services/authService';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../lib/constants';

// Mock current user to ensure admin view is accessible during development
const MOCK_ADMIN_USER: User = {
  id: 'admin-123',
  email: 'admin@example.com',
  name: 'Admin User',
  avatarUrl: 'https://picsum.photos/seed/admin/100/100',
  role: UserRole.Admin,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

const MOCK_USER: User = {
  id: 'user-456',
  email: 'user@example.com',
  name: 'Regular User',
  avatarUrl: 'https://picsum.photos/seed/user/100/100',
  role: UserRole.User,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};


const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Simulate initial auth check
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const storedUserJson = localStorage.getItem('currentUser');
        if (storedUserJson) {
          const storedUser: User = JSON.parse(storedUserJson);
          setUser(storedUser);
        }
      } catch (error) {
        console.error('Failed to load user from local storage:', error);
        localStorage.removeItem('currentUser');
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    setLoading(true);
    try {
      // Simulate API call
      const loggedInUser = await authService.login(email, password);
      setUser(loggedInUser);
      localStorage.setItem('currentUser', JSON.stringify(loggedInUser));
      return true;
    } catch (error) {
      console.error('Login failed:', error);
      setUser(null);
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const signup = useCallback(async (email: string, password: string, name: string): Promise<boolean> => {
    setLoading(true);
    try {
      // Simulate API call
      const newUser = await authService.signup(email, password, name);
      setUser(newUser);
      localStorage.setItem('currentUser', JSON.stringify(newUser));
      return true;
    } catch (error) {
      console.error('Signup failed:', error);
      setUser(null);
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    authService.logout(); // Simulate API call
    setUser(null);
    localStorage.removeItem('currentUser');
    navigate(ROUTES.HOME);
  }, [navigate]);

  const isAuthenticated = !!user;

  const value = {
    user,
    isAuthenticated,
    login,
    signup,
    logout,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
