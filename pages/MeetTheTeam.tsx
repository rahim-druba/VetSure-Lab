
import React, { useContext } from 'react';
import { TRANSLATIONS } from '../constants';
import { useData } from '../context/DataContext';
import { LanguageContext } from '../App';
import { Mail, Linkedin } from 'lucide-react';

const MeetTheTeam = () => {
  const { lang } = useContext(LanguageContext);
  const { teamMembers } = useData();

  return (
    <div className="bg-slate-50 min-h-screen py-10 sm:py-14 lg:py-16 animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-2xl md:text-3xl font-extrabold text-[#1a3f71] mb-4 uppercase">{TRANSLATIONS.teamPageTitle[lang]}</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto font-light">
            {TRANSLATIONS.teamPageSub[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {teamMembers.map((member) => (
            <div key={member.id} className="bg-white rounded-[15px] overflow-hidden shadow-sm hover:shadow-xl transition-all group flex flex-col border border-slate-100">
              <div className="h-64 sm:h-72 lg:h-80 overflow-hidden relative">
                <img 
                  src={member.image} 
                  alt={TRANSLATIONS[member.nameKey][lang]} 
                  className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute bottom-4 right-4 flex gap-2">
                  <button className="p-2 bg-white/90 rounded-full text-[#1a3f71] hover:bg-[#1a3f71] hover:text-white transition-colors">
                    <Mail size={18} />
                  </button>
                  <button className="p-2 bg-white/90 rounded-full text-[#1a3f71] hover:bg-[#1a3f71] hover:text-white transition-colors">
                    <Linkedin size={18} />
                  </button>
                </div>
              </div>
              <div className="p-5 sm:p-6 lg:p-8 flex-grow">
                <h3 className="text-lg font-bold text-[#1a3f71] uppercase">{TRANSLATIONS[member.nameKey][lang]}</h3>
                <p className="text-[#d5af34] font-semibold text-sm mb-2 uppercase">{TRANSLATIONS[member.titleKey][lang]}</p>
                <p className="text-xs text-slate-400 font-medium mb-4 uppercase tracking-widest">{member.qualifications}</p>
                <div className="h-px bg-slate-100 mb-4"></div>
                <p className="text-sm text-slate-500 font-bold mb-2 uppercase tracking-wide">{TRANSLATIONS.specialtyLabel[lang]}: {TRANSLATIONS[member.specialtyKey][lang]}</p>
                <p className="text-slate-600 text-sm leading-relaxed font-light">
                  {TRANSLATIONS[member.bioKey][lang]}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 sm:mt-16 lg:mt-20 bg-white p-6 sm:p-10 lg:p-12 rounded-[15px] border border-slate-100 shadow-sm text-center">
          <h2 className="text-xl md:text-2xl font-bold text-[#1a3f71] mb-4 uppercase">{TRANSLATIONS.directConsultation[lang]}</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8 font-light">
            {TRANSLATIONS.directConsultationPara[lang]}
          </p>
          <a href="tel:0800838728" className="inline-flex items-center gap-2 bg-[#d5af34] text-white px-8 py-3 rounded-full font-bold hover:bg-[#1a3f71] transition-colors uppercase">
            {TRANSLATIONS.contactSpecialist[lang]}
          </a>
        </div>
      </div>
    </div>
  );
};

export default MeetTheTeam;
