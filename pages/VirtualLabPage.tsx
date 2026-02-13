
import React, { useContext } from 'react';
import { Monitor, Zap, Share2, ShieldCheck, Microscope } from 'lucide-react';
import { LanguageContext } from '../App';
import { TRANSLATIONS } from '../constants';

const VirtualLabPage = () => {
  const { lang } = useContext(LanguageContext);

  return (
    <div className="bg-white min-h-screen animate-in fade-in duration-500">
      {/* Hero */}
      <section className="py-12 sm:py-16 lg:py-24 text-white relative overflow-hidden min-h-[360px] sm:min-h-[420px] lg:min-h-[480px] flex items-center">
        <img 
          src="/a-high-quality-realistic-photograph-of-a-modern-ve (3).jpeg" 
          alt="Modern virtual laboratory" 
          className="absolute inset-0 w-full h-full min-h-[550px] object-cover scale-110 brightness-[0.3]"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
          <h1 className="text-2xl md:text-3xl font-black mb-6 uppercase tracking-tighter">
            {TRANSLATIONS.virtualLabPageTitle[lang]}
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl font-light leading-relaxed">
            {TRANSLATIONS.virtualLabPageSub[lang]}
          </p>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-12 sm:py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          <div className="p-10 bg-slate-50 rounded-[15px] border border-slate-100 hover:shadow-2xl transition-all group">
            <div className="bg-white w-16 h-16 rounded-[15px] flex items-center justify-center text-[#1a3f71] mb-8 shadow-sm group-hover:bg-[#d5af34] transition-colors">
              <Monitor size={32} />
            </div>
            <h3 className="text-lg font-black text-[#1a3f71] mb-4 uppercase">{TRANSLATIONS.virtualDigitalCytology[lang]}</h3>
            <p className="text-slate-600 font-light leading-relaxed">
              {TRANSLATIONS.virtualDigitalCytologyPara[lang]}
            </p>
          </div>

          <div className="p-10 bg-slate-50 rounded-[15px] border border-slate-100 hover:shadow-2xl transition-all group">
            <div className="bg-white w-16 h-16 rounded-[15px] flex items-center justify-center text-[#1a3f71] mb-8 shadow-sm group-hover:bg-[#d5af34] transition-colors">
              <Zap size={32} />
            </div>
            <h3 className="text-lg font-black text-[#1a3f71] mb-4 uppercase">{TRANSLATIONS.virtualInstantReporting[lang]}</h3>
            <p className="text-slate-600 font-light leading-relaxed">
              {TRANSLATIONS.virtualInstantReportingPara[lang]}
            </p>
          </div>

          <div className="p-10 bg-slate-50 rounded-[15px] border border-slate-100 hover:shadow-2xl transition-all group">
            <div className="bg-white w-16 h-16 rounded-[15px] flex items-center justify-center text-[#1a3f71] mb-8 shadow-sm group-hover:bg-[#d5af34] transition-colors">
              <Share2 size={32} />
            </div>
            <h3 className="text-lg font-black text-[#1a3f71] mb-4 uppercase">{TRANSLATIONS.virtualCollaborativeReview[lang]}</h3>
            <p className="text-slate-600 font-light leading-relaxed">
              {TRANSLATIONS.virtualCollaborativeReviewPara[lang]}
            </p>
          </div>
        </div>
      </section>

      {/* Integration Section */}
      <section className="bg-slate-50 py-12 sm:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-20">
          <div className="flex-1">
            <h2 className="text-xl md:text-2xl font-black text-[#1a3f71] mb-8 uppercase leading-tight">{TRANSLATIONS.virtualHardwareAgnostic[lang]}</h2>
            <p className="text-lg text-slate-600 mb-8 font-light leading-relaxed">
              {TRANSLATIONS.virtualHardwareAgnosticPara[lang]}
            </p>
            <div className="space-y-6">
              {[
                { titleKey: 'virtualSecureCloud' as const, icon: <ShieldCheck size={20} className="text-[#d5af34]" /> },
                { titleKey: 'virtualDicom' as const, icon: <ShieldCheck size={20} className="text-[#d5af34]" /> },
                { titleKey: 'virtualBoardCertified' as const, icon: <Microscope size={20} className="text-[#d5af34]" /> }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 bg-white p-5 rounded-[15px] shadow-sm border border-slate-100">
                  {item.icon}
                  <span className="font-bold text-[#1a3f71] uppercase tracking-wide text-sm">{TRANSLATIONS[item.titleKey][lang]}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 relative">
            <img 
              src="/a-high-quality-realistic-photograph-of-a-modern-ve (2).jpeg" 
              alt="Digital pathology and slide scanning" 
              className="relative z-10 w-full h-auto rounded-[15px] shadow-2xl"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default VirtualLabPage;
