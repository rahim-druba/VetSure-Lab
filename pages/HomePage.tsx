
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronRight, 
  Microscope, 
  ShieldCheck, 
  Zap, 
  GraduationCap, 
  Stethoscope,
  Database
} from 'lucide-react';
import { SERVICES, TRANSLATIONS } from '../constants';
import { LanguageContext } from '../App';

const HomePage = () => {
  const { lang } = useContext(LanguageContext);

  return (
    <div className="animate-in fade-in duration-500">
      {/* Hero Section */}
      <section className="relative min-h-[500px] sm:min-h-[600px] lg:min-h-[750px] flex items-center overflow-hidden bg-[#1a3f71]">
        <div className="absolute inset-0 z-0">
          <img 
            src="/a-modern-veterinary-laboratory-interior-with-veter.jpeg" 
            alt="Veterinary Laboratory Professional Diagnostics" 
            className="w-full h-full object-cover brightness-[0.35]"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-white text-center">
          <div className="inline-flex items-center gap-2 bg-[#d5af34]/20 border border-[#d5af34]/30 text-[#d5af34] px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-6 sm:mb-8 backdrop-blur-md">
            <Zap size={14} /> {TRANSLATIONS.heroPill[lang]}
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-8 leading-[1.3] tracking-tighter max-w-4xl mx-auto">
            {TRANSLATIONS.heroTitleVet[lang]} <span className="text-[#d5af34]">{TRANSLATIONS.heroTitleLab[lang]}</span> <br/>
            {TRANSLATIONS.heroTitleTrust[lang]}
          </h1>
          <p className="text-sm md:text-base lg:text-lg text-slate-300 mb-12 max-w-5xl mx-auto leading-relaxed font-light">
            {TRANSLATIONS.heroIntroLine1[lang]}<br/>
            {TRANSLATIONS.heroIntroLine2[lang]}
          </p>
          <div className="flex flex-wrap gap-3 sm:gap-4 justify-center">
            <Link to="/services" className="bg-[#d5af34] hover:bg-white hover:scale-105 text-white hover:text-[#1a3f71] px-6 py-2.5 rounded-lg font-black text-sm transition-all flex items-center gap-2 shadow-xl">
              {TRANSLATIONS.ourServices[lang]} <ChevronRight size={16} />
            </Link>
            <Link to="/innovation" className="bg-white/10 hover:bg-white/20 hover:scale-105 backdrop-blur-md text-white border-2 border-white/30 px-6 py-2.5 rounded-lg font-black text-sm transition-all">
              {TRANSLATIONS.innovation[lang]}
            </Link>
          </div>
        </div>
      </section>

      {/* Species Focus Section */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-xs font-black text-[#d5af34] uppercase tracking-[0.3em] mb-4">{TRANSLATIONS.homeSpeciesBy[lang]}</h2>
            <h3 className="text-2xl md:text-3xl font-black text-[#1a3f71] uppercase tracking-tighter">{TRANSLATIONS.homeSpeciesTitle[lang]}</h3>
            <p className="text-slate-600 text-base max-w-2xl mx-auto mt-4 font-light">{TRANSLATIONS.homeSpeciesSub[lang]}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: TRANSLATIONS.homeCompanionAnimal[lang], img: '/a-high-quality-realistic-photograph-of-a-calm-blac.jpeg', desc: TRANSLATIONS.homeCompanionDesc[lang] },
              { title: TRANSLATIONS.homeEquine[lang], img: '/a-realistic-professional-photograph-of-a-calm-hors.jpeg', desc: TRANSLATIONS.homeEquineDesc[lang] },
              { title: TRANSLATIONS.homeLivestock[lang], img: '/a-realistic-professional-photograph-of-a-calm-cow- (2).jpeg', desc: TRANSLATIONS.homeLivestockDesc[lang] }
            ].map((species, i) => (
              <div key={i} className="group relative h-[280px] sm:h-[350px] lg:h-[400px] rounded-[15px] overflow-hidden shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                <img src={species.img} alt={species.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a3f71] via-transparent to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a3f71]/95 via-[#1a3f71]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-10 pt-4 sm:pt-6 pb-4 text-white flex flex-col justify-end">
                  <p className="text-sm text-slate-300 font-light leading-relaxed mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 order-first">
                    {species.desc}
                  </p>
                  <Link to="/services" className="inline-flex items-center gap-2 text-[#d5af34] hover:text-white font-black text-xs uppercase tracking-widest transition-colors group/link mb-3">
                    {TRANSLATIONS.viewLabTests[lang]} <ChevronRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                  <h4 className="text-xl font-black uppercase text-white">{species.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Innovation Section (Zoetis POC Style) */}
      <section className="bg-slate-50 py-12 sm:py-20 lg:py-32 border-y border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12 sm:gap-16 lg:gap-24">
          <div className="flex-1 relative w-full">
            <div className="absolute -left-10 sm:-left-20 -top-10 sm:-top-20 w-48 sm:w-80 h-48 sm:h-80 bg-[#d5af34]/10 rounded-full blur-3xl"></div>
            <div className="relative z-10 w-full aspect-[4/3] min-h-[280px] sm:min-h-[340px] rounded-[15px] overflow-hidden">
              <img 
                src="/a-high-quality-realistic-photograph-of-a-veterinar.jpeg" 
                alt="Veterinary laboratory equipment" 
                className="w-full h-full object-cover object-center hover:scale-[1.02] transition-transform duration-700"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-[#1a3f71] p-8 rounded-[15px] text-white border-2 border-white z-20 hidden md:block hover:bg-[#d5af34] transition-colors duration-500 group">
              <Database size={40} className="text-[#d5af34] mb-4 group-hover:text-white transition-colors" />
              <p className="text-xl font-black uppercase">{TRANSLATIONS.homeResults[lang]}</p>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest group-hover:text-[#1a3f71] transition-colors">{TRANSLATIONS.homeInYourHands[lang]}</p>
            </div>
          </div>
          <div className="flex-1">
            <h2 className="text-xs font-black text-[#d5af34] uppercase tracking-[0.3em] mb-6">{TRANSLATIONS.homeHowWeDeliver[lang]}</h2>
            <h3 className="text-2xl md:text-3xl font-black text-[#1a3f71] mb-8 leading-tight uppercase tracking-tighter">
              {TRANSLATIONS.homeInClinicRef[lang]}
            </h3>
            <p className="text-base text-slate-600 mb-10 font-light leading-relaxed">
              {TRANSLATIONS.homeInClinicPara[lang]}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              <div className="flex items-center gap-4 group cursor-default">
                <div className="w-12 h-12 rounded-[15px] bg-white shadow-md flex items-center justify-center text-[#1a3f71] group-hover:bg-[#1a3f71] group-hover:text-white transition-all">
                  <Zap size={20} />
                </div>
                <span className="font-bold text-sm uppercase tracking-widest text-[#1a3f71]">{TRANSLATIONS.homeRoutineStat[lang]}</span>
              </div>
              <div className="flex items-center gap-4 group cursor-default">
                <div className="w-12 h-12 rounded-[15px] bg-white shadow-md flex items-center justify-center text-[#1a3f71] group-hover:bg-[#1a3f71] group-hover:text-white transition-all">
                  <ShieldCheck size={20} />
                </div>
                <span className="font-bold text-xs uppercase tracking-widest text-[#1a3f71]">{TRANSLATIONS.homeClinicianReports[lang]}</span>
              </div>
            </div>
            <Link to="/innovation" className="bg-[#1a3f71] text-white px-10 py-4 rounded-[15px] font-black text-sm uppercase tracking-widest hover:bg-[#d5af34] hover:scale-105 transition-all inline-block shadow-lg">
              {TRANSLATIONS.homeSeeLabOptions[lang]}
            </Link>
          </div>
        </div>
      </section>

      {/* Digital / Virtual Lab Promo */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#1a3f71] rounded-[15px] p-6 sm:p-10 lg:p-24 text-white flex flex-col lg:flex-row items-center gap-10 sm:gap-16 lg:gap-20 relative overflow-hidden group/lab">
            <div className="flex-1 relative z-10">
              <h2 className="text-2xl lg:text-3xl font-black mb-8 uppercase tracking-tighter">
                {TRANSLATIONS.homeSecondOpinions[lang]}
              </h2>
              <p className="text-base text-slate-300 mb-10 font-light leading-relaxed">
                {TRANSLATIONS.homeSecondOpinionsPara[lang]}
              </p>
              <Link to="/virtual-lab" className="inline-flex items-center gap-3 bg-[#d5af34] text-white hover:text-[#1a3f71] px-10 py-4 rounded-[15px] font-black uppercase text-sm tracking-widest hover:bg-white hover:scale-105 transition-all shadow-xl">
                {TRANSLATIONS.homeVirtualLabSubmit[lang]} <ChevronRight size={18} />
              </Link>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-3 sm:gap-4 relative z-10 w-full max-w-sm mx-auto lg:mx-0">
              {[
                { val: '2hr', label: TRANSLATIONS.homeStatReview[lang] },
                { val: '4K', label: TRANSLATIONS.homeStatSlides[lang] },
                { val: '24/7', label: TRANSLATIONS.homeStatDropoff[lang] },
                { val: 'Live', label: TRANSLATIONS.homeStatPathRead[lang] }
              ].map((stat, idx) => (
                <div key={idx} className="bg-white p-5 rounded-[15px] border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all cursor-default group/stat shadow-sm">
                  <p className="text-xl font-black text-[#1a3f71] mb-1 group-hover/stat:scale-110 transition-transform">{stat.val}</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-600 transition-colors">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Learning Hub Preview */}
      <section className="py-12 sm:py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-xs font-black text-[#d5af34] uppercase tracking-[0.3em] mb-4">{TRANSLATIONS.homeSupportingVets[lang]}</h2>
              <h3 className="text-2xl md:text-3xl font-black text-[#1a3f71] uppercase tracking-tighter">{TRANSLATIONS.homeGuidesEdu[lang]}</h3>
            </div>
            <Link to="/learning-hub" className="text-[#1a3f71] font-black uppercase text-xs tracking-widest flex items-center gap-2 hover:text-[#d5af34] transition-all group/hub">
              {TRANSLATIONS.learningHub[lang]} <ChevronRight size={18} className="group-hover/hub:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
             <div className="bg-white p-6 rounded-[15px] border border-slate-100 flex gap-4 items-center shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
                <div className="w-14 h-14 bg-blue-50 rounded-[15px] flex items-center justify-center text-[#1a3f71] group-hover:bg-[#d5af34] transition-colors shrink-0">
                  <GraduationCap size={28} />
                </div>
                <div>
                  <h4 className="text-base font-black text-[#1a3f71] uppercase mb-1">{TRANSLATIONS.homeLabResultWebinars[lang]}</h4>
                  <p className="text-slate-500 font-light text-xs mb-2">{TRANSLATIONS.homeLabResultWebinarsPara[lang]}</p>
                  <Link to="/learning-hub" className="text-[#d5af34] font-bold text-[10px] uppercase tracking-widest hover:text-[#1a3f71] transition-colors flex items-center gap-1 group/btn">
                    {TRANSLATIONS.homeRegisterWebinars[lang]} <ChevronRight size={10} className="group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
             </div>
             <div className="bg-white p-6 rounded-[15px] border border-slate-100 flex gap-4 items-center shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
                <div className="w-14 h-14 bg-blue-50 rounded-[15px] flex items-center justify-center text-[#1a3f71] group-hover:bg-[#d5af34] transition-colors shrink-0">
                  <Stethoscope size={28} />
                </div>
                <div>
                  <h4 className="text-base font-black text-[#1a3f71] uppercase mb-1">{TRANSLATIONS.homeSampleGuides[lang]}</h4>
                  <p className="text-slate-500 font-light text-xs mb-2">{TRANSLATIONS.homeSampleGuidesPara[lang]}</p>
                  <Link to="/learning-hub" className="text-[#d5af34] font-bold text-[10px] uppercase tracking-widest hover:text-[#1a3f71] transition-colors flex items-center gap-1 group/btn">
                    {TRANSLATIONS.homeDownloadGuides[lang]} <ChevronRight size={10} className="group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Original Feature / consulting Section - Repurposed as Stats */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10 sm:gap-16">
            <div className="text-center lg:text-left">
              <h2 className="text-2xl md:text-3xl font-black text-[#1a3f71] mb-6 leading-tight uppercase tracking-tighter">{TRANSLATIONS.homeWhyVets[lang]} <br/><span className="text-[#d5af34]">{TRANSLATIONS.homeOurLab[lang]}</span></h2>
              <p className="text-slate-600 text-sm max-w-md font-light mb-6">{TRANSLATIONS.homeWhyVetsPara[lang]}</p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-12 mt-6">
                <div className="flex items-center gap-3 group">
                  <ShieldCheck size={40} className="text-[#d5af34] group-hover:scale-110 transition-transform" />
                  <span className="font-black text-[#1a3f71] uppercase tracking-tighter text-base group-hover:text-[#d5af34] transition-colors">{TRANSLATIONS.homeAccreditedLab[lang]}</span>
                </div>
              </div>
            </div>
            <div className="h-px w-full lg:w-px lg:h-32 bg-slate-100"></div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-12 lg:gap-16 text-center">
              <div className="group">
                <p className="text-3xl font-black text-[#1a3f71] group-hover:scale-110 transition-transform">15+</p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2 group-hover:text-[#d5af34] transition-colors">{TRANSLATIONS.homePathologistsScientists[lang]}</p>
              </div>
              <div className="group">
                <p className="text-3xl font-black text-[#1a3f71] group-hover:scale-110 transition-transform">24/7</p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2 group-hover:text-[#d5af34] transition-colors">{TRANSLATIONS.homeSampleReception[lang]}</p>
              </div>
              <div className="group">
                <p className="text-3xl font-black text-[#1a3f71] group-hover:scale-110 transition-transform">Kaz</p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2 group-hover:text-[#d5af34] transition-colors">{TRANSLATIONS.homeNationwideCoverage[lang]}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
