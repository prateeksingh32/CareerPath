import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi, setAuthToken, getAuthToken } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const token = getAuthToken();
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const data = await authApi.getMe();
        if (data.success && data.user) {
          setUser(data.user);
        }
      } catch (err) {
        console.warn('Failed to restore user session:', err.message);
        setAuthToken(null);
      } finally {
        setLoading(false);
      }
    };
    initAuth();
  }, []);

  const login = async (email, password) => {
    const data = await authApi.login({ email, password });
    if (data.success && data.token) {
      setAuthToken(data.token);
      setUser(data.user);
      return data.user;
    }
  };

  const register = async (userData) => {
    const data = await authApi.register(userData);
    if (data.success && data.token) {
      setAuthToken(data.token);
      setUser(data.user);
      return data.user;
    }
  };

  const loginAsDemo = async () => {
    return await login('alex@example.com', 'Password123!');
  };

  const logout = () => {
    setAuthToken(null);
    setUser(null);
  };

  const updateProfile = async (profileData) => {
    const data = await authApi.updateProfile(profileData);
    if (data.success && data.user) {
      setUser((prev) => ({ ...prev, ...data.user }));
      return data.user;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        login,
        register,
        loginAsDemo,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
