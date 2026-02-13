
import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, MessageCircle, Droplets, Microscope, FlaskConical, Phone, X } from 'lucide-react';
import { TRANSLATIONS } from '../constants';
import { LanguageContext } from '../App';
import { useChat } from '../context/ChatContext';

const DEMO_SERVICE_MOCKS: Record<string, { turnaround: string; price: string }> = {
  cbc: { turnaround: '24–48h', price: '3,500–5,200 KZT' },
  biochem: { turnaround: '24–48h', price: '8,000–15,000 KZT' },
  endo: { turnaround: '48–72h', price: '12,000–25,000 KZT' },
  urinalysis: { turnaround: '24h', price: '2,500–4,000 KZT' },
  coag: { turnaround: '24–48h', price: '4,500–7,000 KZT' },
  histo: { turnaround: '3–5 days', price: '15,000–35,000 KZT' },
  cytology: { turnaround: '24–48h', price: '5,000–12,000 KZT' },
  ihc: { turnaround: '5–7 days', price: '25,000–50,000 KZT' },
  postmortem: { turnaround: '24–72h', price: 'Quote on request' },
  bonemarrow: { turnaround: '48–72h', price: '18,000–30,000 KZT' },
  aerobic: { turnaround: '3–5 days', price: '6,000–12,000 KZT' },
  mic: { turnaround: '5–7 days', price: '8,000–15,000 KZT' },
  mycology: { turnaround: '7–14 days', price: '10,000–20,000 KZT' },
  parasitology: { turnaround: '24–48h', price: '3,000–6,000 KZT' },
  specialist: { turnaround: '24h', price: 'Included with test' },
  hotline: { turnaround: 'Same day', price: 'Free for registered clinics' },
  complex: { turnaround: '24–48h', price: 'Case-based quote' },
  protocol: { turnaround: '1–2 weeks', price: 'Consultation fee applies' },
};

const ServiceCard = ({ icon, title, items, lang, onItemClick }: { icon: React.ReactNode; title: string; items: { demoKey: string; titleKey: string }[]; lang: string; onItemClick: (title: string, key: string) => void }) => (
  <div className="bg-white rounded-[15px] p-6 shadow-sm border border-slate-100 hover:shadow-lg transition-all group">
    <div className="flex items-start gap-4">
      <div className="shrink-0 p-2.5 bg-[#d5af34]/10 rounded-lg text-[#1a3f71]">{icon}</div>
      <div className="flex-grow">
        <h2 className="text-lg font-black text-[#1a3f71] mb-3">{title}</h2>
        <ul className="space-y-2 text-slate-600 text-sm">
          {items.map(({ demoKey, titleKey }) => (
            <li key={demoKey}>
              <button onClick={() => onItemClick((TRANSLATIONS as Record<string, Record<string, string>>)[titleKey]?.[lang] ?? titleKey, demoKey)} className="flex items-center gap-2 w-full text-left hover:text-[#1a3f71] hover:underline transition-colors">
                <span className="w-1.5 h-1.5 bg-[#d5af34] rounded-full shrink-0" /> {(TRANSLATIONS as Record<string, Record<string, string>>)[titleKey]?.[lang] ?? titleKey}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

const ServicesPage = () => {
  const { lang } = useContext(LanguageContext);
  const { openChatWithMessage } = useChat();
  const [demoModal, setDemoModal] = useState<{ title: string; key: string } | null>(null);

  return (
    <div className="min-h-screen animate-in fade-in duration-500">
      {/* Hero Section - matches Careers/Home style */}
      <section className="relative min-h-[280px] sm:min-h-[350px] lg:min-h-[400px] flex items-center overflow-hidden">
        <img
          src="/a-modern-veterinary-laboratory-interior-with-veter.jpeg"
          alt="Veterinary Diagnostic Laboratory"
          className="absolute inset-0 w-full h-full object-cover brightness-[0.35] object-center"
        />
        <div className="absolute inset-0 bg-[#1a3f71]/40" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white w-full text-left">
          <h1 className="text-2xl md:text-3xl font-black mb-4 uppercase tracking-tighter">
            {TRANSLATIONS.servicesPageTitle[lang]}
          </h1>
          <p className="text-lg md:text-xl text-slate-200 max-w-2xl font-light">
            {TRANSLATIONS.servicesPageSub[lang]}
          </p>
        </div>
      </section>

      <div className="bg-slate-50 py-8 sm:py-10 lg:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* AI prompt banner - clickable demo prompts */}
        <div className="mb-8">
          <div className="mt-4 p-4 bg-[#1a3f71]/5 border border-[#1a3f71]/20 rounded-lg flex items-center gap-3">
            <MessageCircle className="text-[#d5af34] shrink-0" size={24} />
            <div className="flex-1">
              <p className="text-sm font-bold text-[#1a3f71] mb-1">
                {lang === 'EN' && 'Ask AI:'}
                {lang === 'KK' && 'AI сұраңыз:'}
                {lang === 'RU' && 'Спросите AI:'}
                {lang === 'KK' && 'AI сұраңыз:'}
                {lang === 'RU' && 'Спросите AI:'}
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => openChatWithMessage('What tests do you offer for liver disease in dogs?')}
                  className="text-left px-3 py-1.5 rounded-lg bg-[#1a3f71]/10 hover:bg-[#1a3f71]/20 text-[#1a3f71] text-sm font-medium border border-[#1a3f71]/30 transition-colors"
                >
                  {lang === 'EN' && '"What tests do you offer for liver disease in dogs?"'}
                  {lang === 'KK' && '"Иттердегі бауыр ауруы үшін қандай тестер бар?"'}
                  {lang === 'RU' && '"Какие анализы для болезней печени у собак?"'}
                  {lang === 'KK' && '"Иттердегі бауыр ауруы үшін қандай тестер бар?"'}
                  {lang === 'RU' && '"Какие анализы для болезней печени у собак?"'}
                </button>
                <button
                  onClick={() => openChatWithMessage('How much for a CBC?')}
                  className="text-left px-3 py-1.5 rounded-lg bg-[#1a3f71]/10 hover:bg-[#1a3f71]/20 text-[#1a3f71] text-sm font-medium border border-[#1a3f71]/30 transition-colors"
                >
                  {lang === 'EN' && '"How much for a CBC?"'}
                  {lang === 'KK' && '"ОАК қанша тұрады?"'}
                  {lang === 'RU' && '"Сколько стоит ОАК?"'}
                  {lang === 'KK' && '"ОАК қанша тұрады?"'}
                  {lang === 'RU' && '"Сколько стоит ОАК?"'}
                </button>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                {lang === 'EN' && 'Click a prompt above to open chat, or use the icon in the bottom-right corner.'}
                {lang === 'KK' && 'Чатты ашу үшін жоғарыдағы сұрауды басыңыз немесе төменгі оң жақтағы белгіні пайдаланыңыз.'}
                {lang === 'RU' && 'Нажмите на вопрос выше, чтобы открыть чат, или используйте иконку в правом нижнем углу.'}
                {lang === 'KK' && 'Чатты ашу үшін жоғарыдағы сұрауды басыңыз.'}
                {lang === 'RU' && 'Нажмите на вопрос выше, чтобы открыть чат, или используйте иконку в правом нижнем углу.'}
              </p>
            </div>
          </div>
        </div>

        {/* Service categories - card grid like Locations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <ServiceCard icon={<Droplets size={28} />} title={TRANSLATIONS.clinicalPathology[lang]} items={[
            { demoKey: 'cbc', titleKey: 'servicesCbc' }, { demoKey: 'biochem', titleKey: 'servicesBiochem' },
            { demoKey: 'endo', titleKey: 'servicesEndo' }, { demoKey: 'urinalysis', titleKey: 'servicesUrinalysis' },
            { demoKey: 'coag', titleKey: 'servicesCoag' }
          ]} lang={lang} onItemClick={(title, key) => setDemoModal({ title, key })} />
          <ServiceCard icon={<Microscope size={28} />} title={TRANSLATIONS.anatomicPathology[lang]} items={[
            { demoKey: 'histo', titleKey: 'servicesHisto' }, { demoKey: 'cytology', titleKey: 'servicesCytology' },
            { demoKey: 'ihc', titleKey: 'servicesIhc' }, { demoKey: 'postmortem', titleKey: 'servicesPostMortem' },
            { demoKey: 'bonemarrow', titleKey: 'servicesBoneMarrow' }
          ]} lang={lang} onItemClick={(title, key) => setDemoModal({ title, key })} />
          <ServiceCard icon={<FlaskConical size={28} />} title={TRANSLATIONS.microbiology[lang]} items={[
            { demoKey: 'aerobic', titleKey: 'servicesAerobic' }, { demoKey: 'mic', titleKey: 'servicesMic' },
            { demoKey: 'mycology', titleKey: 'servicesMycology' }, { demoKey: 'parasitology', titleKey: 'servicesParasitology' }
          ]} lang={lang} onItemClick={(title, key) => setDemoModal({ title, key })} />
          <ServiceCard icon={<Phone size={28} />} title={TRANSLATIONS.consultation[lang]} items={[
            { demoKey: 'specialist', titleKey: 'servicesSpecialistInterp' }, { demoKey: 'hotline', titleKey: 'servicesHotline' },
            { demoKey: 'complex', titleKey: 'servicesComplexCase' }, { demoKey: 'protocol', titleKey: 'servicesProtocol' }
          ]} lang={lang} onItemClick={(title, key) => setDemoModal({ title, key })} />
        </div>

        {/* CTA - matches Locations style */}
        <div className="mt-8 space-y-6">
          <Link
            to="/application-submit"
            className="block w-full bg-[#1a3f71] hover:bg-[#0d2547] text-white rounded-[15px] p-5 flex items-center justify-between gap-4 transition-all shadow-md group"
          >
            <div>
              <h3 className="font-black text-lg uppercase tracking-tight">{TRANSLATIONS.submitApplication[lang]}</h3>
              <p className="text-slate-300 text-sm mt-1">
                {lang === 'EN' && 'Submit samples for hematology, biochemistry, cytology, and more.'}
                {lang === 'KK' && 'Гематология, биохимия, цитология және т.б. үшін үлгілерді жіберіңіз.'}
                {lang === 'RU' && 'Отправьте образцы на гематологию, биохимию, цитологию и др.'}
                {lang === 'KK' && 'Гематология, биохимия, цитология және т.б. үшін үлгілерді жіберіңіз.'}
                {lang === 'RU' && 'Отправьте образцы на гематологию, биохимию, цитологию и др.'}
              </p>
            </div>
            <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
          </Link>

          <div className="bg-[#1a3f71] rounded-[15px] p-6 text-white">
            <h3 className="text-base font-black mb-2">{TRANSLATIONS.customLabSolutions[lang]}</h3>
            <p className="text-sm text-slate-300 mb-4 leading-relaxed">
              {TRANSLATIONS.customLabSolutionsPara[lang]}
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#d5af34] hover:bg-white hover:text-[#1a3f71] text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-colors"
            >
              {TRANSLATIONS.contactTechnicalSupport[lang]} <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </div>
      </div>

      {/* Demo service modal */}
      {demoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40" onClick={() => setDemoModal(null)}>
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 border border-slate-200" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-black text-[#1a3f71] text-lg uppercase">{demoModal.title}</h3>
              <button onClick={() => setDemoModal(null)} className="p-1 hover:bg-slate-100 rounded"><X size={20} className="text-slate-500" /></button>
            </div>
            <div className="space-y-2 text-sm text-slate-600">
              <p><span className="font-semibold text-[#1a3f71]">{lang === 'EN' ? 'Demo turnaround:' : lang === 'KK' ? 'Демо мерзімі:' : 'Демо срок:'}</span> {DEMO_SERVICE_MOCKS[demoModal.key]?.turnaround ?? '24–48h'}</p>
              <p><span className="font-semibold text-[#1a3f71]">{lang === 'EN' ? 'Demo price range:' : lang === 'KK' ? 'Демо баға:' : 'Демо цена:'}</span> {DEMO_SERVICE_MOCKS[demoModal.key]?.price ?? '—'}</p>
            </div>
            <Link to="/application-submit" className="mt-4 block w-full bg-[#1a3f71] text-white text-center py-2.5 rounded-lg font-bold text-sm hover:bg-[#0d2547] transition-colors" onClick={() => setDemoModal(null)}>
              {lang === 'EN' ? 'Submit sample' : lang === 'KK' ? 'Үлгі жіберу' : 'Отправить образец'}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServicesPage;
