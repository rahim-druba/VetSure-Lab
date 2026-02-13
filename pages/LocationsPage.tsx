
import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { TRANSLATIONS } from '../constants';
import { useData } from '../context/DataContext';
import { LanguageContext } from '../App';
import { LAB_INFO } from '../config/applicationConfig';
import { sendChatMessage } from '../lib/chatApi';
import { MapPin, Phone, Clock, ExternalLink, Search, Mail, Globe, Send, Loader2, Bot } from 'lucide-react';

const LAB_PLACEHOLDER_IMAGES = [
  '/a-modern-veterinary-diagnostic-laboratory-represen.jpeg',
  '/a-modern-high-tech-renal-clinic-in-kazakhstan-show.jpeg',
  '/a-state-of-the-art-veterinary-histology-laboratory.jpeg',
];

const LocationsPage = () => {
  const { lang } = useContext(LanguageContext);
  const { labLocations, registeredVets, vetDirectory, testsWithPrices, testPackages } = useData();
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const labContext = `You are a helpful AI assistant for VetSure Lab. The user is on the Laboratory Locations page.

LAB LOCATIONS (where users can drop samples or get service):
${labLocations.map((l) => `- ${l.city}: ${l.address}, Phone: ${l.phone}, Type: ${l.typeKey}`).join('\n')}

REGISTERED VETS / DOCTORS (partners who submit samples - include city, practice, phone):
${registeredVets.slice(0, 12).map((v) => `- Dr. ${v.name}, ${v.practice}, ${v.city}, ${v.address}, Phone: ${v.phone}`).join('\n')}

VET DIRECTORY (profiles with specialties):
${vetDirectory.slice(0, 8).map((v) => `- ${v.name}, ${v.practice}, ${v.city}, Specialty: ${v.specialty}, Rating: ${v.rating}`).join('\n')}

When asked for "nearest lab" or "find lab in [city]", list the relevant lab locations and nearby vets from the data above. Include doctor names, locations. Answer in the user's language.`;

  const handleAskAI = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = query.trim();
    if (!text) return;
    setError(null);
    setAiResponse(null);
    setLoading(true);
    const prompt =
      lang === 'EN'
        ? `Recommend the nearest and most affordable VetSure Lab for ${text}. Include full details: address, phone, type, and any tips.`
        : lang === 'KK'
          ? `${text} үшін ең жақын және үнемді VetSure Lab зертханасын ұсыныңыз. Мекенжай, телефон, түрі мен кеңестерді қосыңыз.`
          : `Рекомендуйте ближайшую и доступную VetSure Lab для ${text}. Укажите адрес, телефон, тип и советы.`;
    const result = await sendChatMessage([{ role: 'user', content: prompt }], labContext);
    setLoading(false);
    if ('error' in result) {
      setError(result.error);
    } else {
      setAiResponse(result.content);
    }
  };

  const searchPlaceholder =
    lang === 'EN' ? 'Ask for lab recommendations (e.g. Almaty, Astana, Shymkent)...' : lang === 'KK' ? 'Зертхана ұсыныстарын сұраңыз (мысалы: Алматы, Астана, Шымкент)...' : 'Запросите рекомендации лабораторий (например: Алматы, Астана, Шымкент)...';

  return (
    <div className="bg-slate-50 min-h-screen py-8 sm:py-10 lg:py-12 animate-in fade-in duration-500">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-xl md:text-2xl font-black text-[#1a3f71] mb-2">{TRANSLATIONS.locationsPageTitle[lang]}</h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            {TRANSLATIONS.locationsPageSub[lang]}
          </p>
          <form onSubmit={handleAskAI} className="mt-4 flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#d5af34] shrink-0" size={22} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full pl-12 pr-4 py-3 bg-white border border-[#1a3f71]/20 rounded-lg text-[#1a3f71] placeholder-slate-400 focus:ring-2 focus:ring-[#d5af34]/40 focus:border-[#d5af34] outline-none transition-all"
              />
            </div>
            <button type="submit" className="bg-[#1a3f71] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#d5af34] transition-all flex items-center gap-2 shrink-0">
              <Send size={18} />
              {lang === 'EN' ? 'Ask AI' : lang === 'KK' ? 'AI сұрау' : 'Спросить AI'}
            </button>
          </form>
        </div>

        <p className="text-slate-500 text-sm mb-4">
          {lang === 'EN' ? 'Type a city or question and click "Ask AI" for personalized lab recommendations.' : lang === 'KK' ? 'Қаланы немесе сұрақты енгізіп "AI сұрау" батырмасын басыңыз.' : 'Введите город или вопрос и нажмите «Спросить AI» для рекомендаций.'}
        </p>

        {/* AI recommendation result - displayed below the input */}
        {(loading || aiResponse || error) && (
          <div className="mb-8 p-5 bg-white rounded-lg shadow-sm border border-slate-200">
            {loading && (
              <div className="flex items-center gap-3 text-[#1a3f71]">
                <Loader2 size={24} className="animate-spin shrink-0" />
                <span className="text-sm font-medium">{lang === 'EN' ? 'Finding recommendations...' : lang === 'KK' ? 'Ұсыныстар ізделуде...' : 'Поиск рекомендаций...'}</span>
              </div>
            )}
            {error && (
              <p className="text-red-600 text-sm">{error}</p>
            )}
            {aiResponse && !loading && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-[#1a3f71] font-bold text-sm">
                  <Bot size={18} className="text-[#d5af34] shrink-0" />
                  {lang === 'EN' ? 'AI Recommendations' : lang === 'KK' ? 'AI ұсыныстары' : 'Рекомендации AI'}
                </div>
                <div className="text-slate-600 text-sm leading-relaxed whitespace-pre-wrap">{aiResponse}</div>
              </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {labLocations.map((lab, index) => (
            <div key={lab.city} className="bg-white rounded-[15px] p-5 shadow-sm border border-slate-100 flex flex-col md:flex-row gap-5 hover:shadow-lg transition-all group">
              <div className="flex-grow">
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <span className="bg-[#d5af34]/10 text-[#1a3f71] font-bold text-xs uppercase px-2.5 py-0.5 rounded-full">
                    {TRANSLATIONS[lab.typeKey][lang]}
                  </span>
                  {(lab as { costTier?: number }).costTier === 1 && (
                    <span className="bg-green-100 text-green-800 font-bold text-xs uppercase px-2.5 py-0.5 rounded-full">
                      {lang === 'EN' ? 'Most affordable' : lang === 'KK' ? 'Ең үнемді' : 'Самый доступный'}
                    </span>
                  )}
                </div>
                <h2 className="text-lg font-black text-[#1a3f71] mb-4">{lab.city}</h2>
                <div className="space-y-2.5 text-slate-600 text-sm">
                  <div className="flex gap-2">
                    <MapPin className="text-[#d5af34] flex-shrink-0 mt-0.5" size={16} />
                    <p className="font-medium">{lab.address}</p>
                  </div>
                  <div className="flex gap-2">
                    <Phone className="text-[#d5af34] flex-shrink-0 mt-0.5" size={16} />
                    <p className="font-bold text-base">{lab.phone}</p>
                  </div>
                  <div className="flex gap-2">
                    <Clock className="text-[#d5af34] flex-shrink-0 mt-0.5" size={16} />
                    <p className="text-xs">{TRANSLATIONS.receptionHours[lang]}</p>
                  </div>
                  <div className="flex gap-2">
                    <Mail className="text-[#d5af34] flex-shrink-0 mt-0.5" size={16} />
                    <a href={`mailto:${LAB_INFO.email}`} className="text-sm font-medium text-slate-600 hover:text-[#1a3f71]">{LAB_INFO.email}</a>
                  </div>
                  <div className="flex gap-2">
                    <Globe className="text-[#d5af34] flex-shrink-0 mt-0.5" size={16} />
                    <a href={`https://${LAB_INFO.website}`} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-slate-600 hover:text-[#1a3f71]">{LAB_INFO.website}</a>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${lab.address}, ${lab.city}, Kazakhstan`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#1a3f71] text-white px-4 py-1.5 rounded text-sm font-bold hover:bg-[#d5af34] transition-colors flex items-center gap-1.5"
                  >
                    {TRANSLATIONS.viewMap[lang]} <ExternalLink size={12} />
                  </a>
                  <a href={`tel:${lab.phone.replace(/\s/g, '')}`} className="border border-slate-200 text-[#1a3f71] px-4 py-1.5 rounded text-sm font-bold hover:bg-slate-50 transition-colors">
                    {TRANSLATIONS.callLab[lang]}
                  </a>
                </div>
              </div>
              <div className="w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36 shrink-0 bg-slate-100 rounded-lg overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                <img 
                  src={LAB_PLACEHOLDER_IMAGES[index] ?? lab.image} 
                  alt={`${lab.city} ${TRANSLATIONS.laboratory[lang]}`} 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-[#1a3f71] rounded-[15px] p-6 text-white flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="text-center lg:text-left">
            <h2 className="text-base font-black mb-1">{TRANSLATIONS.sampleDropoff[lang]}</h2>
            <p className="text-slate-300 text-sm">{TRANSLATIONS.sampleDropoffPara[lang]}</p>
          </div>
          <Link to="/courier-info" className="bg-[#d5af34] hover:bg-white hover:text-[#1a3f71] text-white px-6 py-2.5 rounded-lg font-bold transition-all text-sm shadow-md">
            {TRANSLATIONS.courierLogisticsInfo[lang]}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LocationsPage;
