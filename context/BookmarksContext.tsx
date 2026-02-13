import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { supabase } from '../lib/supabase';

const STORAGE_KEY = 'vetlab-vet-bookmarks';

interface BookmarksContextValue {
  bookmarkedVetIds: Set<string>;
  loading: boolean;
  toggleBookmark: (vetId: string) => Promise<void>;
  isBookmarked: (vetId: string) => boolean;
  refreshBookmarks: () => Promise<void>;
}

export const BookmarksContext = createContext<BookmarksContextValue>({
  bookmarkedVetIds: new Set(),
  loading: false,
  toggleBookmark: async () => {},
  isBookmarked: () => false,
  refreshBookmarks: async () => {},
});

export const BookmarksProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [bookmarkedVetIds, setBookmarkedVetIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  const refreshBookmarks = useCallback(async () => {
    if (!user?.id) {
      setBookmarkedVetIds(new Set());
      setLoading(false);
      return;
    }
    if (!supabase) {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) setBookmarkedVetIds(new Set(parsed));
        }
      } catch (_) {}
      setLoading(false);
      return;
    }
    setLoading(true);
    const { data, error } = await supabase
      .from('user_vet_bookmarks')
      .select('vet_id')
      .eq('user_id', user.id);
    if (!error && data) {
      setBookmarkedVetIds(new Set(data.map((r) => r.vet_id)));
    } else {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) setBookmarkedVetIds(new Set(parsed));
        }
      } catch (_) {}
    }
    setLoading(false);
  }, [user?.id]);

  useEffect(() => {
    refreshBookmarks();
  }, [refreshBookmarks]);

  useEffect(() => {
    if (!supabase && user && bookmarkedVetIds.size > 0) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...bookmarkedVetIds]));
      } catch (_) {}
    }
  }, [bookmarkedVetIds, user]);

  const toggleBookmark = useCallback(
    async (vetId: string) => {
      const next = new Set(bookmarkedVetIds);
      const isCurrentlyBookmarked = next.has(vetId);
      if (isCurrentlyBookmarked) {
        next.delete(vetId);
      } else {
        next.add(vetId);
      }
      setBookmarkedVetIds(next);
      if (supabase && user?.id) {
        if (isCurrentlyBookmarked) {
          await supabase.from('user_vet_bookmarks').delete().eq('user_id', user.id).eq('vet_id', vetId);
        } else {
          await supabase.from('user_vet_bookmarks').insert({
            user_id: user.id,
            vet_id: vetId,
            created_at: new Date().toISOString(),
          });
        }
      } else {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
        } catch (_) {}
      }
    },
    [bookmarkedVetIds, user?.id]
  );

  const isBookmarked = useCallback(
    (vetId: string) => bookmarkedVetIds.has(vetId),
    [bookmarkedVetIds]
  );

  const value: BookmarksContextValue = {
    bookmarkedVetIds,
    loading,
    toggleBookmark,
    isBookmarked,
    refreshBookmarks,
  };

  return (
    <BookmarksContext.Provider value={value}>{children}</BookmarksContext.Provider>
  );
};

export const useBookmarks = () => useContext(BookmarksContext);
