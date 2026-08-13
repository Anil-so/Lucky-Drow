'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';

const AuthContext = createContext({});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState('USER'); // 'USER', 'ADMIN', 'SUPER_ADMIN'
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check initial local storage mock user or Supabase session
    const storedUser = typeof window !== 'undefined' ? localStorage.getItem('lucky_crown_user') : null;
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        setUser(parsed);
        setRole(parsed.role || 'USER');
      } catch (e) {
        console.error('Failed to parse cached user:', e);
      }
    } else {
      // Default demo user session for instant seamless demo exploration if desired
      const defaultUser = {
        id: 'user-demo-99',
        full_name: 'Vikram Aditya',
        email: 'vikram@example.com',
        mobile: '+91 98765 43210',
        role: 'USER',
      };
      setUser(defaultUser);
      setRole('USER');
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Check for admin login shortcut for demo preview if applicable
    if (email === 'admin@luckycrown.in' || email.includes('admin')) {
      const adminUser = {
        id: 'admin-user-01',
        full_name: 'Admin Controller',
        email: 'admin@luckycrown.in',
        mobile: '+91 99999 88888',
        role: 'ADMIN',
      };
      setUser(adminUser);
      setRole('ADMIN');
      localStorage.setItem('lucky_crown_user', JSON.stringify(adminUser));
      return { success: true, user: adminUser };
    }

    const standardUser = {
      id: `user-${Date.now()}`,
      full_name: email.split('@')[0].toUpperCase(),
      email,
      mobile: '+91 98765 43210',
      role: 'USER',
    };
    setUser(standardUser);
    setRole('USER');
    localStorage.setItem('lucky_crown_user', JSON.stringify(standardUser));
    return { success: true, user: standardUser };
  };

  const register = async (name, email, mobile, password) => {
    const newUser = {
      id: `user-${Date.now()}`,
      full_name: name,
      email,
      mobile,
      role: 'USER',
    };
    setUser(newUser);
    setRole('USER');
    localStorage.setItem('lucky_crown_user', JSON.stringify(newUser));
    return { success: true, user: newUser };
  };

  const logout = () => {
    setUser(null);
    setRole('USER');
    localStorage.removeItem('lucky_crown_user');
  };

  const switchRole = (newRole) => {
    if (user) {
      const updated = { ...user, role: newRole };
      setUser(updated);
      setRole(newRole);
      localStorage.setItem('lucky_crown_user', JSON.stringify(updated));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        isAdmin: role === 'ADMIN' || role === 'SUPER_ADMIN',
        loading,
        login,
        register,
        logout,
        switchRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
