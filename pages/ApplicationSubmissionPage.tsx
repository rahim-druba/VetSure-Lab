import React, { useState, useEffect, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FileText, ArrowLeft } from 'lucide-react';
import { LanguageContext } from '../App';
import { TRANSLATIONS } from '../constants';
import { useAuth } from '../context/AuthContext';
import { useSubmissions } from '../context/SubmissionsContext';
import { useNotifications } from '../context/NotificationsContext';
import ApplicationForm from '../components/application/ApplicationForm';
import InvoicePreview from '../components/application/InvoicePreview';
import type { ApplicationFormData } from '../types/application';

const createInitialFormData = (ownerDefaults?: { ownerName: string; address: string; phone: string; email: string }): ApplicationFormData => ({
  vetDetails: { vetName: '', practiceName: '', practiceAddress: '', phone: '', email: '' },
  ownerDetails: ownerDefaults ?? { ownerName: '', address: '', phone: '', email: '' },
  animalInfo: { animalId: '', species: '', breed: '', age: '', sex: '', reproductiveStatus: '' },
  sampleDetails: { sampleTypes: [], numberOfSamples: 1, dateCollected: new Date().toISOString().split('T')[0] },
  testsRequested: [],
  additionalInfo: { clinicalHistory: '', priorTherapy: '', fastingSample: 'no', urgency: 'Routine' },
});

const generateInvoiceId = () => {
  const ts = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `INV-${ts}-${rand}`;
};

const ApplicationSubmissionPage = () => {
  const { lang } = useContext(LanguageContext);
  const { user } = useAuth();
  const { addSubmission } = useSubmissions();
  const { addNotification } = useNotifications();
  const location = useLocation();
  const [formData, setFormData] = useState<ApplicationFormData>(() =>
    createInitialFormData(user ? { ownerName: user.name, address: user.address, phone: user.phone, email: user.email } : undefined)
  );
  const [showInvoice, setShowInvoice] = useState(false);
  const [invoiceId, setInvoiceId] = useState('');

  useEffect(() => {
    const vet = (location.state as { preselectedVet?: { name: string; practice: string; address: string; phone: string; email: string } })?.preselectedVet;
    if (vet) {
      setFormData((prev) => ({
        ...prev,
        vetDetails: {
          vetName: vet.name,
          practiceName: vet.practice,
          practiceAddress: vet.address,
          phone: vet.phone,
          email: vet.email,
        },
      }));
    }
  }, [location.state]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.testsRequested.length === 0) {
      alert('Please select at least one test.');
      return;
    }
    const invId = generateInvoiceId();
    setInvoiceId(invId);
    const submission = await addSubmission(formData, invId, user?.id);
    if (user?.notificationsEnabled) {
      await addNotification({
        type: 'invoice_ready',
        title: TRANSLATIONS.invoiceReady[lang],
        message: `Invoice ${invId} is ready for ${formData.ownerDetails.ownerName}.`,
        link: '/dashboard/submissions',
        submissionId: submission.id,
      });
    }
    setShowInvoice(true);
    window.scrollTo(0, 0);
  };

  const handleGoBack = () => {
    setShowInvoice(false);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12 animate-in fade-in duration-500">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/dashboard" className="inline-flex items-center gap-2 text-[#1a3f71] font-bold text-sm hover:text-[#d5af34] transition-colors mb-6">
          <ArrowLeft size={18} />
          {TRANSLATIONS.backToDashboard[lang]}
        </Link>
        {!showInvoice ? (
          <>
            <div className="text-center mb-8">
              <div className="inline-flex p-3 bg-white rounded-[15px] shadow-sm border border-slate-100 mb-4">
                <FileText size={32} className="text-[#d5af34]" />
              </div>
              <h1 className="text-xl md:text-2xl font-black text-[#1a3f71] mb-2">{TRANSLATIONS.appSubmissionTitle[lang]}</h1>
              <p className="text-sm text-slate-600 max-w-md mx-auto font-medium">
                {TRANSLATIONS.appSubmissionSub[lang]}
              </p>
            </div>

            <div className="bg-white rounded-[15px] shadow-lg overflow-hidden border border-slate-100 p-6 md:p-8">
              <ApplicationForm formData={formData} onChange={setFormData} onSubmit={handleSubmit} />
            </div>
          </>
        ) : (
          <InvoicePreview formData={formData} invoiceId={invoiceId} onGoBack={handleGoBack} />
        )}
      </div>
    </div>
  );
};

export default ApplicationSubmissionPage;
