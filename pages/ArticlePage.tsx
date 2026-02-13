import React, { useContext } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Calendar, ChevronLeft, Share2, Printer, Tag } from 'lucide-react';
import { TRANSLATIONS, getCategoryLabel } from '../constants';
import { useData } from '../context/DataContext';
import { LanguageContext } from '../App';

const ArticlePage = () => {
  const { lang } = useContext(LanguageContext);
  const { slug } = useParams<{ slug: string }>();
  const { vetlabNews } = useData();
  const article = vetlabNews.find(a => a.slug === slug);

  if (!article) {
    return <Navigate to="/news" />;
  }

  const title = TRANSLATIONS[article.titleKey as keyof typeof TRANSLATIONS][lang];
  const summary = TRANSLATIONS[article.summaryKey as keyof typeof TRANSLATIONS][lang];
  const content = TRANSLATIONS[article.contentKey as keyof typeof TRANSLATIONS][lang];
  const categoryLabel = getCategoryLabel(article.categoryKey, lang);

  return (
    <div className="bg-white min-h-screen animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Hero Header */}
      <div className="relative min-h-[280px] sm:min-h-[350px] lg:min-h-[400px]">
        <img 
          src={article.image} 
          alt={title} 
          className="w-full h-full object-cover brightness-[0.4]" 
        />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 w-full text-white text-left">
            <Link to="/news" className="inline-flex items-center gap-2 text-[#d5af34] font-bold text-sm mb-6 hover:text-white hover:-translate-x-1 transition-all group">
              <ChevronLeft size={16} className="group-hover:scale-125 transition-transform" /> BACK TO NEWS
            </Link>
            <div className="flex items-center gap-4 mb-4">
              <span className="bg-[#d5af34] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
                {categoryLabel}
              </span>
              <span className="flex items-center gap-1 text-slate-300 text-sm">
                <Calendar size={14} /> {article.date}
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold leading-tight uppercase tracking-tighter">
              {title}
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Main Content */}
          <div className="lg:w-2/3">
            <div className="prose prose-lg prose-slate max-w-none text-slate-700 leading-relaxed font-light">
              <p className="text-xl text-slate-900 font-medium mb-8 border-l-4 border-[#d5af34] pl-6">
                {summary}
              </p>
              
              {content.split('\n\n').map((para, i) => (
                <p key={i} className="mb-6 whitespace-pre-line">
                  {para}
                </p>
              ))}

              <div className="mt-12 p-8 bg-slate-50 rounded-[15px] border border-slate-100 hover:shadow-xl transition-all duration-300">
                <h3 className="text-xl font-bold text-[#1a3f71] mb-4 uppercase">Technical Resources</h3>
                <p className="text-sm text-slate-600 mb-6 font-light leading-relaxed">
                  Additional documentation and submission forms related to this update are available in our professional resource center.
                </p>
                <Link to="/resources" className="bg-[#1a3f71] text-white px-6 py-2 rounded-md font-bold text-sm hover:bg-[#d5af34] hover:scale-105 transition-all inline-block uppercase">
                  Download Submission Guides
                </Link>
              </div>
            </div>

            {/* Sharing / Actions */}
            <div className="mt-12 pt-8 border-t border-slate-100 flex flex-wrap gap-4 items-center justify-between">
              <div className="flex gap-4">
                <button className="flex items-center gap-2 text-slate-500 hover:text-[#d5af34] hover:scale-110 text-sm font-bold transition-all">
                  <Share2 size={18} /> SHARE
                </button>
                <button className="flex items-center gap-2 text-slate-500 hover:text-[#d5af34] hover:scale-110 text-sm font-bold transition-all">
                  <Printer size={18} /> PRINT
                </button>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Tag size={16} /> 
                <span className="hover:text-[#d5af34] transition-colors cursor-pointer">Diagnostics</span>, 
                <span className="hover:text-[#d5af34] transition-colors cursor-pointer">Veterinary News</span>, 
                <span className="hover:text-[#d5af34] transition-colors cursor-pointer">{categoryLabel}</span>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:w-1/3 space-y-12">
            {/* Newsletter Widget */}
            <div className="bg-[#1a3f71] text-white p-8 rounded-[15px] shadow-lg border-b-4 border-[#d5af34] hover:shadow-2xl transition-all duration-500">
              <h3 className="text-xl font-bold mb-4 uppercase">Stay Informed</h3>
              <p className="text-slate-300 text-sm mb-6 leading-relaxed font-light">
                Receive the latest pathology updates and technical bulletins directly to your inbox.
              </p>
              <form className="space-y-4">
                <input 
                  type="email" 
                  placeholder="Your professional email" 
                  className="w-full bg-[#1a3f71]/80 border border-white/10 rounded-md px-4 py-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-[#d5af34] outline-none transition-all"
                />
                <button className="w-full bg-[#d5af34] hover:bg-white hover:text-[#1a3f71] hover:scale-[1.02] text-white font-bold py-3 rounded-md transition-all uppercase tracking-widest text-sm shadow-md">
                  SUBSCRIBE NOW
                </button>
              </form>
            </div>

            {/* Related Articles */}
            <div>
              <h3 className="text-xl font-bold text-[#1a3f71] mb-6 pb-2 border-b-2 border-[#d5af34] inline-block uppercase">Related News</h3>
              <div className="space-y-6">
                {vetlabNews.filter(a => a.id !== article.id).slice(0, 3).map(related => (
                  <Link to={`/news/${related.slug}`} key={related.id} className="group block p-2 hover:bg-slate-50 rounded-[15px] transition-all">
                    <span className="text-[#d5af34] text-xs font-bold uppercase tracking-widest mb-1 block group-hover:translate-x-1 transition-transform">
                      {getCategoryLabel(related.categoryKey, lang)}
                    </span>
                    <h4 className="font-bold text-slate-800 group-hover:text-[#d5af34] transition-colors leading-tight uppercase text-sm">
                      {TRANSLATIONS[related.titleKey as keyof typeof TRANSLATIONS][lang]}
                    </h4>
                    <span className="text-xs text-slate-400 mt-2 block font-medium">{related.date}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact Widget */}
            <div className="bg-slate-50 p-8 rounded-[15px] border border-slate-200 hover:border-[#d5af34] transition-colors duration-500">
              <h3 className="text-xl font-bold text-[#1a3f71] mb-4 uppercase">Need Clarification?</h3>
              <p className="text-sm text-slate-600 mb-6 font-light leading-relaxed">
                Our clinical pathology team is available to discuss specific case results or diagnostic protocols.
              </p>
              <div className="space-y-2">
                <a href="tel:0800838728" className="text-[#d5af34] font-bold block hover:text-[#1a3f71] hover:translate-x-1 transition-all">0800 VETPATH</a>
                <a href="mailto:info@vetpath.co.nz" className="text-[#d5af34] font-bold block hover:text-[#1a3f71] hover:translate-x-1 transition-all">info@vetpath.co.nz</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticlePage;
