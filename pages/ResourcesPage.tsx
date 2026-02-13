
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { TRANSLATIONS } from '../constants';
import { useData } from '../context/DataContext';
import { Download, FileText, Info, ShieldAlert } from 'lucide-react';
import { LanguageContext } from '../App';
import { downloadResourcePdf } from '../utils/downloadResourcePdf';

const getDownloadFilename = (titleKey: string) => {
  const title = (TRANSLATIONS as Record<string, Record<string, string>>)[titleKey]?.['EN'] ?? titleKey;
  const safe = title.replace(/[^a-zA-Z0-9\s-]/g, '').replace(/\s+/g, '-');
  return `VetSureLab-${safe}.pdf`;
};

const ResourcesPage = () => {
  const { lang } = useContext(LanguageContext);
  const { resources } = useData();

  const handleDownload = (item: { titleKey: string; descriptionKey: string }) => {
    const title = (TRANSLATIONS as Record<string, Record<string, string>>)[item.titleKey]?.[lang] ?? item.titleKey;
    const desc = (TRANSLATIONS as Record<string, Record<string, string>>)[item.descriptionKey]?.[lang] ?? item.descriptionKey;
    downloadResourcePdf(title, desc, getDownloadFilename(item.titleKey));
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8 animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-xl md:text-2xl font-semibold text-[#1a3f71] mb-2">{TRANSLATIONS.resources[lang]}</h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            {lang === 'EN' ? 'Access essential submission forms, sampling guides, and price lists for your veterinary practice.' : lang === 'KK' ? 'Ветеринариялық практикаңыз үшін қажетті жіберу формаларына, сынама алу нұсқаулықтарына және прайс-парақтарға қол жеткізіңіз.' : 'Получите доступ к основным формам подачи заявок, руководствам по отбору проб и прейскурантам для вашей ветеринарной практики.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Submission Forms */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-5 rounded-lg shadow-sm border border-slate-200">
              <h2 className="text-base font-semibold text-[#1a3f71] mb-4 flex items-center gap-2">
                <FileText className="text-[#d5af34]" /> {TRANSLATIONS.submissionForms[lang]}
              </h2>
              <div className="space-y-4">
                {resources.filter(r => r.category === 'Forms').map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleDownload(item)}
                    className="w-full flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors group cursor-pointer border border-slate-200 text-left"
                  >
                    <div className="flex gap-4 items-center">
                      <div className="bg-white p-2 rounded-lg text-red-500 shadow-sm">
                        <FileText size={18} />
                      </div>
                      <div>
                        <h4 className="font-bold text-[#1a3f71]">{TRANSLATIONS[item.titleKey as keyof typeof TRANSLATIONS][lang]}</h4>
                        <p className="text-sm text-slate-500">{TRANSLATIONS[item.descriptionKey as keyof typeof TRANSLATIONS][lang]}</p>
                      </div>
                    </div>
                    <Download className="text-slate-300 group-hover:text-[#d5af34] transition-colors shrink-0" size={20} />
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white p-5 rounded-lg shadow-sm border border-slate-200">
              <h2 className="text-base font-semibold text-[#1a3f71] mb-4 flex items-center gap-2">
                <Info className="text-[#d5af34]" /> {TRANSLATIONS.technicalGuides[lang]}
              </h2>
              <div className="space-y-4">
                {resources.filter(r => r.category === 'Guides').map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleDownload(item)}
                    className="w-full flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors group cursor-pointer border border-slate-200 text-left"
                  >
                    <div className="flex gap-4 items-center">
                      <div className="bg-white p-2 rounded-lg text-blue-500 shadow-sm">
                        <Info size={18} />
                      </div>
                      <div>
                        <h4 className="font-bold text-[#1a3f71]">{TRANSLATIONS[item.titleKey as keyof typeof TRANSLATIONS][lang]}</h4>
                        <p className="text-sm text-slate-500">{TRANSLATIONS[item.descriptionKey as keyof typeof TRANSLATIONS][lang]}</p>
                      </div>
                    </div>
                    <Download className="text-slate-300 group-hover:text-[#d5af34] transition-colors shrink-0" size={20} />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-[#1a3f71] text-white p-5 rounded-lg">
              <h3 className="text-base font-semibold mb-2">VetSure Lab {TRANSLATIONS.priceListRequest[lang]}</h3>
              <p className="text-slate-300 text-xs mb-4 leading-relaxed">
                {lang === 'EN' ? 'Our full 2024 price list is available to registered clinics.' : lang === 'KK' ? 'Біздің 2024 жылғы толық прайс-парағымыз тіркелген клиникалар үшін қолжетімді.' : 'Наш полный прейскурант на 2024 год доступен зарегистрированным клиникам.'}
              </p>
              <Link to="/price-list-request" className="block w-full bg-white hover:bg-[#d5af34] hover:text-white text-[#1a3f71] font-semibold py-2 rounded-md transition-colors text-xs text-center">
                {lang === 'EN' ? 'REQUEST ACCESS' : lang === 'KK' ? 'РҰҚСАТ СҰРАУ' : 'ЗАПРОСИТЬ ДОСТУП'}
              </Link>
            </div>

            <div className="bg-amber-50 p-5 rounded-lg border border-amber-100">
              <div className="flex items-center gap-2 text-amber-800 font-bold mb-4 uppercase text-xs tracking-widest">
                <ShieldAlert size={18} /> {lang === 'EN' ? 'Important Note' : lang === 'KK' ? 'Маңызды ескерту' : 'Важное примечание'}
              </div>
              <p className="text-sm text-amber-700 leading-relaxed font-medium">
                Ensure you are using the latest version of submission forms to avoid delays in processing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResourcesPage;
