import React, { useState, useMemo, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ChevronRight, ExternalLink, FilePlus, Lightbulb } from 'lucide-react';
import { LanguageContext } from '../App';
import { TRANSLATIONS } from '../constants';
import { useData } from '../context/DataContext';
import type { SourceFilter, VetLabStatus, GlobalType } from '../config/publicationsConfig';

const STATUS_OPTIONS_VETLAB: VetLabStatus[] = ['Done', 'Ongoing'];
const TYPE_OPTIONS_GLOBAL: GlobalType[] = [
  'Clinical Study',
  'Diagnostic Innovation',
  'Laboratory Techniques',
];

const PublicationsPage = () => {
  const { lang } = useContext(LanguageContext);
  const { vetlabProjects, globalArticles } = useData();
  const navigate = useNavigate();
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('vetlab');
  const [statusTypeFilter, setStatusTypeFilter] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [displayCount, setDisplayCount] = useState(8);

  const statusOptions =
    sourceFilter === 'vetlab'
      ? STATUS_OPTIONS_VETLAB
      : TYPE_OPTIONS_GLOBAL;

  const filteredVetLab = useMemo(() => {
    return vetlabProjects.filter((p) => {
      const matchesStatus =
        !statusTypeFilter || p.status === statusTypeFilter;
      const title = (TRANSLATIONS as Record<string, Record<string, string>>)[p.titleKey]?.[lang] ?? '';
      const brief = (TRANSLATIONS as Record<string, Record<string, string>>)[p.briefKey]?.[lang] ?? '';
      const matchesSearch =
        !searchQuery.trim() ||
        title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        brief.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [vetlabProjects, sourceFilter, statusTypeFilter, searchQuery, lang]);

  const filteredGlobal = useMemo(() => {
    return globalArticles.filter((a) => {
      const matchesType =
        !statusTypeFilter || (a.type && a.type === statusTypeFilter);
      const title = (TRANSLATIONS as Record<string, Record<string, string>>)[a.titleKey]?.[lang] ?? '';
      const summary = (TRANSLATIONS as Record<string, Record<string, string>>)[a.summaryKey]?.[lang] ?? '';
      const tagTexts = (a.tagKeys || []).map((tk) => (TRANSLATIONS as Record<string, Record<string, string>>)[tk]?.[lang] ?? '').join(' ');
      const matchesSearch =
        !searchQuery.trim() ||
        title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.authors.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tagTexts.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesType && matchesSearch;
    });
  }, [globalArticles, sourceFilter, statusTypeFilter, searchQuery, lang]);

  const showVetLab = sourceFilter === 'vetlab';
  const items = showVetLab ? filteredVetLab : filteredGlobal;
  const displayedItems = items.slice(0, displayCount);
  const hasMore = items.length > displayCount;

  const getStatusLabel = (s: string) => {
    if (s === 'Done') return TRANSLATIONS.done[lang];
    if (s === 'Ongoing') return TRANSLATIONS.ongoing[lang];
    if (s === 'Clinical Study') return TRANSLATIONS.clinicalStudy[lang];
    if (s === 'Diagnostic Innovation') return TRANSLATIONS.diagnosticInnovation[lang];
    if (s === 'Laboratory Techniques') return TRANSLATIONS.labTechniques[lang];
    return s;
  };

  return (
    <div className="bg-[#f4f7fa] min-h-screen py-8 animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex mb-5 text-xs text-slate-500" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2">
            <li>
              <Link to="/" className="hover:text-[#d5af34] transition-colors">
                {TRANSLATIONS.home[lang]}
              </Link>
            </li>
            <li>
              <ChevronRight size={14} className="text-[#d5af34]" />
            </li>
            <li className="font-semibold text-slate-800">
              {TRANSLATIONS.publicationsResearch[lang]}
            </li>
          </ol>
        </nav>

        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-xl md:text-2xl font-semibold text-[#1a3f71] mb-2 tracking-tight">
              {TRANSLATIONS.publicationsResearch[lang]}
            </h1>
            <p className="text-sm text-slate-600 max-w-2xl font-light">
              {TRANSLATIONS.publicationsSub[lang]}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            {showVetLab && (
              <button
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-1.5 bg-[#1a3f71] hover:bg-[#d5af34] text-white hover:text-[#1a3f71] font-semibold px-4 py-2 rounded-lg text-xs transition-all"
              >
                <FilePlus size={16} />
                {TRANSLATIONS.submitResearchProposal[lang]}
              </button>
            )}
            {!showVetLab && (
              <button
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-1.5 bg-white border border-[#1a3f71] text-[#1a3f71] hover:bg-[#1a3f71] hover:text-white font-semibold px-4 py-2 rounded-lg text-xs transition-all"
              >
                <Lightbulb size={16} />
                {TRANSLATIONS.addResearchSuggestion[lang]}
              </button>
            )}
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white p-4 rounded-lg shadow-sm mb-6 border border-slate-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className="text-xs font-medium text-slate-500 block mb-1">
                {TRANSLATIONS.source[lang]}
              </label>
              <select
                value={sourceFilter}
                onChange={(e) => {
                  setSourceFilter(e.target.value as SourceFilter);
                  setStatusTypeFilter('');
                }}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-md text-sm text-slate-700 outline-none focus:ring-2 focus:ring-[#d5af34] focus:border-[#d5af34] transition-all"
              >
                <option value="vetlab">{TRANSLATIONS.vetlabProjects[lang]}</option>
                <option value="global">{TRANSLATIONS.globalResearch[lang]}</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-slate-500 block mb-1">
                {TRANSLATIONS.statusType[lang]}
              </label>
              <select
                value={statusTypeFilter}
                onChange={(e) => setStatusTypeFilter(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-md text-sm text-slate-700 outline-none focus:ring-2 focus:ring-[#d5af34] focus:border-[#d5af34] transition-all"
              >
                <option value="">{TRANSLATIONS.select[lang]}</option>
                {statusOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {getStatusLabel(opt)}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2 lg:col-span-1 lg:col-start-4">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest block mb-1.5">
                &nbsp;
              </label>
              <div className="relative">
                <Search
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#d5af34]"
                  size={16}
                />
                <input
                  type="text"
                  placeholder={TRANSLATIONS.searchPublications[lang]}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-md text-sm text-slate-700 outline-none focus:ring-2 focus:ring-[#d5af34] focus:border-[#d5af34] transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Cards Grid */}
        {displayedItems.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
              {showVetLab &&
                displayedItems.map((project) => (
                  <article
                    key={project.id}
                    className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow transition-all duration-300 flex flex-col border border-slate-200 group"
                  >
                    <Link
                      to={`/publications/project/${project.id}`}
                      className="block aspect-[16/9] w-full overflow-hidden bg-slate-100 shrink-0"
                    >
                      <img
                        src={project.imageUrl}
                        alt=""
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </Link>
                    <div className="p-4 flex-grow flex flex-col min-h-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="bg-[#1a3f71] text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest">
                          {TRANSLATIONS.vetlabBadge[lang]}
                        </span>
                        <span
                          className={`text-xs font-bold px-2.5 py-1 rounded-full shrink-0 ${
                            project.status === 'Done'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {project.status === 'Done'
                            ? TRANSLATIONS.done[lang]
                            : TRANSLATIONS.ongoing[lang]}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 font-bold mb-1">
                        {project.year}
                      </p>
                      <h2 className="text-sm font-semibold text-[#1a3f71] mb-2 group-hover:text-[#d5af34] transition-colors line-clamp-2 leading-tight">
                        <Link to={`/publications/project/${project.id}`} className="hover:text-[#d5af34] transition-colors">
                          {TRANSLATIONS[project.titleKey as keyof typeof TRANSLATIONS]?.[lang] ?? project.titleKey}
                        </Link>
                      </h2>
                      <p className="text-slate-600 text-xs mb-3 line-clamp-3 leading-relaxed font-light flex-grow">
                        {TRANSLATIONS[project.briefKey as keyof typeof TRANSLATIONS]?.[lang] ?? project.briefKey}
                      </p>
                      <Link
                        to={`/publications/project/${project.id}`}
                        className="inline-flex items-center gap-1.5 text-[#1a3f71] hover:text-[#d5af34] font-semibold text-xs transition-colors mt-auto"
                      >
                        {TRANSLATIONS.viewDetails[lang]}
                        <ChevronRight size={14} />
                      </Link>
                    </div>
                  </article>
                ))}

              {!showVetLab &&
                displayedItems.map((article) => (
                  <article
                    key={article.id}
                    className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow transition-all duration-300 flex flex-col border border-slate-200 group"
                  >
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block aspect-[16/9] w-full overflow-hidden bg-slate-100 shrink-0"
                    >
                      <img
                        src={article.imageUrl}
                        alt=""
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </a>
                    <div className="p-4 flex-grow flex flex-col min-h-0">
                      <p className="text-xs text-slate-400 font-bold mb-1">
                        {article.authors}, {article.year}
                      </p>
                      <p className="text-xs text-slate-500 mb-2">
                        {TRANSLATIONS[article.journalKey as keyof typeof TRANSLATIONS]?.[lang] ?? article.journalKey}
                      </p>
                      <h2 className="text-sm font-semibold text-[#1a3f71] mb-2 group-hover:text-[#d5af34] transition-colors line-clamp-2 leading-tight">
                        <a
                          href={article.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#d5af34] transition-colors"
                        >
                          {TRANSLATIONS[article.titleKey as keyof typeof TRANSLATIONS]?.[lang] ?? article.titleKey}
                        </a>
                      </h2>
                      <p className="text-slate-600 text-xs mb-3 line-clamp-3 leading-relaxed font-light flex-grow">
                        {TRANSLATIONS[article.summaryKey as keyof typeof TRANSLATIONS]?.[lang] ?? article.summaryKey}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {article.tagKeys.map((tagKey) => (
                          <span
                            key={tagKey}
                            className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 text-slate-600 rounded"
                          >
                            {TRANSLATIONS[tagKey as keyof typeof TRANSLATIONS]?.[lang] ?? tagKey}
                          </span>
                        ))}
                      </div>
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#1a3f71] hover:text-[#d5af34] font-semibold text-xs transition-colors mt-auto"
                      >
                        {TRANSLATIONS.readFullArticle[lang]}
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </article>
                ))}
            </div>

            {hasMore && (
              <div className="mt-8 flex justify-center">
                <button
                  onClick={() => setDisplayCount((c) => c + 6)}
                  className="px-6 py-2 bg-white border border-[#1a3f71] text-[#1a3f71] hover:bg-[#1a3f71] hover:text-white font-semibold rounded-lg text-sm transition-all"
                >
                  {TRANSLATIONS.loadMore[lang]}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg shadow-inner border border-slate-200">
            <Search size={32} className="mx-auto text-slate-300 mb-3" />
            <h3 className="text-base font-semibold text-[#1a3f71]">
              {TRANSLATIONS.noPublicationsFound[lang]}
            </h3>
            <p className="text-slate-500 mt-1 text-sm">
              {TRANSLATIONS.tryAdjustingFilters[lang]}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PublicationsPage;
