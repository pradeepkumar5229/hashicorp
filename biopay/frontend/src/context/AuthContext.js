import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem('biopay_token').then((savedToken) => {
      if (savedToken) setToken(savedToken);
      setLoading(false);
    });
  }, []);

  const value = useMemo(() => ({
    token,
    loading,
    saveToken: async (nextToken) => {
      setToken(nextToken);
      await AsyncStorage.setItem('biopay_token', nextToken);
    },
    logout: async () => {
      setToken(null);
      await AsyncStorage.removeItem('biopay_token');
    },
  }), [token, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
