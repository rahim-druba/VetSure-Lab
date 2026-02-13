import React from 'react';
import { LAB_INFO } from '../../config/applicationConfig';
import { useData } from '../../context/DataContext';

interface InvoiceHeaderProps {
  invoiceId: string;
  issueDate: string;
  labInfo?: { tagline: string; address: string; city: string; country: string; phone: string; email: string; website: string } | null;
}

const InvoiceHeader: React.FC<InvoiceHeaderProps> = ({ invoiceId, issueDate, labInfo: labInfoProp }) => {
  const { labInfo } = useData();
  const lab = labInfoProp ?? labInfo ?? LAB_INFO;
  return (
    <div className="pb-6 border-b border-slate-200">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-6">
        <div className="flex items-start gap-4">
          <div className="shrink-0">
            <span className="text-xl sm:text-2xl font-black text-[#1a3f71] tracking-tighter whitespace-nowrap">VetSure<span className="text-[#d5af34] ml-0.5"> Lab</span></span>
          </div>
          <div>
            <p className="text-sm text-slate-600 font-medium">{lab.tagline}</p>
            <p className="text-sm text-slate-600 mt-1">{lab.address}, {lab.city}, {lab.country}</p>
            <p className="text-sm text-slate-600">Tel: {lab.phone} · Email: {lab.email} · Web: {lab.website}</p>
          </div>
        </div>
        <div className="text-left sm:text-right shrink-0">
          <h2 className="text-lg font-black text-[#1a3f71] uppercase">Invoice</h2>
          <p className="text-xs font-bold text-slate-600 mt-1">REF: {invoiceId}</p>
          <p className="text-xs font-bold text-slate-600">DATE: {issueDate}</p>
        </div>
      </div>
    </div>
  );
};

export default InvoiceHeader;
