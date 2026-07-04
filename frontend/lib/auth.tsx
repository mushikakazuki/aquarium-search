import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { useApolloClient } from '@apollo/client';
import { LOGOUT_MUTATION, ME_QUERY } from './queries';
import type { User } from './types';

type AuthContextType = {
  user: User | null;
  loading: boolean;
  setAuth: (token: string, user: User) => void;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  setAuth: () => undefined,
  logout: async () => undefined,
  refresh: async () => undefined,
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const client = useApolloClient();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    if (typeof window === 'undefined' || !localStorage.getItem('token')) {
      setUser(null);
      setLoading(false);
      return;
    }
    try {
      const { data } = await client.query({
        query: ME_QUERY,
        fetchPolicy: 'network-only',
      });
      setUser(data.me ?? null);
    } catch {
      localStorage.removeItem('token');
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, [client]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const setAuth = useCallback((token: string, newUser: User) => {
    localStorage.setItem('token', token);
    setUser(newUser);
  }, []);

  const logout = useCallback(async () => {
    try {
      await client.mutate({ mutation: LOGOUT_MUTATION });
    } catch {
      // トークン失効済みでもローカル状態はクリアする
    }
    localStorage.removeItem('token');
    setUser(null);
    await client.clearStore();
  }, [client]);

  return (
    <AuthContext.Provider value={{ user, loading, setAuth, logout, refresh }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
