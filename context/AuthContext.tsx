import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  preferredCity?: string;
  preferredVetId?: string;
  notificationsEnabled?: boolean;
}

interface AuthContextValue {
  user: UserProfile | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
}

const STORAGE_KEY = 'vetlab-auth-user';
const MOCK_PASSWORDS: Record<string, string> = {
  'demo@vetlab.kz': 'demo123',
  'owner@example.com': 'owner123',
};

const mapProfile = (row: { id: string; name: string; email: string; phone?: string; address?: string; preferred_city?: string; preferred_vet_id?: string; notifications_enabled?: boolean }): UserProfile => ({
  id: row.id,
  name: row.name,
  email: row.email,
  phone: row.phone ?? '',
  address: row.address ?? '',
  preferredCity: row.preferred_city ?? undefined,
  preferredVetId: row.preferred_vet_id ?? undefined,
  notificationsEnabled: row.notifications_enabled ?? true,
});

export const AuthContext = createContext<AuthContextValue>({
  user: null,
  isLoggedIn: false,
  login: async () => false,
  logout: () => {},
  updateProfile: () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as UserProfile;
        if (parsed.id && parsed.name && parsed.email) return parsed;
      }
    } catch (_) {}
    return null;
  });

  useEffect(() => {
    if (user) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      } catch (_) {}
    } else {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (_) {}
    }
  }, [user]);

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    const e = email.trim().toLowerCase();
    const p = password.trim();
    const expectedPwd = MOCK_PASSWORDS[e];
    if (!expectedPwd || expectedPwd !== p) return false;

    if (supabase) {
      const { data, error } = await supabase.from('profiles').select('*').eq('email', e).maybeSingle();
      if (!error && data) {
        setUser(mapProfile(data));
        return true;
      }
    }

    setUser({
      id: e === 'demo@vetlab.kz' ? 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d' : 'b2c3d4e5-f6a7-5b6c-9d0e-1f2a3b4c5d6e',
      name: e === 'demo@vetlab.kz' ? 'Assel Kenzhebekova' : 'Nursultan Toleuov',
      email: e,
      phone: '',
      address: '',
      preferredCity: 'Almaty',
      notificationsEnabled: true,
    });
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const updateProfile = useCallback((updates: Partial<UserProfile>) => {
    setUser((prev) => {
      if (!prev) return null;
      const next = { ...prev, ...updates };
      if (supabase) {
        supabase.from('profiles').update({
          name: next.name,
          phone: next.phone,
          address: next.address,
          preferred_city: updates.preferredCity,
          preferred_vet_id: updates.preferredVetId,
          notifications_enabled: updates.notificationsEnabled,
          updated_at: new Date().toISOString(),
        }).eq('id', prev.id).then(() => {});
      }
      return next;
    });
  }, []);

  const value: AuthContextValue = {
    user,
    isLoggedIn: !!user,
    login,
    logout,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
