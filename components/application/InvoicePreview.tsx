import React, { useRef, useContext } from 'react';
import { Download, ArrowLeft } from 'lucide-react';
import { LanguageContext } from '../../App';
import { TRANSLATIONS, getVetDisplayName } from '../../constants';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { computeInvoiceTotals } from '../../config/applicationConfig';
import { useData } from '../../context/DataContext';
import InvoiceHeader from './InvoiceHeader';
import TestTable from './TestTable';
import type { ApplicationFormData } from '../../types/application';

interface InvoicePreviewProps {
  formData: ApplicationFormData;
  invoiceId: string;
  onGoBack: () => void;
}

const InvoicePreview: React.FC<InvoicePreviewProps> = ({ formData, invoiceId, onGoBack }) => {
  const { lang } = useContext(LanguageContext);
  const { registeredVets, labInfo } = useData();
  const invoiceRef = useRef<HTMLDivElement>(null);
  const issueDate = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  const totals = computeInvoiceTotals(formData.testsRequested);
  const vetForDisplay = formData.vetDetails.vetName ? registeredVets.find((x) => x.name === formData.vetDetails.vetName) : null;
  const vetDisplayName = vetForDisplay ? getVetDisplayName(vetForDisplay.id, lang) : formData.vetDetails.vetName || '';

  const handleDownloadPDF = async () => {
    if (!invoiceRef.current) return;
    const canvas = await html2canvas(invoiceRef.current, { scale: 2, useCORS: true, logging: false });
    const img = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageW = pdf.internal.pageSize.getWidth();
    const pageH = pdf.internal.pageSize.getHeight();
    const imgW = pageW;
    const imgH = (canvas.height * pageW) / canvas.width;
    const scale = imgH > pageH ? pageH / imgH : 1;
    pdf.addImage(img, 'PNG', 0, 0, imgW * scale, imgH * scale);
    pdf.save(`VetSureLab-Invoice-${invoiceId}.pdf`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <button onClick={onGoBack} className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-[#1a3f71] font-medium px-4 py-2 rounded-md text-sm transition-all">
          <ArrowLeft size={16} /> {TRANSLATIONS.goBack[lang]}
        </button>
        <button onClick={handleDownloadPDF} className="inline-flex items-center gap-1.5 bg-[#1a3f71] hover:bg-[#0d2547] text-white font-semibold px-4 py-2 rounded-md text-sm transition-all">
          <Download size={16} /> {TRANSLATIONS.downloadInvoicePdf[lang]}
        </button>
      </div>

      <div ref={invoiceRef} className="bg-white rounded-lg shadow border border-slate-200 p-5 sm:p-6 max-w-4xl">
        <InvoiceHeader invoiceId={invoiceId} issueDate={issueDate} />

        {/* Grid-style layout inspired by submission form */}
        <div className="mt-6 border border-slate-200 rounded-lg overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2">
            <div className="bg-slate-100 px-4 py-2 border-b sm:border-b-0 sm:border-r border-slate-200">
              <p className="text-xs font-black text-[#1a3f71] uppercase">{TRANSLATIONS.vetSurgeon[lang]}</p>
            </div>
            <div className="px-4 py-3 border-b border-slate-200">
              <p className="text-sm font-bold text-slate-700">{vetDisplayName}</p>
            </div>
            <div className="bg-slate-100 px-4 py-2 border-b sm:border-b-0 sm:border-r border-slate-200 sm:col-span-1">
              <p className="text-xs font-black text-[#1a3f71] uppercase">{TRANSLATIONS.practiceNameAddress[lang]}</p>
            </div>
            <div className="px-4 py-3 border-b border-slate-200 sm:col-span-1">
              <p className="text-sm text-slate-700">{formData.vetDetails.practiceName}</p>
              <p className="text-sm text-slate-700">{formData.vetDetails.practiceAddress}</p>
            </div>
            <div className="bg-slate-100 px-4 py-2 border-b sm:border-b-0 sm:border-r border-slate-200">
              <p className="text-xs font-black text-[#1a3f71] uppercase">{TRANSLATIONS.tel[lang]}</p>
            </div>
            <div className="px-4 py-3 border-b border-slate-200">
              <p className="text-sm font-bold text-slate-700">{formData.vetDetails.phone}</p>
            </div>
            <div className="bg-slate-100 px-4 py-2 sm:border-r border-slate-200">
              <p className="text-xs font-black text-[#1a3f71] uppercase">{TRANSLATIONS.email[lang]}</p>
            </div>
            <div className="px-4 py-3">
              <p className="text-sm font-bold text-slate-700">{formData.vetDetails.email}</p>
            </div>
          </div>
        </div>

        <div className="mt-4 border border-slate-200 rounded-lg overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2">
            <div className="bg-slate-100 px-4 py-2 border-b sm:border-b-0 sm:border-r border-slate-200">
              <p className="text-xs font-black text-[#1a3f71] uppercase">{TRANSLATIONS.ownerDetails[lang]}</p>
            </div>
            <div className="px-4 py-3 border-b border-slate-200">
              <p className="text-sm font-bold text-slate-700">{formData.ownerDetails.ownerName}</p>
            </div>
            <div className="bg-slate-100 px-4 py-2 border-b sm:border-b-0 sm:border-r border-slate-200">
              <p className="text-xs font-black text-[#1a3f71] uppercase">{TRANSLATIONS.address[lang]}</p>
            </div>
            <div className="px-4 py-3 border-b border-slate-200">
              <p className="text-sm text-slate-700">{formData.ownerDetails.address}</p>
            </div>
            <div className="bg-slate-100 px-4 py-2 sm:border-r border-slate-200">
              <p className="text-xs font-black text-[#1a3f71] uppercase">{TRANSLATIONS.telEmail[lang]}</p>
            </div>
            <div className="px-4 py-3">
              <p className="text-sm text-slate-700">{formData.ownerDetails.phone} · {formData.ownerDetails.email}</p>
            </div>
          </div>
        </div>

        <div className="mt-4 border border-slate-200 rounded-lg overflow-hidden">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-0">
            {[
              { label: 'Animal I.D.', value: formData.animalInfo.animalId || '—' },
              { label: 'Species', value: formData.animalInfo.species || '—' },
              { label: 'Breed', value: formData.animalInfo.breed || '—' },
              { label: 'Age', value: formData.animalInfo.age || '—' },
              { label: 'Sex', value: formData.animalInfo.sex || '—' },
              { label: 'Reproductive', value: formData.animalInfo.reproductiveStatus || '—' },
              { label: 'Sample Date', value: formData.sampleDetails.dateCollected || '—' },
              { label: 'Samples', value: formData.sampleDetails.sampleTypes.join(', ') || '—' },
            ].map(({ label, value }, i) => (
              <React.Fragment key={i}>
                <div className="bg-slate-100 px-3 py-2 border-b border-r border-slate-200">
                  <p className="text-[10px] sm:text-xs font-black text-[#1a3f71] uppercase">{label}</p>
                </div>
                <div className={`px-3 py-2 border-b border-slate-200 ${i % 2 === 1 ? 'sm:border-r-0' : ''}`}>
                  <p className="text-xs font-bold text-slate-700 break-words">{value}</p>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <p className="text-xs text-slate-500 mb-2">{TRANSLATIONS.pricesReducedNote[lang]}</p>
          <TestTable tests={formData.testsRequested} totals={totals} lang={lang} />
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 p-4 bg-slate-50 rounded-lg border border-slate-200">
          <span className="text-xs font-black text-[#1a3f71] uppercase">{TRANSLATIONS.paymentStatus[lang]}</span>
          <span className="px-4 py-1.5 bg-amber-100 text-amber-800 font-bold rounded-full text-sm w-fit">{TRANSLATIONS.pending[lang]}</span>
        </div>

        {/* Invoice Footer - Terms of Business */}
        <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
          <p className="font-black text-[#1a3f71] text-xs sm:text-sm uppercase">{TRANSLATIONS.termsOfBusiness[lang]}</p>
          <p className="text-xs sm:text-sm text-slate-600 text-left sm:text-right max-w-md">
            {TRANSLATIONS.termsNote[lang]} {labInfo?.website ?? 'www.vetsurelab.com'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default InvoicePreview;
