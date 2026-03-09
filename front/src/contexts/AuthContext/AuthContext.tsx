// React
import { useCallback, useEffect, useMemo, useState } from 'react';

// Local Contexts
import { AuthContext } from './auth.context';

// Interfaces
import { AuthContextValue, AuthState, LoginCredentials, User } from '@/interfaces';

// Local Interfaces
import { AuthProviderProps } from './interfaces';

// Constants
import { AUTH_TOKEN_KEY, AUTH_USER_KEY } from '@/constants';

/**
 * Mock authentication — simulates an async login API call.
 * Replace with real API calls when backend is connected.
 */
const mockLogin = async (credentials: LoginCredentials): Promise<{ token: string; user: User }> => new Promise((resolve, reject) => {
    setTimeout(() => {
      if (credentials.username && credentials.password) {
        resolve({
          token: `mock_token_${Date.now()}`,
          user: {
            id: '1',
            username: credentials.username,
            email: `${credentials.username}@mapplatform.com`,
            role: 'admin',
          },
        });
      } else {
        reject(new Error('Invalid credentials'));
      }
    }, 800);
  });

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,
};

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [authState, setAuthState] = useState<AuthState>(initialState);

  // Restore session from localStorage on mount
  useEffect(() => {
    const token = localStorage.getItem(AUTH_TOKEN_KEY);
    const userJson = localStorage.getItem(AUTH_USER_KEY);

    if (token && userJson) {
      try {
        const user = JSON.parse(userJson) as User;
        setAuthState({ user, token, isAuthenticated: true, isLoading: false });
      } catch {
        localStorage.removeItem(AUTH_TOKEN_KEY);
        localStorage.removeItem(AUTH_USER_KEY);
        setAuthState((prev) => ({ ...prev, isLoading: false }));
      }
    } else {
      setAuthState((prev) => ({ ...prev, isLoading: false }));
    }
  }, []);

  const login = useCallback(async (credentials: LoginCredentials) => {
    const { token, user } = await mockLogin(credentials);
    localStorage.setItem(AUTH_TOKEN_KEY, token);
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
    setAuthState({ user, token, isAuthenticated: true, isLoading: false });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(AUTH_USER_KEY);
    setAuthState({ user: null, token: null, isAuthenticated: false, isLoading: false });
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({ ...authState, login, logout }),
    [authState, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
