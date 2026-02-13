
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Microscope, Activity, Zap, CheckCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { LanguageContext } from '../App';
import { TRANSLATIONS } from '../constants';

const InnovationPage = () => {
  const { lang } = useContext(LanguageContext);

  return (
    <div className="bg-slate-50 min-h-screen animate-in fade-in duration-500">
      {/* Hero Section */}
      <section className="bg-white py-12 sm:py-16 lg:py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-10 sm:gap-16 lg:gap-20">
          <div className="flex-1 text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#1a3f71] text-white rounded-full text-xs font-black uppercase tracking-[0.2em] mb-8">
              <Zap size={14} className="text-[#d5af34]" /> {TRANSLATIONS.innovPill[lang]}
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-[#1a3f71] mb-8 leading-[1.1] uppercase tracking-tighter">
              {TRANSLATIONS.innovTitle[lang]} <br/><span className="text-[#d5af34]">{TRANSLATIONS.innovTitleHighlight[lang]}</span>
            </h1>
            <p className="text-xl text-slate-500 mb-10 font-light leading-relaxed max-w-2xl">
              {TRANSLATIONS.innovPara[lang]}
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 bg-[#1a3f71] text-white px-10 py-4 rounded-[15px] font-black text-sm uppercase tracking-widest hover:bg-[#d5af34] transition-all">
               {TRANSLATIONS.requestTechDemo[lang]} <ArrowRight size={18} />
            </Link>
          </div>
          <div className="flex-1">
            <img 
              src="/a-high-quality-realistic-photograph-of-a-veterinar (2).jpeg" 
              alt={TRANSLATIONS.innovLabTechAlt[lang]} 
              className="w-full h-auto min-h-[240px] sm:min-h-[300px] lg:min-h-[380px] object-cover rounded-[15px]"
            />
          </div>
        </div>
      </section>

      {/* Tech Pillars */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 mt-[10px]">
          <h2 className="text-lg md:text-xl font-black text-[#1a3f71] uppercase tracking-tight">{TRANSLATIONS.innovPillarsTitle[lang]}</h2>
          <div className="w-16 h-1.5 bg-[#d5af34] mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-8 rounded-[15px] border border-slate-100 shadow-sm hover:shadow-xl transition-all">
            <div className="bg-blue-50 w-12 h-12 rounded-[15px] flex items-center justify-center text-[#1a3f71] mb-4">
              <Activity size={24} />
            </div>
            <h3 className="text-base font-black text-[#1a3f71] mb-3 uppercase">{TRANSLATIONS.innovIntegratedPoc[lang]}</h3>
            <p className="text-slate-500 text-sm mb-4 font-light leading-relaxed">
              {TRANSLATIONS.innovIntegratedPocPara[lang]}
            </p>
            <ul className="space-y-1.5">
              {[
                { key: 'innovAutoValidation' as const },
                { key: 'innovRemoteSupport' as const },
                { key: 'innovCloudRedundancy' as const }
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-[10px] font-bold text-[#1a3f71] uppercase">
                  <CheckCircle size={12} className="text-[#d5af34] shrink-0" /> {TRANSLATIONS[item.key][lang]}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-8 rounded-[15px] border border-slate-100 shadow-sm hover:shadow-xl transition-all">
            <div className="bg-blue-50 w-12 h-12 rounded-[15px] flex items-center justify-center text-[#1a3f71] mb-4">
              <Microscope size={24} />
            </div>
            <h3 className="text-base font-black text-[#1a3f71] mb-3 uppercase">{TRANSLATIONS.innovAiScreening[lang]}</h3>
            <p className="text-slate-500 text-sm mb-4 font-light leading-relaxed">
              {TRANSLATIONS.innovAiScreeningPara[lang]}
            </p>
            <ul className="space-y-1.5">
              {[
                { key: 'innovPredictiveMorph' as const },
                { key: 'innovHighSpeed' as const },
                { key: 'innovGlobalNetwork' as const }
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-[10px] font-bold text-[#1a3f71] uppercase">
                  <CheckCircle size={12} className="text-[#d5af34] shrink-0" /> {TRANSLATIONS[item.key][lang]}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA section - separated from footer with margin and rounded corners */}
      <section className="bg-[#1a3f71] py-12 sm:py-16 lg:py-24 text-white text-center border-t border-white/10 rounded-b-[20px] shadow-xl mb-12">
        <div className="max-w-4xl mx-auto px-4">
          <ShieldCheck size={64} className="text-[#d5af34] mx-auto mb-8" />
          <h2 className="text-xl md:text-2xl font-black mb-6 uppercase tracking-tighter">{TRANSLATIONS.diagnosticConfidence[lang]}</h2>
          <p className="text-xl text-slate-300 mb-12 font-light">
            {TRANSLATIONS.diagnosticConfidencePara[lang]}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button className="bg-[#d5af34] text-[#1a3f71] px-12 py-4 rounded-[15px] font-black uppercase text-xs tracking-[0.2em] hover:bg-white transition-all">
              {TRANSLATIONS.becomePartner[lang]}
            </button>
            <button className="bg-transparent border-2 border-white px-12 py-4 rounded-[15px] font-black uppercase text-xs tracking-[0.2em] hover:bg-white hover:text-[#1a3f71] transition-all">
              {TRANSLATIONS.technicalSpecs[lang]}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InnovationPage;
