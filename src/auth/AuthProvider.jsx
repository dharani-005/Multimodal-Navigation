import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authStore } from './authStore';
import * as authApi from '../api/auth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => authStore.getUser());
  const [accessToken, setAccessToken] = useState(() => authStore.getAccessToken());
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    const unsubscribe = authStore.subscribe(({ user: u, accessToken: t }) => {
      setUser(u);
      setAccessToken(t);
    });

    const bootstrap = async () => {
      if (authStore.getAccessToken()) {
        try {
          const profile = await authApi.getMe();
          if (profile) authStore.setUser(profile);
        } catch (err) {
          // If backend rejects token with 401, clear session
          if (err?.response?.status === 401) {
            authStore.clear();
          }
        }
      }
      setInitializing(false);
    };

    bootstrap();
    return unsubscribe;
  }, []);

  const applyAuthData = useCallback((data) => {
    if (data?.user) authStore.setUser(data.user);
    const token = data?.tokens?.access || data?.access;
    if (token) authStore.setAccessToken(token);
    return data;
  }, []);

  const login = useCallback(
    async ({ identifier, password }) => {
      const data = await authApi.login({ identifier, password });
      return applyAuthData(data);
    },
    [applyAuthData]
  );

  const register = useCallback(
    async (payload) => {
      const data = await authApi.register(payload);
      return applyAuthData(data);
    },
    [applyAuthData]
  );

  const googleSignIn = useCallback(
    async (idToken, mockProfile = null) => {
      const data = await authApi.googleSignIn(idToken, mockProfile);
      return applyAuthData(data);
    },
    [applyAuthData]
  );

  const updateProfile = useCallback(async (patch) => {
    const updated = await authApi.updateMe(patch);
    authStore.setUser(updated);
    return updated;
  }, []);

  const logout = useCallback(() => {
    authStore.clear();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        isAuthenticated: Boolean(user && accessToken),
        initializing,
        login,
        register,
        googleSignIn,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
