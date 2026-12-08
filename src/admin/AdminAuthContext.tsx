import React, { createContext, useContext, useState, useEffect } from 'react';

interface AdminUser {
  id: string;
  email: string;
  fullName: string;
  role: 'super_admin' | 'admin';
}

interface AdminAuthContextType {
  user: AdminUser | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
}

const AdminAuthContext = createContext<AdminAuthContextType>({
  user: null,
  loading: true,
  login: async () => ({ success: false }),
  logout: async () => {},
  isAuthenticated: false,
});

const ADMIN_STORAGE_KEY = 'pcds_admin_session';
const ADMIN_TOKEN_KEY = 'pcds_admin_token';

export const AdminAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AdminUser | null>(() => {
    try {
      const saved = localStorage.getItem(ADMIN_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function initSession() {
      try {
        const token = localStorage.getItem(ADMIN_TOKEN_KEY);
        const res = await fetch('/api/auth/session', {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
          credentials: 'include',
        });
        if (res.ok) {
          const data = await res.json();
          if (data?.user) {
            setUser(data.user);
            localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(data.user));
          } else {
            setUser(null);
            localStorage.removeItem(ADMIN_STORAGE_KEY);
            localStorage.removeItem(ADMIN_TOKEN_KEY);
          }
        }
      } catch {
        // Keep cached session if offline
      } finally {
        setLoading(false);
      }
    }
    initSession();
  }, []);

  const login = async (email: string, pass: string): Promise<{ success: boolean; error?: string }> => {
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email: email.trim(), password: pass }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data?.user && data?.token) {
        setUser(data.user);
        localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(data.user));
        localStorage.setItem(ADMIN_TOKEN_KEY, data.token);
        setLoading(false);
        return { success: true };
      }

      setLoading(false);
      return {
        success: false,
        error: data?.error || 'Invalid administrator email or password. Please try again.',
      };
    } catch (err: any) {
      setLoading(false);
      return {
        success: false,
        error: err?.message || 'Unable to reach authentication server.',
      };
    }
  };

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    } catch {}
    setUser(null);
    localStorage.removeItem(ADMIN_STORAGE_KEY);
    localStorage.removeItem(ADMIN_TOKEN_KEY);
  };

  return (
    <AdminAuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => useContext(AdminAuthContext);
