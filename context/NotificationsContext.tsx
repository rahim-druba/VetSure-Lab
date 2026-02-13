import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { supabase } from '../lib/supabase';

export type NotificationType = 'invoice_ready' | 'test_completed' | 'general';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  link?: string;
  submissionId?: string;
}

const STORAGE_KEY = 'vetlab-notifications';

interface NotificationsContextValue {
  notifications: Notification[];
  unreadCount: number;
  loading: boolean;
  addNotification: (n: Omit<Notification, 'id' | 'read' | 'createdAt'>) => Promise<void>;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  removeNotification: (id: string) => void;
  refreshNotifications: () => Promise<void>;
}

export const NotificationsContext = createContext<NotificationsContextValue>({
  notifications: [],
  unreadCount: 0,
  loading: false,
  addNotification: async () => {},
  markAsRead: () => {},
  markAllAsRead: () => {},
  removeNotification: () => {},
  refreshNotifications: async () => {},
});

const mapRow = (r: { id: string; type: string; title: string; message: string; read: boolean; link: string | null; submission_id: string | null; created_at: string }): Notification => ({
  id: r.id,
  type: r.type as NotificationType,
  title: r.title,
  message: r.message,
  read: r.read,
  createdAt: r.created_at,
  link: r.link ?? undefined,
  submissionId: r.submission_id ?? undefined,
});

export const NotificationsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshNotifications = useCallback(async () => {
    if (!user?.id) {
      setNotifications([]);
      setLoading(false);
      return;
    }
    if (!supabase) {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) setNotifications(parsed);
        }
      } catch (_) {}
      setLoading(false);
      return;
    }
    setLoading(true);
    const { data, error } = await supabase
      .from('user_notifications')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(100);
    if (!error && data) {
      setNotifications(data.map(mapRow));
    } else {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) setNotifications(parsed);
        }
      } catch (_) {}
    }
    setLoading(false);
  }, [user?.id]);

  useEffect(() => {
    refreshNotifications();
  }, [refreshNotifications]);

  useEffect(() => {
    if (!supabase && user && notifications.length > 0) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
      } catch (_) {}
    }
  }, [notifications, user]);

  const addNotification = useCallback(
    async (n: Omit<Notification, 'id' | 'read' | 'createdAt'>) => {
      const notification: Notification = {
        ...n,
        id: crypto.randomUUID(),
        read: false,
        createdAt: new Date().toISOString(),
      };
      if (supabase && user?.id) {
        const { data, error } = await supabase
          .from('user_notifications')
          .insert({
            user_id: user.id,
            type: n.type,
            title: n.title,
            message: n.message,
            read: false,
            link: n.link ?? null,
            submission_id: n.submissionId ?? null,
            created_at: new Date().toISOString(),
          })
          .select()
          .single();
        if (!error && data) {
          const mapped = mapRow(data);
          setNotifications((prev) => [mapped, ...prev].slice(0, 100));
          return;
        }
      }
      setNotifications((prev) => [notification, ...prev].slice(0, 100));
    },
    [user?.id]
  );

  const markAsRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
    if (supabase) {
      supabase.from('user_notifications').update({ read: true }).eq('id', id).then(() => {});
    }
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    if (supabase && user?.id) {
      supabase.from('user_notifications').update({ read: true }).eq('user_id', user.id).then(() => {});
    }
  }, [user?.id]);

  const removeNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
    if (supabase) {
      supabase.from('user_notifications').delete().eq('id', id).then(() => {});
    }
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const value: NotificationsContextValue = {
    notifications,
    unreadCount,
    loading,
    addNotification,
    markAsRead,
    markAllAsRead,
    removeNotification,
    refreshNotifications,
  };

  return (
    <NotificationsContext.Provider value={value}>{children}</NotificationsContext.Provider>
  );
};

export const useNotifications = () => useContext(NotificationsContext);
