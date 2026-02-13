import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { SavedSubmission } from '../types/submission';
import type { ApplicationFormData } from '../types/application';
import { supabase } from '../lib/supabase';

const STORAGE_KEY = 'vetlab-submissions';

interface SubmissionsContextValue {
  submissions: SavedSubmission[];
  loading: boolean;
  addSubmission: (formData: ApplicationFormData, invoiceId: string, userId?: string) => Promise<SavedSubmission>;
  getSubmissionsForUser: (userId?: string | null) => SavedSubmission[];
  updateSubmissionStatus: (id: string, status: SavedSubmission['status']) => Promise<void>;
  getSubmissionById: (id: string) => SavedSubmission | undefined;
  refreshSubmissions: () => Promise<void>;
}

export const SubmissionsContext = createContext<SubmissionsContextValue>({
  submissions: [],
  loading: false,
  addSubmission: async () => ({} as SavedSubmission),
  getSubmissionsForUser: () => [],
  updateSubmissionStatus: async () => {},
  getSubmissionById: () => undefined,
  refreshSubmissions: async () => {},
});

const mapRow = (r: { id: string; invoice_id: string; user_id: string | null; form_data: unknown; status: string; submitted_at: string | null }): SavedSubmission => ({
  id: r.id,
  invoiceId: r.invoice_id,
  formData: r.form_data as ApplicationFormData,
  status: r.status as SavedSubmission['status'],
  submittedAt: r.submitted_at ?? new Date().toISOString(),
  userId: r.user_id ?? undefined,
});

export const SubmissionsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [submissions, setSubmissions] = useState<SavedSubmission[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshSubmissions = useCallback(async () => {
    if (!supabase) {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) setSubmissions(parsed);
        }
      } catch (_) {}
      setLoading(false);
      return;
    }
    setLoading(true);
    const { data, error } = await supabase
      .from('submissions')
      .select('id, invoice_id, user_id, form_data, status, submitted_at')
      .order('submitted_at', { ascending: false });
    if (!error && data) {
      setSubmissions(data.map(mapRow));
    } else {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) setSubmissions(parsed);
        }
      } catch (_) {}
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    refreshSubmissions();
  }, [refreshSubmissions]);

  useEffect(() => {
    if (!supabase && submissions.length > 0) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(submissions));
      } catch (_) {}
    }
  }, [submissions]);

  const addSubmission = useCallback(
    async (formData: ApplicationFormData, invoiceId: string, userId?: string): Promise<SavedSubmission> => {
      const fallbackSubmission: SavedSubmission = {
        id: crypto.randomUUID(),
        invoiceId,
        formData,
        status: 'Pending',
        submittedAt: new Date().toISOString(),
        userId,
      };
      if (supabase) {
        const { data, error } = await supabase
          .from('submissions')
          .insert({
            invoice_id: invoiceId,
            user_id: userId ?? null,
            form_data: formData,
            status: 'Pending',
            submitted_at: new Date().toISOString(),
          })
          .select('id, invoice_id, user_id, form_data, status, submitted_at')
          .single();
        if (!error && data) {
          const mapped = mapRow(data);
          setSubmissions((prev) => [mapped, ...prev]);
          return mapped;
        }
      }
      setSubmissions((prev) => [fallbackSubmission, ...prev]);
      return fallbackSubmission;
    },
    []
  );

  const getSubmissionsForUser = useCallback(
    (userId?: string | null): SavedSubmission[] => {
      if (userId) return submissions.filter((s) => s.userId === userId);
      return submissions.filter((s) => !s.userId);
    },
    [submissions]
  );

  const updateSubmissionStatus = useCallback(async (id: string, status: SavedSubmission['status']) => {
    setSubmissions((prev) => {
      const next = prev.map((s) => (s.id === id ? { ...s, status } : s));
      if (!supabase) {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch (_) {}
      }
      return next;
    });
    if (supabase) {
      await supabase.from('submissions').update({ status, updated_at: new Date().toISOString() }).eq('id', id);
    }
  }, []);

  const getSubmissionById = useCallback(
    (id: string) => submissions.find((s) => s.id === id || s.invoiceId === id),
    [submissions]
  );

  const value: SubmissionsContextValue = {
    submissions,
    loading,
    addSubmission,
    getSubmissionsForUser,
    updateSubmissionStatus,
    getSubmissionById,
    refreshSubmissions,
  };

  return (
    <SubmissionsContext.Provider value={value}>{children}</SubmissionsContext.Provider>
  );
};

export const useSubmissions = () => useContext(SubmissionsContext);
