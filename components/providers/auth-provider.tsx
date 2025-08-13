'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { useAppStore } from '@/lib/store';
import { sendOTP as apiSendOTP, verifyOTP as apiVerifyOTP } from '@/app/auth/service/auth-service';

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
    const checkAuth = async () => {
      try {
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
      await apiSendOTP(phone);
      console.log('Sending OTP to:', phone);
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const verifyOTP = async (phone: string, otp: string) => {
    setIsLoading(true);
    try {
      // ADDED: Temporary bypass for development using OTP "1234"
      if (otp === '1234') {
        console.log('Bypassing OTP verification with "1234"');
        const newUser = {
          id: `user-${Date.now()}`,
          phone,
          name: `User ${phone.slice(-4)}`,
          addresses: [],
          referralCode: `REF${phone.slice(-4)}`,
        };
        setUser(newUser);
        localStorage.setItem('foodie-user', JSON.stringify(newUser));
        return; // ADDED: Exit the function after bypass
      }
      
      // MODIFIED: This part will run if the OTP is not "1234"
      const data = await apiVerifyOTP(phone, otp);
      
      const newUser = {
        id: data.user.id,
        phone: data.user.phone,
        name: data.user.name || `User ${phone.slice(-4)}`,
        addresses: data.user.addresses || [],
        referralCode: data.user.referralCode || `REF${phone.slice(-4)}`,
      };
      setUser(newUser);
      localStorage.setItem('foodie-user', JSON.stringify(newUser));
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