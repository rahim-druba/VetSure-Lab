
import React, { useState, createContext, useContext, useEffect, lazy, Suspense } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { Menu, X, MapPin, ChevronDown, Globe } from 'lucide-react';
import { NAV_ITEMS, TRANSLATIONS } from './constants';
import { NavItem, Language } from './types';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ChatProvider } from './context/ChatContext';
import { DataProvider } from './context/DataContext';
import { SubmissionsProvider } from './context/SubmissionsContext';
import { NotificationsProvider } from './context/NotificationsContext';
import { BookmarksProvider } from './context/BookmarksContext';
import ProfileDropdown from './components/dashboard/ProfileDropdown';
import DashboardLayout from './components/dashboard/DashboardLayout';
import ChatbotWrapper from './components/ChatbotWrapper';

import PageLoader from './components/PageLoader';

// Lazy-load pages for code splitting (shows PageLoader during route transitions)
const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const MeetTheTeam = lazy(() => import('./pages/MeetTheTeam'));
const AccreditationPage = lazy(() => import('./pages/AccreditationPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const VirtualLabPage = lazy(() => import('./pages/VirtualLabPage'));
const InnovationPage = lazy(() => import('./pages/InnovationPage'));
const LearningHubPage = lazy(() => import('./pages/LearningHubPage'));
const NewsPage = lazy(() => import('./pages/NewsPage'));
const ArticlePage = lazy(() => import('./pages/ArticlePage'));
const ResourcesPage = lazy(() => import('./pages/ResourcesPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const OrderSuppliesPage = lazy(() => import('./pages/OrderSuppliesPage'));
const CourierInfoPage = lazy(() => import('./pages/CourierInfoPage'));
const LocationsPage = lazy(() => import('./pages/LocationsPage'));
const CareersPage = lazy(() => import('./pages/CareersPage'));
const HandbookPage = lazy(() => import('./pages/HandbookPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const PriceListRequestPage = lazy(() => import('./pages/PriceListRequestPage'));
const ApplicationSubmissionPage = lazy(() => import('./pages/ApplicationSubmissionPage'));
const VetDirectoryPage = lazy(() => import('./pages/VetDirectoryPage'));
const PublicationsPage = lazy(() => import('./pages/PublicationsPage'));
const PublicationProjectPage = lazy(() => import('./pages/PublicationProjectPage'));
const DashboardPage = lazy(() => import('./pages/dashboard/DashboardPage'));
const MySubmissionsPage = lazy(() => import('./pages/dashboard/MySubmissionsPage'));
const FormInboxPage = lazy(() => import('./pages/dashboard/FormInboxPage'));
const InvoicesPage = lazy(() => import('./pages/dashboard/InvoicesPage'));
const NotificationsPage = lazy(() => import('./pages/dashboard/NotificationsPage'));
const AccountSettingsPage = lazy(() => import('./pages/dashboard/AccountSettingsPage'));

export const LanguageContext = createContext<{ lang: Language; setLang: (l: Language) => void }>({
  lang: 'KK',
  setLang: () => {}
});

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const LanguageSwitcher = () => {
  const { lang, setLang } = useContext(LanguageContext);
  const [isOpen, setIsOpen] = useState(false);

  const languages: { code: Language; label: string }[] = [
    { code: 'EN', label: 'English' },
    { code: 'KK', label: 'Қазақша' },
    { code: 'RU', label: 'Русский' }
  ];

  return (
    <div className="relative" onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
      <button className="flex items-center gap-1.5 px-2 py-2 text-sm font-bold text-[#1a3f71] hover:text-[#d5af34] transition-colors border-l border-slate-200">
        <Globe size={14} />
        {lang}
        <ChevronDown size={12} className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      
      {isOpen && (
        <div className="absolute right-0 top-full w-28 bg-white shadow-xl rounded-lg py-1 z-50 border border-slate-100">
          {languages.map((l) => (
            <button
              key={l.code}
              onClick={() => {
                setLang(l.code);
                setIsOpen(false);
              }}
              className={`w-full text-left px-3 py-1.5 text-xs font-bold transition-colors ${
                lang === l.code ? 'text-[#d5af34] bg-slate-50' : 'text-slate-600 hover:bg-[#1a3f71] hover:text-white'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const NavDropdown: React.FC<{ item: NavItem }> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { lang } = useContext(LanguageContext);
  const location = useLocation();

  return (
    <div className="relative group" onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
      <Link
        to={item.path}
        className={`${
          location.pathname === item.path
            ? 'text-[#1a3f71] border-b-2 border-[#d5af34]'
            : 'text-slate-600 hover:text-[#1a3f71]'
        } font-bold transition-colors duration-200 py-4 flex items-center gap-1 uppercase text-xs xl:text-sm tracking-tight whitespace-nowrap`}
      >
        {item.label[lang]}
        {item.children && <ChevronDown size={12} className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />}
      </Link>
      
      {item.children && isOpen && (
        <div className="absolute left-0 mt-0 w-56 bg-white shadow-2xl border-t-4 border-[#d5af34] rounded-b-lg py-2 z-50">
          {item.children.map((child) => (
            <Link
              key={child.path}
              to={child.path}
              className="block px-5 py-2.5 text-sm font-semibold text-[#1a3f71] hover:bg-[#f4f7fa] transition-all"
            >
              {child.label[lang]}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isLoggedIn } = useAuth();
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedMobileItem, setExpandedMobileItem] = useState<string | null>(null);
  const { lang, setLang } = useContext(LanguageContext);
  const { isLoggedIn } = useAuth();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-slate-100">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center pr-4">
            <Link to="/" className="flex items-center group">
              <span className="text-lg xl:text-xl font-black text-[#1a3f71] tracking-tighter whitespace-nowrap">VetSure<span className="text-[#d5af34] ml-1"> Lab</span></span>
            </Link>
          </div>
          
          <div className="hidden lg:flex items-center flex-1 justify-end space-x-3 xl:space-x-6">
            <div className="flex items-center space-x-3 xl:space-x-5">
              {NAV_ITEMS.map((item) => (
                <NavDropdown key={item.path} item={item} />
              ))}
              <Link 
                to="/locations" 
                className="text-slate-600 hover:text-[#1a3f71] font-bold uppercase text-xs xl:text-sm tracking-tight whitespace-nowrap"
              >
                {TRANSLATIONS.findALab[lang]}
              </Link>
            </div>
            
            <div className="flex items-center gap-2 xl:gap-4 pl-2 xl:pl-4 border-l border-slate-100">
              <LanguageSwitcher />
              {isLoggedIn ? (
                <ProfileDropdown />
              ) : (
                <Link to="/login" className="bg-[#1a3f71] hover:bg-[#d5af34] text-white px-4 xl:px-6 py-2 rounded font-black text-xs xl:text-sm uppercase tracking-wider transition-all whitespace-nowrap">
                  {TRANSLATIONS.portalLogin[lang]}
                </Link>
              )}
            </div>
          </div>

          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={() => setLang(lang === 'EN' ? 'KK' : lang === 'KK' ? 'RU' : 'EN')}
              className="p-2 text-xs font-black text-[#1a3f71] bg-slate-50 rounded border border-slate-200"
            >
              {lang}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-md text-[#1a3f71] hover:bg-slate-50 focus:outline-none"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 max-h-[90vh] overflow-y-auto">
          <div className="px-4 pt-6 pb-12 space-y-2">
            {isLoggedIn ? (
              <Link to="/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="bg-[#1a3f71] text-white p-4 rounded-lg flex items-center justify-center gap-2 font-bold text-sm mb-4">
                {TRANSLATIONS.dashboard[lang]}
              </Link>
            ) : (
              <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="bg-[#1a3f71] text-white p-4 rounded-lg flex items-center justify-center gap-2 font-bold text-sm mb-4">
                {TRANSLATIONS.portalLogin[lang]}
              </Link>
            )}
            <Link to="/locations" onClick={() => setIsMobileMenuOpen(false)} className="block py-3 text-base font-black text-[#1a3f71] uppercase tracking-tight">
              {TRANSLATIONS.findALab[lang]}
            </Link>
            {NAV_ITEMS.map((item) => (
              <div key={item.path} className="border-b border-slate-50 last:border-0 pb-2">
                <div className="flex justify-between items-center py-3">
                  <Link
                    to={item.path}
                    onClick={() => !item.children && setIsMobileMenuOpen(false)}
                    className="text-base font-black text-[#1a3f71] uppercase tracking-tight"
                  >
                    {item.label[lang]}
                  </Link>
                  {item.children && (
                    <button 
                      onClick={() => setExpandedMobileItem(expandedMobileItem === item.label[lang] ? null : item.label[lang])}
                      className="p-3 bg-slate-50 rounded-lg"
                    >
                      <ChevronDown className={`transition-transform duration-300 ${expandedMobileItem === item.label[lang] ? 'rotate-180' : ''}`} size={20} />
                    </button>
                  )}
                </div>
                {item.children && expandedMobileItem === item.label[lang] && (
                  <div className="bg-slate-50 rounded-[15px] p-4 space-y-4 mt-1 ml-4 border-l-4 border-[#d5af34]">
                    {item.children.map(child => (
                      <Link
                        key={child.path}
                        to={child.path}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block text-[#1a3f71] font-bold hover:text-[#d5af34] transition-colors"
                      >
                        {child.label[lang]}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

const Footer = () => {
  const { lang } = useContext(LanguageContext);
  return (
    <footer className="bg-[#1a3f71] text-white pt-12 sm:pt-16 lg:pt-20 pb-8 sm:pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 lg:gap-8">
        <div className="space-y-8">
          <h3 className="text-2xl font-black tracking-tighter">VetSure<span className="text-[#d5af34] ml-1"> Lab</span></h3>
          <p className="text-slate-200 text-sm leading-relaxed max-w-xs font-light">
            {lang === 'EN' ? 'Providing specialized veterinary pathology services throughout Kazakhstan.' : lang === 'KK' ? 'Қазақстан бойынша ветеринарлық патология қызметтерін ұсыну.' : 'Предоставление специализированных услуг ветеринарной патологии по всему Казахстану.'}
          </p>
        </div>

        <div className="space-y-6">
          <h4 className="font-bold text-sm text-[#d5af34] uppercase tracking-[0.2em]">{TRANSLATIONS.aboutUs[lang]}</h4>
          <ul className="space-y-3">
            <li className="flex items-center gap-2"><span className="text-[#d5af34] font-bold">›</span><Link to="/about" className="text-white hover:text-[#d5af34] transition-colors text-sm">{TRANSLATIONS.history[lang]}</Link></li>
            <li className="flex items-center gap-2"><span className="text-[#d5af34] font-bold">›</span><Link to="/team" className="text-white hover:text-[#d5af34] transition-colors text-sm">{TRANSLATIONS.team[lang]}</Link></li>
            <li className="flex items-center gap-2"><span className="text-[#d5af34] font-bold">›</span><Link to="/accreditation" className="text-white hover:text-[#d5af34] transition-colors text-sm">{TRANSLATIONS.accreditation[lang]}</Link></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="font-bold text-sm text-[#d5af34] uppercase tracking-[0.2em]">{TRANSLATIONS.resources[lang]}</h4>
          <ul className="space-y-3">
            <li className="flex items-center gap-2"><span className="text-[#d5af34] font-bold">›</span><Link to="/resources" className="text-white hover:text-[#d5af34] transition-colors text-sm">{TRANSLATIONS.submissionForms[lang]}</Link></li>
            <li className="flex items-center gap-2"><span className="text-[#d5af34] font-bold">›</span><Link to="/handbook" className="text-white hover:text-[#d5af34] transition-colors text-sm">{TRANSLATIONS.technicalHandbook[lang]}</Link></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="font-bold text-sm text-[#d5af34] uppercase tracking-[0.2em]">{TRANSLATIONS.contact[lang]}</h4>
          <div className="space-y-4">
            <div className="flex gap-3 items-start">
              <MapPin size={18} className="text-[#d5af34] flex-shrink-0 mt-1" />
              <p className="text-slate-100 text-sm font-light">Almaty, Dostyk Ave 105, Kazakhstan</p>
            </div>
            <Link to="/locations" className="bg-[#d5af34] text-white px-6 py-2.5 rounded font-black uppercase text-xs tracking-widest hover:bg-white hover:text-[#1a3f71] transition-all inline-block">
              {TRANSLATIONS.findALab[lang]}
            </Link>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs font-black uppercase tracking-[0.2em] text-slate-400 gap-6 sm:gap-8 text-center md:text-left">
        <p>&copy; {new Date().getFullYear()} VetSure Lab. All rights reserved.</p>
        <div className="flex gap-8 text-[#d5af34]">
          <Link to="/contact" className="hover:text-white transition-colors">{TRANSLATIONS.privacyPolicy[lang]}</Link>
          <Link to="/contact" className="hover:text-white transition-colors">{TRANSLATIONS.termsOfTrade[lang]}</Link>
        </div>
      </div>
    </footer>
  );
};

const LANG_STORAGE_KEY = 'vetlab-lang';

const App = () => {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const stored = localStorage.getItem(LANG_STORAGE_KEY);
      if (stored === 'EN' || stored === 'KK' || stored === 'RU') return stored;
    } catch (_) {}
    return 'KK';
  });
  const setLang = (l: Language) => {
    setLangState(l);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, l);
    } catch (_) {}
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      <AuthProvider>
        <ChatProvider>
        <DataProvider>
        <SubmissionsProvider>
          <NotificationsProvider>
            <BookmarksProvider>
              <Router>
                <ScrollToTop />
                <div className="min-h-screen flex flex-col font-['Inter'] selection:bg-[#d5af34]/30 antialiased bg-[#f4f7fa] overflow-x-hidden w-full max-w-[100vw]">
                  <Header />
                  <main className="flex-grow flex flex-col min-h-0 min-w-0 w-full">
                    <Suspense fallback={<PageLoader />}>
                    <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/team" element={<MeetTheTeam />} />
              <Route path="/accreditation" element={<AccreditationPage />} />
              <Route path="/careers" element={<CareersPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/virtual-lab" element={<VirtualLabPage />} />
              <Route path="/innovation" element={<InnovationPage />} />
              <Route path="/learning-hub" element={<LearningHubPage />} />
              <Route path="/news" element={<NewsPage />} />
              <Route path="/news/:slug" element={<ArticlePage />} />
              <Route path="/resources" element={<ResourcesPage />} />
              <Route path="/handbook" element={<HandbookPage />} />
              <Route path="/locations" element={<LocationsPage />} />
              <Route path="/order-supplies" element={<OrderSuppliesPage />} />
              <Route path="/courier-info" element={<CourierInfoPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/price-list-request" element={<PriceListRequestPage />} />
              <Route path="/application-submit" element={<ApplicationSubmissionPage />} />
              <Route path="/vet-directory" element={<VetDirectoryPage />} />
              <Route path="/publications" element={<PublicationsPage />} />
              <Route path="/publications/project/:id" element={<PublicationProjectPage />} />
              <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
                <Route index element={<DashboardPage />} />
                <Route path="submissions" element={<MySubmissionsPage />} />
                <Route path="form-inbox" element={<FormInboxPage />} />
                <Route path="invoices" element={<InvoicesPage />} />
                <Route path="notifications" element={<NotificationsPage />} />
                <Route path="settings" element={<AccountSettingsPage />} />
              </Route>
              <Route path="*" element={<div className="p-8 sm:p-16 lg:p-32 text-center text-[#1a3f71] text-base sm:text-xl font-black uppercase tracking-widest">404 - Not Found</div>} />
            </Routes>
                    </Suspense>
                  </main>
                  <Footer />
                  <ChatbotWrapper />
                </div>
              </Router>
            </BookmarksProvider>
          </NotificationsProvider>
        </SubmissionsProvider>
        </DataProvider>
        </ChatProvider>
      </AuthProvider>
    </LanguageContext.Provider>
  );
};

export default App;
