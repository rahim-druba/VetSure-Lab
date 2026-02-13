import { generateVetSubmissionFormPdf } from './generateVetSubmissionFormPdf.tsx';

export async function downloadResourcePdf(_title: string, _description: string, filename: string) {
  await generateVetSubmissionFormPdf(filename || 'VetSureLab-General-Submission-Form.pdf');
}
