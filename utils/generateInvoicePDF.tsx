import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { LanguageContext } from '../App';
import { TRANSLATIONS, getVetDisplayName } from '../constants';
import { computeInvoiceTotals, REGISTERED_VETS, LAB_INFO } from '../config/applicationConfig';
import InvoiceHeader from '../components/application/InvoiceHeader';
import TestTable from '../components/application/TestTable';
import type { ApplicationFormData } from '../types/application';
import type { Language } from '../types';

const InvoiceBody: React.FC<{
  formData: ApplicationFormData;
  invoiceId: string;
  lang: Language;
  registeredVets?: { id: string; name: string }[];
  labInfo?: { tagline: string; address: string; city: string; country: string; phone: string; email: string; website: string } | null;
}> = ({ formData, invoiceId, lang, registeredVets = REGISTERED_VETS, labInfo = LAB_INFO }) => {
  const totals = computeInvoiceTotals(formData.testsRequested);
  const vetForDisplay = formData.vetDetails.vetName
    ? (registeredVets as { id: string; name: string }[]).find((x) => x.name === formData.vetDetails.vetName)
    : null;
  const vetDisplayName = vetForDisplay
    ? getVetDisplayName(vetForDisplay.id, lang)
    : formData.vetDetails.vetName || '';
  const issueDate = new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  return (
    <div
      className="bg-white p-6 max-w-4xl text-black"
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      <InvoiceHeader invoiceId={invoiceId} issueDate={issueDate} labInfo={labInfo} />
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
            <p className="text-sm text-slate-700">
              {formData.ownerDetails.phone} · {formData.ownerDetails.email}
            </p>
          </div>
        </div>
      </div>
      <div className="mt-6">
        <TestTable tests={formData.testsRequested} totals={totals} lang={lang} />
      </div>
    </div>
  );
};

export async function generateInvoicePDF(
  formData: ApplicationFormData,
  invoiceId: string,
  lang: Language,
  opts?: { registeredVets?: { id: string; name: string }[]; labInfo?: { tagline: string; address: string; city: string; country: string; phone: string; email: string; website: string } | null }
): Promise<void> {
  const container = document.createElement('div');
  container.style.position = 'absolute';
  container.style.left = '-9999px';
  container.style.top = '0';
  container.style.width = '800px';
  document.body.appendChild(container);

  const root = createRoot(container);
  root.render(
    <LanguageContext.Provider value={{ lang, setLang: () => {} }}>
      <InvoiceBody formData={formData} invoiceId={invoiceId} lang={lang} registeredVets={opts?.registeredVets} labInfo={opts?.labInfo} />
    </LanguageContext.Provider>
  );

  await new Promise((r) => setTimeout(r, 500));

  const canvas = await html2canvas(container, { scale: 2, useCORS: true, logging: false });
  const img = canvas.toDataURL('image/png');
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pageW = pdf.internal.pageSize.getWidth();
  const pageH = pdf.internal.pageSize.getHeight();
  const imgW = pageW;
  const imgH = (canvas.height * pageW) / canvas.width;
  const scale = imgH > pageH ? pageH / imgH : 1;
  pdf.addImage(img, 'PNG', 0, 0, imgW * scale, imgH * scale);
  pdf.save(`VetSureLab-Invoice-${invoiceId}.pdf`);

  root.unmount();
  document.body.removeChild(container);
}
