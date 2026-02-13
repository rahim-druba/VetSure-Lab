import type { ApplicationFormData } from './application';

export type SubmissionStatus = 'Pending' | 'In Progress' | 'Completed';

export interface SavedSubmission {
  id: string;
  invoiceId: string;
  formData: ApplicationFormData;
  status: SubmissionStatus;
  submittedAt: string; // ISO date
  userId?: string; // if logged in
}
