import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, ChevronRight } from 'lucide-react';
import { NEWS_CATEGORY_KEYS, TRANSLATIONS, getCategoryLabel } from '../constants';
import { useData } from '../context/DataContext';
import { LanguageContext } from '../App';
import { NewsCategoryKey } from '../types';

const CATEGORY_OPTIONS: ('all' | NewsCategoryKey)[] = ['all', ...NEWS_CATEGORY_KEYS];

const NewsPage = () => {
  const { lang } = useContext(LanguageContext);
  const { vetlabNews } = useData();
  const [filter, setFilter] = useState<'all' | NewsCategoryKey>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArticles = vetlabNews.filter(article => {
    const matchesFilter = filter === 'all' || article.categoryKey === filter;
    const title = TRANSLATIONS[article.titleKey as keyof typeof TRANSLATIONS]?.[lang] ?? article.titleKey;
    const summary = TRANSLATIONS[article.summaryKey as keyof typeof TRANSLATIONS]?.[lang] ?? article.summaryKey;
    const matchesSearch = !searchQuery.trim() || 
      title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="bg-[#f4f7fa] min-h-screen py-8 animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <nav className="flex mb-5 text-xs text-slate-500" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2">
            <li><Link to="/" className="hover:text-[#d5af34] transition-colors">{TRANSLATIONS.home[lang]}</Link></li>
            <li><ChevronRight size={14} className="text-[#d5af34]" /></li>
            <li className="font-semibold text-slate-800">{TRANSLATIONS.news[lang]}</li>
          </ol>
        </nav>

        <div className="mb-6">
          <h1 className="text-xl md:text-2xl font-semibold text-[#1a3f71] mb-2">{TRANSLATIONS.newsPageTitle[lang]}</h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            {TRANSLATIONS.newsPageSub[lang]}
          </p>
        </div>

        {/* Filters and Search */}
        <div className="bg-white p-4 rounded-lg shadow-sm mb-6 flex flex-col md:flex-row gap-4 items-center justify-between border border-slate-200">
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {CATEGORY_OPTIONS.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  filter === cat 
                  ? 'bg-[#1a3f71] text-white shadow-sm' 
                  : 'bg-slate-50 text-slate-500 hover:bg-[#f4f7fa] hover:text-[#1a3f71]'
                }`}
              >
                {cat === 'all' ? TRANSLATIONS.newsCategoryAll[lang] : getCategoryLabel(cat, lang)}
              </button>
            ))}
          </div>
          
          <div className="relative w-full md:w-64">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#d5af34]" size={16} />
            <input
              type="text"
              placeholder={TRANSLATIONS.searchNewsPlaceholder[lang]}
              className="w-full pl-9 pr-3 py-2 rounded-md border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#d5af34]/30 focus:border-[#d5af34] transition-all bg-slate-50 text-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* News Grid */}
        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredArticles.map((article) => (
              <article key={article.id} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow transition-all group flex flex-col border border-slate-200">
                <div className="h-40 overflow-hidden relative">
                  <img 
                    src={article.image} 
                    alt={TRANSLATIONS[article.titleKey as keyof typeof TRANSLATIONS][lang]} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-[#1a3f71] text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wide">
                      {getCategoryLabel(article.categoryKey, lang)}
                    </span>
                  </div>
                </div>
                
                <div className="p-4 flex-grow flex flex-col">
                  <div className="flex items-center text-slate-400 text-xs mb-3 gap-2 font-bold">
                    <Calendar size={14} className="text-[#d5af34]" />
                    {article.date}
                  </div>
                  <h2 className="text-sm font-semibold text-[#1a3f71] mb-2 group-hover:text-[#d5af34] transition-colors line-clamp-2 leading-snug">
                    <Link to={`/news/${article.slug}`}>{TRANSLATIONS[article.titleKey as keyof typeof TRANSLATIONS][lang]}</Link>
                  </h2>
                  <p className="text-slate-600 text-xs mb-4 line-clamp-3 leading-relaxed font-light">
                    {TRANSLATIONS[article.summaryKey as keyof typeof TRANSLATIONS][lang]}
                  </p>
                  
                  <div className="mt-auto pt-4 border-t border-slate-100">
                    <Link 
                      to={`/news/${article.slug}`} 
                      className="text-[#1a3f71] hover:text-[#d5af34] font-semibold text-xs inline-flex items-center gap-1.5 group/btn transition-colors"
                    >
                      {TRANSLATIONS.readFullArticle[lang]} 
                        <ChevronRight size={14} className="transform group-hover/btn:translate-x-1 transition-transform text-[#d5af34]" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg shadow-inner border border-slate-200">
            <div className="text-[#d5af34] mb-3 flex justify-center">
              <Search size={32} />
            </div>
            <h3 className="text-base font-semibold text-[#1a3f71]">{TRANSLATIONS.noArticlesFound[lang]}</h3>
            <p className="text-slate-500 mt-2 font-light">{TRANSLATIONS.tryAdjustingFilters[lang]}</p>
          </div>
        )}

        {/* Pagination */}
        <div className="mt-10 flex justify-center">
          <nav className="flex items-center gap-2">
            <button className="p-1.5 rounded border border-slate-200 text-slate-300 cursor-not-allowed">
              <ChevronRight size={16} className="rotate-180" />
            </button>
            <button className="w-8 h-8 rounded bg-[#1a3f71] text-white text-sm font-semibold flex items-center justify-center">1</button>
            <button className="w-8 h-8 rounded border border-slate-200 text-[#1a3f71] hover:bg-[#d5af34] hover:text-[#1a3f71] text-sm font-medium flex items-center justify-center transition-all">2</button>
            <button className="w-8 h-8 rounded border border-slate-200 text-[#1a3f71] hover:bg-[#d5af34] hover:text-[#1a3f71] text-sm font-medium flex items-center justify-center transition-all">3</button>
            <span className="px-2 text-slate-400">...</span>
            <button className="p-1.5 rounded border border-slate-200 text-[#1a3f71] hover:bg-[#d5af34] hover:text-[#1a3f71] transition-all">
              <ChevronRight size={16} />
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default NewsPage;
