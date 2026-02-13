import React, { useContext, useState } from 'react';
import { FileText, ShieldAlert, Send } from 'lucide-react';
import { LanguageContext } from '../App';
import { TRANSLATIONS } from '../constants';
import { supabase } from '../lib/supabase';

const PriceListRequestPage = () => {
  const { lang } = useContext(LanguageContext);
  const [fullName, setFullName] = useState('');
  const [clinic, setClinic] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      if (supabase) {
        const { error: err } = await supabase.from('price_list_requests').insert({
          full_name: fullName.trim(),
          clinic: clinic.trim(),
          email: email.trim(),
          message: message.trim() || null,
        });
        if (err) throw err;
        setSuccess(true);
        setFullName('');
        setClinic('');
        setEmail('');
        setMessage('');
      } else {
        setSuccess(true);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to submit request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12 animate-in fade-in duration-500">
      <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="inline-flex p-3 bg-white rounded-[15px] shadow-sm border border-slate-100 mb-4">
            <FileText size={32} className="text-[#d5af34]" />
          </div>
          <h1 className="text-xl md:text-2xl font-black text-[#1a3f71] mb-2">{TRANSLATIONS.priceListRequestTitle[lang]}</h1>
          <p className="text-sm text-slate-600 max-w-md mx-auto font-medium">
            {TRANSLATIONS.priceListRequestSub[lang]}
          </p>
        </div>

        <div className="bg-white rounded-[15px] shadow-lg overflow-hidden border border-slate-100">
          <div className="bg-amber-50 p-4 flex gap-3 border-b border-amber-100">
            <ShieldAlert className="text-amber-600 flex-shrink-0" size={18} />
            <p className="text-xs text-amber-800 font-bold leading-relaxed">
              {TRANSLATIONS.priceListProprietary[lang]}
            </p>
          </div>
          
          <div className="p-6">
            {success && <p className="mb-4 p-3 rounded-lg bg-emerald-50 text-emerald-700 text-sm font-medium">Request submitted. We&apos;ll send the price list shortly.</p>}
            {error && <p className="mb-4 p-3 rounded-lg bg-red-50 text-red-700 text-sm font-medium">{error}</p>}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">{TRANSLATIONS.formLabelFullName[lang]}</label>
                  <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full bg-slate-50 border border-slate-100 rounded-lg px-3 py-2.5 text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-[#d5af34] transition-all" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">{TRANSLATIONS.formLabelClinic[lang]}</label>
                  <input type="text" required value={clinic} onChange={(e) => setClinic(e.target.value)} className="w-full bg-slate-50 border border-slate-100 rounded-lg px-3 py-2.5 text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-[#d5af34] transition-all" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">{TRANSLATIONS.formLabelEmail[lang]}</label>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-slate-50 border border-slate-100 rounded-lg px-3 py-2.5 text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-[#d5af34] transition-all" />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">{TRANSLATIONS.formLabelMessage[lang]}</label>
                <textarea rows={3} value={message} onChange={(e) => setMessage(e.target.value)} className="w-full bg-slate-50 border border-slate-100 rounded-lg px-3 py-2.5 text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-[#d5af34] transition-all resize-none" placeholder={TRANSLATIONS.formMessagePlaceholder[lang]}></textarea>
              </div>

              <button type="submit" disabled={submitting} className="w-full md:w-auto bg-[#1a3f71] hover:bg-[#002b52] disabled:opacity-60 text-white font-black px-8 py-3 rounded-lg transition-all shadow-md flex items-center justify-center gap-2 text-sm group">
                {submitting ? 'Submitting...' : TRANSLATIONS.submitRequest[lang]} <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-slate-500 font-bold mb-2 uppercase tracking-widest text-xs">{TRANSLATIONS.directSupport[lang]}</p>
          <p className="text-base font-black text-[#1a3f71]">0800 838 728</p>
          <p className="text-slate-500 text-sm font-medium">accounts@vetpath.co.nz</p>
        </div>
      </div>
    </div>
  );
};

export default PriceListRequestPage;
