
import React, { useContext } from 'react';
import { ShieldCheck, Award, CheckCircle, Globe } from 'lucide-react';
import { LanguageContext } from '../App';
import { TRANSLATIONS } from '../constants';

const AccreditationPage = () => {
  const { lang } = useContext(LanguageContext);

  const accredItems = [
    { key: 'accredLabNo' as const },
    { key: 'accredProficiency' as const },
    { key: 'accredAudit' as const }
  ];

  const accredCards = [
    { titleKey: 'accredTechCompetence' as const, descKey: 'accredTechCompetenceDesc' as const, icon: Award },
    { titleKey: 'accredGlobalStandards' as const, descKey: 'accredGlobalStandardsDesc' as const, icon: Globe },
    { titleKey: 'aboutQualityAssurance' as const, descKey: 'accredQualityDesc' as const, icon: ShieldCheck }
  ];

  return (
    <div className="bg-white min-h-screen animate-in fade-in duration-500">
      <section className="relative min-h-[280px] sm:min-h-[350px] lg:min-h-[400px] flex items-center overflow-hidden">
        <img 
          src="/a-high-quality-realistic-photograph-of-a-modern-ve (5).jpeg" 
          alt="Commitment to quality" 
          className="absolute inset-0 w-full h-full object-cover brightness-[0.3]"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white text-left">
          <h1 className="text-2xl md:text-3xl font-black mb-6 uppercase tracking-tighter">{TRANSLATIONS.accredPageTitle[lang]}</h1>
          <p className="text-xl text-slate-200 max-w-2xl font-light leading-relaxed">
            {TRANSLATIONS.accredPageSub[lang]}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-[#1a3f71] mb-6 uppercase">{TRANSLATIONS.accredIanzTitle[lang]}</h2>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed font-light">
              {TRANSLATIONS.accredIanzPara1[lang]}
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed font-light">
              {TRANSLATIONS.accredIanzPara2[lang]}
            </p>
            <div className="space-y-4">
              {accredItems.map((item, i) => (
                <div key={i} className="flex gap-4 items-center">
                  <CheckCircle className="text-[#d5af34]" size={24} />
                  <span className="font-semibold text-slate-700 uppercase tracking-wide">{TRANSLATIONS[item.key][lang]}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[15px] overflow-hidden border border-slate-100 shadow-inner">
            <img 
              src="/a-high-quality-realistic-photograph-of-a-modern-ve (1).jpeg" 
              alt="Modern veterinary laboratory" 
              className="w-full h-auto min-h-[280px] object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {accredCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <div key={i} className="group p-8 rounded-[15px] border border-transparent hover:border-slate-200 hover:bg-slate-50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-default">
                <Icon className="mx-auto mb-4 text-[#1a3f71] group-hover:text-[#d5af34] group-hover:scale-110 transition-all duration-300" size={40} />
                <h3 className="text-xl font-bold mb-2 uppercase tracking-tight text-[#1a3f71] group-hover:text-[#1a3f71]">{TRANSLATIONS[card.titleKey][lang]}</h3>
                <p className="text-slate-500 text-sm font-light group-hover:text-slate-600 transition-colors">{TRANSLATIONS[card.descKey][lang]}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AccreditationPage;
