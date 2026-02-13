import React, { useState, useRef, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Search, Info, HelpCircle } from 'lucide-react';
import { LanguageContext } from '../../App';
import { useAuth } from '../../context/AuthContext';
import { TRANSLATIONS, TEST_LABEL_KEYS, getVetDisplayName } from '../../constants';
import { SAMPLE_TYPES, SPECIES, SEX_OPTIONS, REPRODUCTIVE_STATUS, URGENCY_OPTIONS, CITIES, computeInvoiceTotals, BUNDLE_DISCOUNT_PERCENT } from '../../config/applicationConfig';
import { useData } from '../../context/DataContext';
import type { ApplicationFormData } from '../../types/application';
import type { TestPackage } from '../../context/DataContext';

interface ApplicationFormProps {
  formData: ApplicationFormData;
  onChange: (data: ApplicationFormData) => void;
  onSubmit: (e: React.FormEvent) => void;
}

const inputClass = 'w-full bg-slate-50 border border-slate-100 rounded-lg px-3 py-2.5 text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-[#d5af34] transition-all';
const readOnlyInputClass = 'w-full bg-slate-100 border border-slate-200 rounded-lg px-3 py-2.5 text-sm font-bold text-slate-600 outline-none cursor-default';
const labelClass = 'text-xs font-black text-slate-400 uppercase tracking-widest';

const SearchableSelect: React.FC<{
  options: string[];
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  optional?: boolean;
  optionalLabel?: string; // e.g. "— Skip —"
  searchPlaceholder?: string;
  noMatchesText?: string;
  highlight?: boolean;
  className?: string;
}> = ({ options, value, onChange, placeholder, optional, optionalLabel = '— Skip —', searchPlaceholder = 'Search...', noMatchesText = 'No matches', highlight, className = '' }) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const ref = useRef<HTMLDivElement>(null);
  const filtered = query.trim()
    ? options.filter((o) => o.toLowerCase().includes(query.toLowerCase()))
    : options;

  useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('click', h);
    return () => document.removeEventListener('click', h);
  }, []);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <div
        onClick={() => setOpen(!open)}
        className={`w-full bg-slate-50 border rounded-lg px-3 py-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-[#d5af34] transition-all flex items-center justify-between cursor-pointer min-h-[42px] ${
          highlight && value ? 'border-[#d5af34] bg-[#d5af34]/5' : 'border-slate-100'
        }`}
      >
        <span className={value ? 'text-slate-700' : 'text-slate-400'}>{value || placeholder}</span>
        <ChevronDown size={16} className={`text-slate-500 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </div>
      {open && (
        <div className="absolute z-20 mt-1 w-full bg-white border border-slate-200 rounded-lg shadow-lg max-h-48 overflow-hidden">
          <div className="p-2 border-b border-slate-100 flex items-center gap-2">
            <Search size={14} className="text-slate-400 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className="flex-1 text-sm font-medium text-slate-700 outline-none"
            />
          </div>
          <div className="overflow-y-auto max-h-36">
            {optional && (
              <button
                type="button"
                onClick={() => { onChange(''); setOpen(false); setQuery(''); }}
                className="w-full text-left px-3 py-2 text-sm font-medium text-slate-500 hover:bg-slate-50"
              >
                {optionalLabel}
              </button>
            )}
            {filtered.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => { onChange(opt); setOpen(false); setQuery(''); }}
                className={`w-full text-left px-3 py-2 text-sm font-bold hover:bg-slate-50 ${
                  opt === value ? 'bg-[#1a3f71]/10 text-[#1a3f71]' : 'text-slate-700'
                }`}
              >
                {opt}
              </button>
            ))}
            {filtered.length === 0 && <p className="px-3 py-4 text-sm text-slate-500">{noMatchesText}</p>}
          </div>
        </div>
      )}
    </div>
  );
};

type SubmittingFor = 'myself' | 'someone_else';

const getPracticesByCity = (vets: { city: string; practice: string }[], city: string) => {
  const vetsInCity = city ? vets.filter((v) => v.city === city) : vets;
  return [...new Set(vetsInCity.map((v) => v.practice))].sort();
};
const getVetsFiltered = (vets: { city: string; practice: string }[], city?: string, practice?: string) => {
  let list = vets;
  if (city) list = list.filter((x) => x.city === city);
  if (practice) list = list.filter((x) => x.practice === practice);
  return list;
};

const ApplicationForm: React.FC<ApplicationFormProps> = ({ formData, onChange, onSubmit }) => {
  const { lang } = useContext(LanguageContext);
  const { user } = useAuth();
  const { registeredVets, testsWithPrices, testPackages } = useData();
  const selectedVet = registeredVets.find((v) => v.name === formData.vetDetails.vetName);
  const [selectedCity, setSelectedCity] = useState(selectedVet?.city ?? '');
  const [selectedPractice, setSelectedPractice] = useState(selectedVet?.practice ?? '');
  const [submittingFor, setSubmittingFor] = useState<SubmittingFor>(
    user ? 'myself' : 'someone_else'
  );

  useEffect(() => {
    if (selectedVet) {
      setSelectedCity(selectedVet.city);
      setSelectedPractice(selectedVet.practice);
    }
  }, [formData.vetDetails.vetName]);

  useEffect(() => {
    if (user && submittingFor === 'myself') {
      onChange({
        ...formData,
        ownerDetails: {
          ownerName: user.name,
          address: user.address,
          phone: user.phone,
          email: user.email,
        },
      });
    }
  }, [user, submittingFor]);

  const practices = getPracticesByCity(registeredVets, selectedCity);
  const vets = getVetsFiltered(registeredVets, selectedCity || undefined, selectedPractice || undefined);

  const handleCityChange = (city: string) => {
    setSelectedCity(city);
    setSelectedPractice('');
    onChange({ ...formData, vetDetails: { vetName: '', practiceName: '', practiceAddress: '', phone: '', email: '' } });
  };

  const handlePracticeChange = (practice: string) => {
    setSelectedPractice(practice);
    if (practice) {
      const city = registeredVets.find((v) => v.practice === practice)?.city ?? '';
      if (city) setSelectedCity(city);
    }
    onChange({ ...formData, vetDetails: { vetName: '', practiceName: '', practiceAddress: '', phone: '', email: '' } });
  };

  const handleVetSelect = (vetId: string) => {
    const vet = registeredVets.find((v) => v.id === vetId);
    if (vet) {
      setSelectedCity(vet.city);
      setSelectedPractice(vet.practice);
      onChange({
        ...formData,
        vetDetails: {
          vetName: vet.name,
          practiceName: vet.practice,
          practiceAddress: vet.address,
          phone: vet.phone,
          email: vet.email,
        },
      });
    }
  };

  const selectedVetId = formData.vetDetails.vetName
    ? registeredVets.find((v) => v.name === formData.vetDetails.vetName)?.id ?? ''
    : '';
  const update = <K extends keyof ApplicationFormData>(section: K, field: keyof ApplicationFormData[K], value: ApplicationFormData[K][keyof ApplicationFormData[K]]) => {
    onChange({
      ...formData,
      [section]: { ...formData[section], [field]: value },
    });
  };

  const toggleSampleType = (id: string) => {
    const current = formData.sampleDetails.sampleTypes;
    const next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
    update('sampleDetails', 'sampleTypes', next);
  };

  const toggleTest = (id: string, label: string, price: number) => {
    const existing = formData.testsRequested.find((t) => t.id === id);
    const next = existing
      ? formData.testsRequested.filter((t) => t.id !== id)
      : [...formData.testsRequested, { id, label, price, quantity: 1 }];
    onChange({ ...formData, testsRequested: next });
  };

  const togglePackage = (pkg: TestPackage) => {
    const hasAll = pkg.testIds.every((tid) => formData.testsRequested.some((t) => t.id === tid));
    if (hasAll) {
      const next = formData.testsRequested.filter((t) => !pkg.testIds.includes(t.id as typeof pkg.testIds[number]));
      onChange({ ...formData, testsRequested: next });
    } else {
      const next = [...formData.testsRequested];
      for (const tid of pkg.testIds) {
        const test = testsWithPrices.find((t) => t.id === tid);
        if (test && !next.some((t) => t.id === tid)) next.push({ id: test.id, label: test.label, price: test.price, quantity: 1 });
      }
      onChange({ ...formData, testsRequested: next });
    }
  };

  const totals = computeInvoiceTotals(formData.testsRequested);

  const setTestQuantity = (id: string, quantity: number) => {
    const next = formData.testsRequested.map((t) => (t.id === id ? { ...t, quantity: Math.max(1, quantity) } : t));
    onChange({ ...formData, testsRequested: next });
  };

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      {/* Submitting For */}
      {user && (
        <div className="bg-[#1a3f71]/5 border border-[#1a3f71]/20 rounded-[15px] p-6">
          <label className={`${labelClass} block mb-3 flex items-center gap-2`}>
            {TRANSLATIONS.submittingFor[lang]}
            <span className="group relative inline-flex" title={lang === 'EN' ? 'Select who this submission is for. If for yourself, owner info is auto-filled.' : ''}>
              <HelpCircle size={14} className="text-slate-400 cursor-help" />
            </span>
          </label>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="submittingFor"
                checked={submittingFor === 'myself'}
                onChange={() => setSubmittingFor('myself')}
                className="text-[#1a3f71] focus:ring-[#d5af34]"
              />
              <span className="text-sm font-bold text-slate-700">{TRANSLATIONS.myself[lang]}</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="submittingFor"
                checked={submittingFor === 'someone_else'}
                onChange={() => setSubmittingFor('someone_else')}
                className="text-[#1a3f71] focus:ring-[#d5af34]"
              />
              <span className="text-sm font-bold text-slate-700">{TRANSLATIONS.someoneElse[lang]}</span>
            </label>
          </div>
        </div>
      )}

      {/* Veterinary Surgeon Details */}
      <div className="bg-white p-6 rounded-[15px] shadow-sm border border-slate-100">
        <h2 className="text-lg font-black text-[#1a3f71] mb-4 uppercase">{TRANSLATIONS.vetSurgeonDetails[lang]}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className={labelClass}>{TRANSLATIONS.cityOptional[lang]}</label>
            <SearchableSelect
              options={[...CITIES]}
              value={selectedCity}
              onChange={handleCityChange}
              placeholder={TRANSLATIONS.selectSearchCity[lang]}
              optional
              optionalLabel={TRANSLATIONS.skip[lang]}
              searchPlaceholder={TRANSLATIONS.search[lang]}
              noMatchesText={TRANSLATIONS.noMatches[lang]}
              highlight={!!selectedCity}
            />
          </div>
          <div className="space-y-1.5">
            <label className={labelClass}>{TRANSLATIONS.practiceName[lang]}</label>
            <select
              className={`${inputClass} ${selectedPractice ? 'border-[#d5af34] bg-[#d5af34]/5' : ''}`}
              value={selectedPractice}
              onChange={(e) => handlePracticeChange(e.target.value)}
            >
              <option value="">{selectedCity ? `${TRANSLATIONS.selectPracticeInCity[lang]} ${selectedCity}...` : TRANSLATIONS.selectPractice[lang]}</option>
              {practices.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5 md:col-span-2">
            <label className={labelClass}>{TRANSLATIONS.vetSurgeon[lang]}</label>
            <select
              className={`${inputClass} ${selectedVetId ? 'border-[#d5af34] bg-[#d5af34]/5' : ''}`}
              value={selectedVetId}
              onChange={(e) => handleVetSelect(e.target.value)}
              required
            >
              <option value="">{selectedPractice ? `${TRANSLATIONS.selectVetAtPractice[lang]} ${selectedPractice}...` : selectedCity ? `${TRANSLATIONS.selectVetInCity[lang]} ${selectedCity}...` : TRANSLATIONS.selectVetPlaceholder[lang]}</option>
              {vets.map((vet) => (
                <option key={vet.id} value={vet.id} title={[vet.specialty, vet.casesHandled != null ? `${vet.casesHandled} ${TRANSLATIONS.cases[lang]}` : ''].filter(Boolean).join(' • ') || undefined}>
                  {getVetDisplayName(vet.id, lang) || vet.name}
                </option>
              ))}
            </select>
            <p className="text-xs text-slate-500 mt-1.5">{TRANSLATIONS.orSearchByName[lang]}</p>
            <SearchableSelect
              options={vets.map((v) => getVetDisplayName(v.id, lang) || v.name)}
              value={selectedVetId ? (getVetDisplayName(selectedVetId, lang) || formData.vetDetails.vetName) : ''}
              onChange={(displayName) => {
                const vet = vets.find((v) => (getVetDisplayName(v.id, lang) || v.name) === displayName);
                if (vet) handleVetSelect(vet.id);
              }}
              placeholder={TRANSLATIONS.typeSearchVet[lang]}
              searchPlaceholder={TRANSLATIONS.search[lang]}
              noMatchesText={TRANSLATIONS.noMatches[lang]}
              highlight={!!formData.vetDetails.vetName}
            />
          </div>
          <div className="space-y-1.5">
            <label className={labelClass}>{TRANSLATIONS.practiceAddress[lang]}</label>
            <input type="text" className={readOnlyInputClass} value={formData.vetDetails.practiceAddress} readOnly placeholder={TRANSLATIONS.autoFilledVet[lang]} />
          </div>
          <div className="space-y-1.5">
            <label className={labelClass}>{TRANSLATIONS.phone[lang]}</label>
            <input type="tel" className={readOnlyInputClass} value={formData.vetDetails.phone} readOnly placeholder={TRANSLATIONS.autoFilledVet[lang]} />
          </div>
          <div className="space-y-1.5 md:col-span-2">
            <label className={labelClass}>{TRANSLATIONS.email[lang]}</label>
            <input type="email" className={readOnlyInputClass} value={formData.vetDetails.email} readOnly placeholder={TRANSLATIONS.autoFilledVet[lang]} />
          </div>
        </div>
        <div className="mt-6 pt-6 border-t border-slate-100 text-center">
          <p className="text-xs text-slate-500 mb-1.5">{TRANSLATIONS.dontKnowVet[lang]}</p>
          <Link
            to="/vet-directory"
            className="inline-flex items-center justify-center bg-white border border-[#1a3f71] text-[#1a3f71] hover:bg-[#1a3f71] hover:text-white font-semibold px-3 py-1.5 rounded text-[11px] uppercase transition-all"
          >
            {TRANSLATIONS.learnMore[lang]}
          </Link>
        </div>
      </div>

      {/* Owner Details */}
      <div className="bg-white p-6 rounded-[15px] shadow-sm border border-slate-100">
        <h2 className="text-lg font-black text-[#1a3f71] mb-4 uppercase">{TRANSLATIONS.ownerDetails[lang]}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5 md:col-span-2">
            <label className={`${labelClass} flex items-center gap-1.5`}>
              {TRANSLATIONS.ownerName[lang]}
              {user && submittingFor === 'myself' && (
                <span className="text-[10px] font-medium text-slate-400">({TRANSLATIONS.myself[lang]})</span>
              )}
            </label>
            <input
              type="text"
              className={submittingFor === 'myself' && user ? readOnlyInputClass : inputClass}
              value={formData.ownerDetails.ownerName}
              onChange={(e) => update('ownerDetails', 'ownerName', e.target.value)}
              readOnly={submittingFor === 'myself' && !!user}
              required
            />
          </div>
          <div className="space-y-1.5 md:col-span-2">
            <label className={labelClass}>{TRANSLATIONS.address[lang]}</label>
            <input
              type="text"
              className={submittingFor === 'myself' && user ? readOnlyInputClass : inputClass}
              value={formData.ownerDetails.address}
              onChange={(e) => update('ownerDetails', 'address', e.target.value)}
              readOnly={submittingFor === 'myself' && !!user}
              required
            />
          </div>
          <div className="space-y-1.5">
            <label className={labelClass}>{TRANSLATIONS.phone[lang]}</label>
            <input
              type="tel"
              className={submittingFor === 'myself' && user ? readOnlyInputClass : inputClass}
              value={formData.ownerDetails.phone}
              onChange={(e) => update('ownerDetails', 'phone', e.target.value)}
              readOnly={submittingFor === 'myself' && !!user}
              required
            />
          </div>
          <div className="space-y-1.5">
            <label className={labelClass}>{TRANSLATIONS.email[lang]}</label>
            <input
              type="email"
              className={submittingFor === 'myself' && user ? readOnlyInputClass : inputClass}
              value={formData.ownerDetails.email}
              onChange={(e) => update('ownerDetails', 'email', e.target.value)}
              readOnly={submittingFor === 'myself' && !!user}
              required
            />
          </div>
        </div>
      </div>

      {/* Animal Information */}
      <div className="bg-white p-6 rounded-[15px] shadow-sm border border-slate-100">
        <h2 className="text-lg font-black text-[#1a3f71] mb-4 uppercase">{TRANSLATIONS.animalInfo[lang]}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className={labelClass}>{TRANSLATIONS.animalId[lang]}</label>
            <input type="text" className={inputClass} value={formData.animalInfo.animalId} onChange={(e) => update('animalInfo', 'animalId', e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <label className={labelClass}>{TRANSLATIONS.species[lang]}</label>
            <select className={inputClass} value={formData.animalInfo.species} onChange={(e) => update('animalInfo', 'species', e.target.value)} required>
              <option value="">{TRANSLATIONS.select[lang]}</option>
              {SPECIES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className={labelClass}>{TRANSLATIONS.breed[lang]}</label>
            <input type="text" className={inputClass} value={formData.animalInfo.breed} onChange={(e) => update('animalInfo', 'breed', e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <label className={labelClass}>{TRANSLATIONS.age[lang]}</label>
            <input type="text" className={inputClass} placeholder={TRANSLATIONS.agePlaceholder[lang]} value={formData.animalInfo.age} onChange={(e) => update('animalInfo', 'age', e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <label className={labelClass}>{TRANSLATIONS.sex[lang]}</label>
            <select className={inputClass} value={formData.animalInfo.sex} onChange={(e) => update('animalInfo', 'sex', e.target.value)} required>
              <option value="">{TRANSLATIONS.select[lang]}</option>
              {SEX_OPTIONS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className={labelClass}>{TRANSLATIONS.reproductiveStatus[lang]}</label>
            <select className={inputClass} value={formData.animalInfo.reproductiveStatus} onChange={(e) => update('animalInfo', 'reproductiveStatus', e.target.value)}>
              <option value="">{TRANSLATIONS.select[lang]}</option>
              {REPRODUCTIVE_STATUS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Sample Details */}
      <div className="bg-white p-6 rounded-[15px] shadow-sm border border-slate-100">
        <h2 className="text-lg font-black text-[#1a3f71] mb-4 uppercase">{TRANSLATIONS.sampleDetails[lang]}</h2>
        <div className="space-y-4">
          <div>
            <label className={`${labelClass} block mb-2`}>{TRANSLATIONS.sampleType[lang]}</label>
            <div className="flex flex-wrap gap-3">
              {SAMPLE_TYPES.map((s) => (
                <label key={s.id} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={formData.sampleDetails.sampleTypes.includes(s.id)} onChange={() => toggleSampleType(s.id)} className="rounded border-slate-300 text-[#1a3f71] focus:ring-[#d5af34]" />
                  <span className="text-sm font-bold text-slate-700">{s.label}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className={labelClass}>{TRANSLATIONS.numberOfSamples[lang]}</label>
              <input type="number" min={1} className={inputClass} value={formData.sampleDetails.numberOfSamples || ''} onChange={(e) => update('sampleDetails', 'numberOfSamples', parseInt(e.target.value) || 0)} required />
            </div>
            <div className="space-y-1.5">
              <label className={labelClass}>{TRANSLATIONS.dateCollected[lang]}</label>
              <input type="date" className={inputClass} value={formData.sampleDetails.dateCollected} onChange={(e) => update('sampleDetails', 'dateCollected', e.target.value)} required />
            </div>
          </div>
        </div>
      </div>

      {/* Tests Requested */}
      <div className="bg-white p-6 rounded-[15px] shadow-sm border border-slate-100">
        <h2 className="text-lg font-black text-[#1a3f71] mb-2 uppercase">{TRANSLATIONS.testsRequested[lang]}</h2>
        <p className="text-xs text-slate-500 mb-4">{TRANSLATIONS.pricesReducedNote[lang]}</p>

        {testPackages.length > 0 && (
          <div className="mb-4 p-3 bg-slate-50 rounded-lg border border-slate-100">
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">{TRANSLATIONS.packages[lang]}</p>
            {testPackages.map((pkg) => {
              const hasAll = pkg.testIds.every((tid) => formData.testsRequested.some((t) => t.id === tid));
              const saveAmt = pkg.testIds.reduce((s, tid) => s + (testsWithPrices.find((t) => t.id === tid)?.price ?? 0), 0) - pkg.price;
              return (
                <label key={pkg.id} className="flex items-center gap-2 cursor-pointer" title={pkg.tooltip}>
                  <input type="checkbox" checked={hasAll} onChange={() => togglePackage(pkg)} className="rounded border-slate-300 text-[#1a3f71] focus:ring-[#d5af34]" />
                  <span className="text-sm font-bold text-slate-700">{TRANSLATIONS.basicBloodTests[lang]}</span>
                  <span className="text-xs text-slate-500">— {pkg.price.toLocaleString()} KZT</span>
                  <span className="text-[10px] text-slate-400">({TRANSLATIONS.saves[lang]} {saveAmt.toLocaleString()} KZT)</span>
                </label>
              );
            })}
          </div>
        )}

        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="text-left py-3 px-4 bg-slate-100 font-black text-[#1a3f71] uppercase text-xs border-b border-r border-slate-200">{TRANSLATIONS.test[lang]}</th>
                <th className="text-right py-3 px-4 bg-slate-100 font-black text-[#1a3f71] uppercase text-xs border-b border-r border-slate-200">{TRANSLATIONS.unitPriceKzt[lang]}</th>
                <th className="text-right py-3 px-4 bg-slate-100 font-black text-[#1a3f71] uppercase text-xs border-b border-r border-slate-200">{TRANSLATIONS.quantity[lang]}</th>
                <th className="text-right py-3 px-4 bg-slate-100 font-black text-[#1a3f71] uppercase text-xs border-b border-slate-200">{TRANSLATIONS.lineTotalKzt[lang]}</th>
              </tr>
            </thead>
            <tbody>
              {formData.testsRequested.map((t) => (
                <tr key={t.id} className="border-b border-slate-200 last:border-b-0">
                  <td className="py-3 px-4 font-medium text-slate-700 border-r border-slate-200">
                    <div className="flex items-center gap-1.5">
                      <button type="button" onClick={() => toggleTest(t.id, t.label, t.price)} className="text-slate-400 hover:text-red-500 text-xs font-bold" title={TRANSLATIONS.remove[lang]}>×</button>
                      {(TEST_LABEL_KEYS[t.id] ? TRANSLATIONS[TEST_LABEL_KEYS[t.id]][lang] : t.label)}
                      {testsWithPrices.find((x) => x.id === t.id)?.tooltip && (
                        <span className="group relative inline-flex">
                          <Info size={14} className="text-slate-400 hover:text-[#1a3f71] cursor-help" title={testsWithPrices.find((x) => x.id === t.id)?.tooltip} />
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right font-bold text-slate-700 border-r border-slate-200">{t.price.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right border-r border-slate-200">
                    <input type="number" min={1} className="w-14 bg-slate-50 border border-slate-200 rounded px-2 py-1 text-sm font-bold text-right" value={t.quantity} onChange={(e) => setTestQuantity(t.id, parseInt(e.target.value) || 1)} />
                  </td>
                  <td className="py-3 px-4 text-right font-bold text-slate-700">{(t.price * t.quantity).toLocaleString()}</td>
                </tr>
              ))}
              {formData.testsRequested.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-6 px-4 text-center text-slate-500 text-sm">{TRANSLATIONS.selectTestsAddBelow[lang]}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {testsWithPrices.filter((t) => !formData.testsRequested.some((r) => r.id === t.id)).map((t) => (
            <button key={t.id} type="button" onClick={() => toggleTest(t.id, t.label, t.price)} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-xs font-bold text-slate-700 transition-colors">
              + {(TEST_LABEL_KEYS[t.id] ? TRANSLATIONS[TEST_LABEL_KEYS[t.id]][lang] : t.label)}
              {t.tooltip && <Info size={12} className="text-slate-400" title={t.tooltip} />}
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-end gap-1.5 max-w-xs ml-auto">
          <div className="flex justify-between gap-12 w-full">
            <span className="font-bold text-slate-600 text-sm">{TRANSLATIONS.subtotal[lang]}</span>
            <span className="font-bold text-slate-700">{totals.subtotal.toLocaleString()} KZT</span>
          </div>
          {totals.hasPackageDiscount && (
            <div className="flex justify-between gap-12 w-full text-emerald-600">
              <span className="font-bold text-sm">{TRANSLATIONS.packageDiscount[lang]}</span>
              <span className="font-bold">−{totals.packageDiscount.toLocaleString()} KZT</span>
            </div>
          )}
          {totals.hasBundleDiscount && (
            <div className="flex justify-between gap-12 w-full text-emerald-600">
              <span className="font-bold text-sm">{TRANSLATIONS.bundleDiscount[lang]} ({BUNDLE_DISCOUNT_PERCENT}%)</span>
              <span className="font-bold">−{totals.bundleDiscount.toLocaleString()} KZT</span>
            </div>
          )}
          <div className="flex justify-between gap-12 w-full pt-2 border-t-2 border-slate-200">
            <span className="font-black text-[#1a3f71] text-sm">{TRANSLATIONS.grandTotal[lang]}</span>
            <span className="font-black text-[#1a3f71]">{totals.grandTotal.toLocaleString()} KZT</span>
          </div>
        </div>
      </div>

      {/* Additional Information */}
      <div className="bg-white p-6 rounded-[15px] shadow-sm border border-slate-100">
        <h2 className="text-lg font-black text-[#1a3f71] mb-4 uppercase">{TRANSLATIONS.additionalInfo[lang]}</h2>
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className={labelClass}>{TRANSLATIONS.clinicalHistory[lang]}</label>
            <textarea rows={3} className={inputClass} value={formData.additionalInfo.clinicalHistory} onChange={(e) => update('additionalInfo', 'clinicalHistory', e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <label className={labelClass}>{TRANSLATIONS.priorTherapy[lang]}</label>
            <textarea rows={2} className={inputClass} value={formData.additionalInfo.priorTherapy} onChange={(e) => update('additionalInfo', 'priorTherapy', e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <label className={labelClass}>{TRANSLATIONS.fastingSample[lang]}</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="fasting" checked={formData.additionalInfo.fastingSample === 'yes'} onChange={() => update('additionalInfo', 'fastingSample', 'yes')} className="text-[#1a3f71] focus:ring-[#d5af34]" />
                <span className="text-sm font-bold text-slate-700">{TRANSLATIONS.yes[lang]}</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="fasting" checked={formData.additionalInfo.fastingSample === 'no'} onChange={() => update('additionalInfo', 'fastingSample', 'no')} className="text-[#1a3f71] focus:ring-[#d5af34]" />
                <span className="text-sm font-bold text-slate-700">{TRANSLATIONS.no[lang]}</span>
              </label>
            </div>
          </div>
          <div className="space-y-1.5">
            <label className={labelClass}>{TRANSLATIONS.urgency[lang]}</label>
            <select className={inputClass} value={formData.additionalInfo.urgency} onChange={(e) => update('additionalInfo', 'urgency', e.target.value as 'Routine' | 'Urgent')}>
              {URGENCY_OPTIONS.map((u) => (
                <option key={u} value={u}>{u === 'Routine' ? TRANSLATIONS.routine[lang] : TRANSLATIONS.urgent[lang]}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <button type="submit" className="w-full md:w-auto bg-[#1a3f71] hover:bg-[#0d2547] text-white font-black px-10 py-4 rounded-[15px] transition-all shadow-lg uppercase text-sm">
        {TRANSLATIONS.submitApplicationBtn[lang]}
      </button>
    </form>
  );
};

export default ApplicationForm;
