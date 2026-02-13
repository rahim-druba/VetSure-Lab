
import React, { useContext } from 'react';
import { ShieldCheck, Heart } from 'lucide-react';
import { LanguageContext } from '../App';
import { TRANSLATIONS } from '../constants';

const AboutPage = () => {
  const { lang } = useContext(LanguageContext);

  const valueProps = [
    { icon: <ShieldCheck size={24} className="text-[#d5af34]" />, titleKey: 'aboutIntegrity' as const, descKey: 'aboutIntegrityDesc' as const },
    { icon: <Heart size={24} className="text-[#d5af34]" />, titleKey: 'aboutCompassion' as const, descKey: 'aboutCompassionDesc' as const }
  ];

  return (
    <div className="bg-white min-h-screen animate-in fade-in duration-500">
      <section className="relative min-h-[280px] sm:min-h-[350px] lg:min-h-[400px] flex items-center overflow-hidden">
        <img 
          src="/a-high-quality-realistic-photograph-of-a-confident.jpeg" 
          alt="Our story" 
          className="absolute inset-0 w-full h-full object-cover brightness-[0.3]"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white text-left">
          <h1 className="text-2xl md:text-3xl font-black mb-6 uppercase tracking-tighter">{TRANSLATIONS.aboutOurStory[lang]}</h1>
          <p className="text-xl text-slate-200 max-w-3xl font-light leading-relaxed">
            {TRANSLATIONS.aboutOurStoryPara[lang]}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16 lg:gap-20 items-center">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-[#1a3f71] mb-6 uppercase border-b-2 border-[#d5af34] inline-block">{TRANSLATIONS.aboutOurMission[lang]}</h2>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed font-light">
              {TRANSLATIONS.aboutMissionPara1[lang]}
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed font-light">
              {TRANSLATIONS.aboutMissionPara2[lang]}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {valueProps.map((value, i) => (
                <div key={i} className="flex gap-4 items-start p-4 bg-slate-50 hover:bg-white hover:shadow-xl hover:-translate-y-1 rounded-[15px] border border-slate-100 transition-all duration-300 group">
                  <div className="p-2 bg-white text-[#1a3f71] rounded-lg border border-slate-100 group-hover:bg-[#1a3f71] group-hover:text-white transition-colors">
                    {value.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1a3f71] uppercase text-sm group-hover:text-[#d5af34] transition-colors">{TRANSLATIONS[value.titleKey][lang]}</h4>
                    <p className="text-xs text-slate-500">{TRANSLATIONS[value.descKey][lang]}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative group">
            <img 
              src="/a-high-quality-realistic-photograph-showing-a-comp.jpeg"
              alt="Laboratory microscope"
              className="relative z-10 w-full min-h-[280px] sm:min-h-[350px] lg:min-h-[400px] object-cover object-top rounded-[15px] brightness-90 group-hover:brightness-100 transition-all duration-500"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
