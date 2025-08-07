'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { useAppStore } from '@/lib/store';

interface AuthContextType {
  isLoading: boolean;
  login: (phone: string) => Promise<void>;
  verifyOTP: (phone: string, otp: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const { user, setUser } = useAppStore();

  useEffect(() => {
    // Check for existing session
    const checkAuth = async () => {
      try {
        // Simulate auth check
        const savedUser = localStorage.getItem('foodie-user');
        if (savedUser) {
          setUser(JSON.parse(savedUser));
        }
      } catch (error) {
        console.error('Auth check failed:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, [setUser]);

  const login = async (phone: string) => {
    setIsLoading(true);
    try {
      // Simulate OTP sending
      console.log('Sending OTP to:', phone);
      // In real app, this would call your backend API
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const verifyOTP = async (phone: string, otp: string) => {
    setIsLoading(true);
    try {
      // Simulate OTP verification
      if (otp === '1234') {
        const newUser = {
          id: `user-${Date.now()}`,
          phone,
          name: `User ${phone.slice(-4)}`,
          addresses: [],
          referralCode: `REF${phone.slice(-4)}`,
        };
        setUser(newUser);
        localStorage.setItem('foodie-user', JSON.stringify(newUser));
      } else {
        throw new Error('Invalid OTP');
      }
    } catch (error) {
      console.error('OTP verification failed:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('foodie-user');
  };

  return (
    <AuthContext.Provider value={{ isLoading, login, verifyOTP, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}