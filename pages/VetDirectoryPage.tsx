import React, { useState, useMemo, useContext } from 'react';
import { Link } from 'react-router-dom';
import { Search, ChevronDown, ChevronUp, Star, Mail, Phone, MapPin, Heart, ArrowLeft } from 'lucide-react';
import { LanguageContext } from '../App';
import { useBookmarks } from '../context/BookmarksContext';
import { TRANSLATIONS, getVetDisplayName } from '../constants';
import { getVetImageUrl } from '../config/vetDirectoryConfig';
import type { VetDirectoryProfile } from '../config/vetDirectoryConfig';
import { useData } from '../context/DataContext';

const VetCard: React.FC<{
  vet: VetDirectoryProfile;
  index: number;
  lang: 'EN' | 'KK' | 'RU';
  registeredVets: { name: string }[];
}> = ({ vet, index, lang, registeredVets }) => {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const [expanded, setExpanded] = useState(false);
  const [showReviewTooltip, setShowReviewTooltip] = useState(false);

  const isRegistered = registeredVets.some((v) => v.name === vet.name);
  const fullReviews = vet.reviews.map((r) => `${r.author}: "${r.text}" (${r.date})`).join('\n');

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow transition-all border border-slate-200 flex flex-col">
      <div className="flex flex-col sm:flex-row gap-3 p-4">
        <div className="shrink-0">
          <img
            src={getVetImageUrl(vet, index)}
            alt={vet.name}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover border border-slate-200"
            onError={(e) => {
              (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(vet.name)}&size=112&background=1a3f71&color=fff`;
            }}
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#1a3f71]">{getVetDisplayName(vet.id, lang) || vet.name}</h3>
            <button
              type="button"
              onClick={() => toggleBookmark(vet.id)}
              className={`p-2 rounded-lg transition-colors shrink-0 ${
                isBookmarked(vet.id)
                  ? 'text-red-500 bg-red-50'
                  : 'text-slate-400 hover:text-red-500 hover:bg-slate-50'
              }`}
              title={isBookmarked(vet.id) ? TRANSLATIONS.removeBookmark[lang] : TRANSLATIONS.bookmarkVet[lang]}
            >
              <Heart size={18} className={isBookmarked(vet.id) ? 'fill-current' : ''} />
            </button>
          </div>
          <p className="text-[#d5af34] font-semibold text-sm mb-2 uppercase">{vet.specialty}</p>
          <p className="text-xs text-slate-500 font-medium mb-2">{vet.degrees.join(', ')}</p>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="text-slate-600 font-bold">{vet.casesHandled.toLocaleString()} {TRANSLATIONS.cases[lang]}</span>
            <div
              className="flex items-center gap-0.5 cursor-help"
              onMouseEnter={() => setShowReviewTooltip(true)}
              onMouseLeave={() => setShowReviewTooltip(false)}
              title={fullReviews}
            >
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  size={16}
                  className={s <= Math.floor(vet.rating) ? 'text-[#d5af34] fill-[#d5af34]' : s - 0.5 <= vet.rating ? 'text-[#d5af34] fill-[#d5af34] opacity-70' : 'text-slate-300'}
                />
              ))}
              <span className="ml-1 font-bold text-slate-700">{vet.rating}</span>
            </div>
          </div>
          <div className="relative">
            {showReviewTooltip && (
              <div className="absolute left-0 top-full mt-1 z-30 w-72 max-w-[calc(100vw-2rem)] p-3 bg-[#1a3f71] text-white text-xs rounded-lg shadow-xl">
                <p className="font-bold mb-2">{TRANSLATIONS.reviews[lang]}</p>
                {vet.reviews.map((r, i) => (
                  <p key={i} className="mb-1.5 last:mb-0">
                    <span className="font-semibold">{r.author}:</span> {r.text}
                  </p>
                ))}
              </div>
            )}
          </div>
          <p className="text-xs text-slate-500 mt-2 line-clamp-2">{vet.reviews[0]?.text}</p>
          <div className="flex flex-wrap gap-2 mt-3">
            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              className="text-xs font-bold text-[#1a3f71] hover:text-[#d5af34] uppercase tracking-wider flex items-center gap-1"
            >
              {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              {expanded ? TRANSLATIONS.showLess[lang] : TRANSLATIONS.showMore[lang]}
            </button>
            {isRegistered && (
              <Link
                to="/application-submit"
                state={{ preselectedVet: vet }}
                className="text-xs font-bold text-[#d5af34] hover:text-[#1a3f71] uppercase tracking-wider"
              >
                {TRANSLATIONS.useThisVet[lang]}
              </Link>
            )}
          </div>
        </div>
      </div>
      {expanded && (
        <div className="border-t border-slate-100 bg-slate-50 p-4 space-y-3">
          <div>
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">{TRANSLATIONS.biography[lang]}</h4>
            <p className="text-sm text-slate-600 leading-relaxed">{vet.bio}</p>
          </div>
          <div>
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">{TRANSLATIONS.degreesCerts[lang]}</h4>
            <p className="text-sm text-slate-700 font-medium">{vet.degrees.join(', ')}</p>
          </div>
          <div>
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">{TRANSLATIONS.allReviews[lang]}</h4>
            <ul className="space-y-2">
              {vet.reviews.map((r, i) => (
                <li key={i} className="text-sm text-slate-600 flex flex-col">
                  <span className="font-bold text-slate-700">{r.author}</span>
                  <span className="italic">"{r.text}"</span>
                  <span className="text-xs text-slate-500">{r.date}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">{TRANSLATIONS.contactInfo[lang]}</h4>
            <div className="flex flex-wrap gap-4 text-sm">
              <a href={`mailto:${vet.email}`} className="flex items-center gap-2 text-[#1a3f71] hover:text-[#d5af34] font-medium">
                <Mail size={14} /> {vet.email}
              </a>
              <a href={`tel:${vet.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 text-[#1a3f71] hover:text-[#d5af34] font-medium">
                <Phone size={14} /> {vet.phone}
              </a>
              <span className="flex items-center gap-2 text-slate-600">
                <MapPin size={14} /> {vet.address}
              </span>
            </div>
          </div>
          {isRegistered && (
            <Link
              to="/application-submit"
              state={{ preselectedVet: vet }}
              className="inline-flex items-center gap-1.5 bg-[#1a3f71] hover:bg-[#d5af34] text-white px-4 py-2 rounded-md font-semibold text-xs transition-colors"
            >
              {TRANSLATIONS.useThisVetForm[lang]}
            </Link>
          )}
        </div>
      )}
    </div>
  );
};

const VetDirectoryPage = () => {
  const { lang } = useContext(LanguageContext);
  const { vetDirectory, registeredVets, specialties, citiesFromDirectory } = useData();
  const { bookmarkedVetIds } = useBookmarks();
  const [search, setSearch] = useState('');
  const [specialtyFilter, setSpecialtyFilter] = useState('');
  const [cityFilter, setCityFilter] = useState('');
  const [ratingMin, setRatingMin] = useState('');
  const [casesMin, setCasesMin] = useState('');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  const filteredVets = useMemo(() => {
    let list = [...vetDirectory].sort((a, b) => a.name.localeCompare(b.name));
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((v) => v.name.toLowerCase().includes(q) || v.specialty.toLowerCase().includes(q) || v.practice.toLowerCase().includes(q) || v.city.toLowerCase().includes(q));
    }
    if (specialtyFilter) list = list.filter((v) => v.specialty === specialtyFilter);
    if (cityFilter) list = list.filter((v) => v.city === cityFilter);
    if (ratingMin) {
      const r = parseFloat(ratingMin);
      if (!isNaN(r)) list = list.filter((v) => v.rating >= r);
    }
    if (casesMin) {
      const c = parseInt(casesMin, 10);
      if (!isNaN(c)) list = list.filter((v) => v.casesHandled >= c);
    }
    if (showFavoritesOnly) list = list.filter((v) => bookmarkedVetIds.has(v.id));
    return list;
  }, [vetDirectory, search, specialtyFilter, cityFilter, ratingMin, casesMin, showFavoritesOnly, bookmarkedVetIds]);

  return (
    <div className="bg-slate-50 min-h-screen py-8 sm:py-10 lg:py-12 animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/dashboard" className="inline-flex items-center gap-2 text-[#1a3f71] font-bold text-sm hover:text-[#d5af34] transition-colors mb-6">
          <ArrowLeft size={18} />
          {TRANSLATIONS.backToDashboard[lang]}
        </Link>
        <div className="text-center mb-8">
          <h1 className="text-xl md:text-2xl font-semibold text-[#1a3f71] mb-2">{TRANSLATIONS.vetDirectoryTitle[lang]}</h1>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto">
            {TRANSLATIONS.vetDirectorySub[lang]}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-4 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder={TRANSLATIONS.searchByNameSpecialty[lang]}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 outline-none focus:ring-2 focus:ring-[#d5af34]"
              />
            </div>
            <select
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 outline-none focus:ring-2 focus:ring-[#d5af34]"
            >
              <option value="">{TRANSLATIONS.allCities[lang]}</option>
              {citiesFromDirectory.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <select
              value={specialtyFilter}
              onChange={(e) => setSpecialtyFilter(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 outline-none focus:ring-2 focus:ring-[#d5af34]"
            >
              <option value="">{TRANSLATIONS.allSpecialties[lang]}</option>
              {specialties.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <select
              value={ratingMin}
              onChange={(e) => setRatingMin(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 outline-none focus:ring-2 focus:ring-[#d5af34]"
            >
              <option value="">{TRANSLATIONS.minRating[lang]}</option>
              {[4, 4.5, 4.8].map((r) => (
                <option key={r} value={r}>{r}+ {TRANSLATIONS.stars[lang]}</option>
              ))}
            </select>
            <select
              value={casesMin}
              onChange={(e) => setCasesMin(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 outline-none focus:ring-2 focus:ring-[#d5af34]"
            >
              <option value="">{TRANSLATIONS.minCases[lang]}</option>
              {[500, 800, 1000, 1500, 2000].map((c) => (
                <option key={c} value={c}>{c.toLocaleString()}+</option>
              ))}
            </select>
            <label className="flex items-center gap-2 cursor-pointer px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100">
              <input
                type="checkbox"
                checked={showFavoritesOnly}
                onChange={(e) => setShowFavoritesOnly(e.target.checked)}
                className="rounded border-slate-300 text-[#1a3f71] focus:ring-[#d5af34]"
              />
              <span className="text-sm font-medium text-slate-700">{TRANSLATIONS.favoriteVets[lang]}</span>
            </label>
          </div>
        </div>

        <p className="text-sm text-slate-500 mb-6">
          {filteredVets.length} {filteredVets.length !== 1 ? TRANSLATIONS.vetsFound[lang] : TRANSLATIONS.vetFound[lang]}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredVets.map((vet, idx) => (
            <VetCard key={vet.id} vet={vet} index={idx} lang={lang} registeredVets={registeredVets} />
          ))}
        </div>

        {filteredVets.length === 0 && (
          <div className="text-center py-16 text-slate-500 font-medium">
            {TRANSLATIONS.noVetsMatch[lang]}
          </div>
        )}

        <div className="mt-8 text-center">
          <Link to="/application-submit" className="inline-flex items-center gap-1.5 bg-[#1a3f71] hover:bg-[#d5af34] text-white px-6 py-2 rounded-lg font-semibold text-sm transition-colors">
            {TRANSLATIONS.backToApplication[lang]}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default VetDirectoryPage;
