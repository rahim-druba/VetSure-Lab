import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Download, Info, CheckCircle } from 'lucide-react';
import { LanguageContext } from '../App';
import { TRANSLATIONS } from '../constants';
import { downloadResourcePdf } from '../utils/downloadResourcePdf';

const HANDBOOK_CATEGORY_KEYS = [
  'handbookCategoryGeneral', 'handbookCategoryHematology', 'handbookCategoryBiochemistry',
  'handbookCategoryCytology', 'handbookCategoryHistology', 'handbookCategoryMicrobiology', 'handbookCategoryLogistics'
] as const;

const HandbookPage = () => {
  const { lang } = useContext(LanguageContext);
  const [activeCategory, setActiveCategory] = useState<(typeof HANDBOOK_CATEGORY_KEYS)[number]>('handbookCategoryGeneral');

  const handleDownloadCard = (title: string, para: string) => {
    downloadResourcePdf(title, para, `VetSureLab-${title.replace(/\s+/g, '-')}.pdf`);
  };

  const handleDownloadHandbook = () => {
    downloadResourcePdf(
      TRANSLATIONS.handbookDownloadTitle[lang],
      TRANSLATIONS.handbookDownloadSub[lang],
      'VetSureLab-Complete-Handbook.pdf'
    );
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8 sm:py-12 lg:py-16 animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-[#1a3f71] mb-4">{TRANSLATIONS.handbookPageTitle[lang]}</h1>
            <p className="text-base text-slate-600 max-w-2xl">
              {TRANSLATIONS.handbookPageSub[lang]}
            </p>
          </div>
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder={TRANSLATIONS.searchHandbookPlaceholder[lang]} 
              className="w-full pl-10 pr-4 py-2 sm:py-3 rounded-[15px] border-none shadow-sm focus:ring-2 focus:ring-[#d5af34] transition-all text-sm sm:text-base"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
          <aside className="lg:col-span-1 order-2 lg:order-1">
            <div className="bg-white p-4 sm:p-6 rounded-[15px] shadow-sm border border-slate-100 lg:sticky lg:top-24">
              <h3 className="font-bold text-[#1a3f71] mb-4 flex items-center gap-2"><Filter size={16}/> {TRANSLATIONS.handbookCategories[lang]}</h3>
              <nav className="space-y-1">
                {HANDBOOK_CATEGORY_KEYS.map(key => (
                  <button
                    key={key}
                    onClick={() => setActiveCategory(key)}
                    className={`w-full text-left px-3 sm:px-4 py-2 rounded text-sm font-medium transition-all ${
                      activeCategory === key ? 'bg-[#1a3f71] text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-[#1a3f71]'
                    }`}
                  >
                    {TRANSLATIONS[key][lang]}
                  </button>
                ))}
              </nav>
              <Link to="/resources" className="block mt-4 text-center text-sm font-bold text-[#d5af34] hover:text-[#1a3f71]">
                {lang === 'EN' ? '→ All Resources' : lang === 'KK' ? '→ Барлық ресурстар' : '→ Все ресурсы'}
              </Link>
            </div>
          </aside>

          <div className="lg:col-span-3 space-y-6 order-1 lg:order-2">
            <div className="bg-white rounded-[15px] overflow-hidden shadow-sm border border-slate-100">
              <div className="p-6 sm:p-8 border-b border-slate-50">
                <h2 className="text-lg sm:text-xl font-bold text-[#1a3f71] mb-4 flex items-center gap-2">
                  <Info className="text-[#d5af34] shrink-0" />
                  {activeCategory === 'handbookCategoryGeneral' ? TRANSLATIONS.handbookSampleIntegrity[lang] : TRANSLATIONS[activeCategory][lang]}
                </h2>
                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                  {activeCategory === 'handbookCategoryGeneral'
                    ? TRANSLATIONS.handbookSampleIntegrityPara[lang]
                    : (TRANSLATIONS as Record<string, Record<string, string>>)[`${activeCategory}Para`]?.[lang] ?? ''}
                </p>
              </div>
              <div className="p-6 sm:p-8 space-y-6">
                {activeCategory === 'handbookCategoryGeneral' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <button
                      type="button"
                      onClick={() => handleDownloadCard(TRANSLATIONS.handbookWholeBlood[lang], TRANSLATIONS.handbookWholeBloodPara[lang])}
                      className="p-4 sm:p-6 bg-slate-50 rounded-[15px] hover:bg-slate-100 hover:border-[#1a3f71]/30 border border-transparent transition-all text-left"
                    >
                      <h4 className="font-bold text-[#1a3f71] mb-2 flex items-center gap-2">
                        <CheckCircle size={16} className="text-[#d5af34] shrink-0" /> {TRANSLATIONS.handbookWholeBlood[lang]}
                      </h4>
                      <p className="text-sm text-slate-500">{TRANSLATIONS.handbookWholeBloodPara[lang]}</p>
                      <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#d5af34]">
                        <Download size={12} /> {lang === 'EN' ? 'Download PDF' : lang === 'KK' ? 'PDF жүктеу' : 'Скачать PDF'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadCard(TRANSLATIONS.handbookSerum[lang], TRANSLATIONS.handbookSerumPara[lang])}
                      className="p-4 sm:p-6 bg-slate-50 rounded-[15px] hover:bg-slate-100 hover:border-[#1a3f71]/30 border border-transparent transition-all text-left"
                    >
                      <h4 className="font-bold text-[#1a3f71] mb-2 flex items-center gap-2">
                        <CheckCircle size={16} className="text-[#d5af34] shrink-0" /> {TRANSLATIONS.handbookSerum[lang]}
                      </h4>
                      <p className="text-sm text-slate-500">{TRANSLATIONS.handbookSerumPara[lang]}</p>
                      <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#d5af34]">
                        <Download size={12} /> {lang === 'EN' ? 'Download PDF' : lang === 'KK' ? 'PDF жүктеу' : 'Скачать PDF'}
                      </span>
                    </button>
                  </div>
                ) : (
                  <div className="py-4">
                    <Link to="/resources" className="inline-flex items-center gap-2 text-[#1a3f71] font-bold hover:text-[#d5af34] transition-colors">
                      {lang === 'EN' ? 'View related guides and forms in Resources →' : lang === 'KK' ? 'Ресурстарда қатысты нұсқаулықтарды көру →' : 'Смотреть руководства в разделе Ресурсы →'}
                    </Link>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-[#1a3f71] rounded-[15px] p-6 sm:p-8 text-white flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-lg sm:text-xl font-bold mb-2">{TRANSLATIONS.handbookDownloadTitle[lang]}</h3>
                <p className="text-slate-300 text-sm">{TRANSLATIONS.handbookDownloadSub[lang]}</p>
              </div>
              <button
                onClick={handleDownloadHandbook}
                className="bg-[#d5af34] hover:bg-white hover:text-[#1a3f71] text-white px-6 sm:px-8 py-3 rounded-lg font-bold transition-all flex items-center justify-center gap-2 shrink-0"
              >
                {TRANSLATIONS.downloadPdf[lang]} <Download size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HandbookPage;
