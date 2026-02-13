
import React, { useContext, useState } from 'react';
import { Briefcase, Users, Star, GraduationCap, ChevronRight, MapPin, X } from 'lucide-react';
import { LanguageContext } from '../App';
import { TRANSLATIONS } from '../constants';
import { useData } from '../context/DataContext';
import { supabase } from '../lib/supabase';

const CareersPage = () => {
  const { lang } = useContext(LanguageContext);
  const { jobListings } = useData();
  const [showModal, setShowModal] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [applicantName, setApplicantName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const openApply = (jobId?: string) => {
    setSelectedJobId(jobId ?? null);
    setApplicantName('');
    setEmail('');
    setMessage('');
    setSuccess(false);
    setError(null);
    setShowModal(true);
  };

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      if (supabase) {
        const { error: err } = await supabase.from('job_applications').insert({
          job_id: selectedJobId || null,
          applicant_name: applicantName.trim(),
          email: email.trim(),
          message: message.trim() || null,
        });
        if (err) throw err;
        setSuccess(true);
        setTimeout(() => setShowModal(false), 2000);
      } else {
        setSuccess(true);
        setTimeout(() => setShowModal(false), 2000);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to submit application.');
    } finally {
      setSubmitting(false);
    }
  };

  const benefits = [
    { icon: <Users size={40} />, titleKey: 'careersExpertCulture' as const, descKey: 'careersExpertCultureDesc' as const },
    { icon: <Star size={40} />, titleKey: 'careersInnovationBenefit' as const, descKey: 'careersInnovationDesc' as const },
    { icon: <GraduationCap size={40} />, titleKey: 'careersDevelopment' as const, descKey: 'careersDevelopmentDesc' as const },
    { icon: <Briefcase size={40} />, titleKey: 'careersImpact' as const, descKey: 'careersImpactDesc' as const }
  ];

  const jobs = jobListings.length > 0
    ? jobListings.map((j) => ({ id: j.id, titleKey: j.titleKey as 'jobRegisteredVetNurse' | 'jobMedLabTech' | 'jobClinicalPathologist', location: j.location, typeKey: j.typeKey as 'fullTime' | 'partTime' }))
    : [
        { id: '', titleKey: 'jobRegisteredVetNurse' as const, location: 'Almaty', typeKey: 'fullTime' as const },
        { id: '', titleKey: 'jobMedLabTech' as const, location: 'Astana', typeKey: 'partTime' as const },
        { id: '', titleKey: 'jobClinicalPathologist' as const, location: 'Shymkent', typeKey: 'fullTime' as const }
      ];

  return (
    <div className="bg-white min-h-screen animate-in fade-in duration-500">
      <section className="relative min-h-[280px] sm:min-h-[350px] lg:min-h-[400px] flex items-center overflow-hidden">
        <img 
          src="/a-high-quality-realistic-photograph-of-a-diverse-t.jpeg" 
          alt="Laboratory and career" 
          className="absolute inset-0 w-full h-full object-cover brightness-[0.3] [object-position:center_-180px]"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white text-left">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6 uppercase tracking-tighter">{TRANSLATIONS.careersPageTitle[lang]}</h1>
          <p className="text-xl text-slate-200 max-w-2xl font-light">
            {TRANSLATIONS.careersPageSub[lang]}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, i) => (
              <div key={i} className="bg-white p-8 rounded-[15px] text-center shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
                <div className="text-[#d5af34] mb-4 group-hover:scale-110 transition-transform">
                  {benefit.icon}
                </div>
                <h3 className="font-bold text-[#1a3f71] mb-2 uppercase text-sm group-hover:text-[#d5af34] transition-colors">{TRANSLATIONS[benefit.titleKey][lang]}</h3>
                <p className="text-sm text-slate-500">{TRANSLATIONS[benefit.descKey][lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl md:text-2xl font-black text-[#1a3f71] mb-12 text-center uppercase tracking-tight">{TRANSLATIONS.currentOpportunities[lang]}</h2>
          <div className="space-y-6">
            {jobs.map((job, i) => (
              <div key={i} onClick={() => job.id && openApply(job.id)} className="border border-slate-100 rounded-[15px] p-6 flex justify-between items-center hover:border-[#d5af34] hover:bg-slate-50 hover:shadow-lg transition-all group cursor-pointer">
                <div>
                  <h4 className="text-xl font-bold text-[#1a3f71] group-hover:text-[#d5af34] transition-colors uppercase tracking-tight">{TRANSLATIONS[job.titleKey][lang]}</h4>
                  <p className="text-slate-500 flex items-center gap-2 mt-1">
                    <MapPin size={14} className="text-[#d5af34]" /> {job.location} • <Briefcase size={14} className="text-[#d5af34]" /> {TRANSLATIONS[job.typeKey][lang]}
                  </p>
                </div>
                <ChevronRight className="text-slate-300 group-hover:text-[#d5af34] transform group-hover:translate-x-2 transition-all" size={24} />
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <p className="text-slate-600 mb-6 font-light">{TRANSLATIONS.careersNoRoles[lang]}</p>
            <button onClick={() => openApply()} className="bg-[#1a3f71] text-white px-8 py-3 rounded-md font-bold hover:bg-[#d5af34] hover:scale-105 transition-all uppercase text-sm tracking-widest shadow-md">
              {TRANSLATIONS.submitExpression[lang]}
            </button>
          </div>

          {showModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => !submitting && setShowModal(false)}>
              <div className="bg-white rounded-[15px] shadow-xl max-w-md w-full p-8" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-[#1a3f71]">{TRANSLATIONS.submitExpression[lang]}</h3>
                  <button onClick={() => !submitting && setShowModal(false)} className="p-2 hover:bg-slate-100 rounded-lg"><X size={20} /></button>
                </div>
                {success && <p className="mb-4 p-3 rounded-lg bg-emerald-50 text-emerald-700 text-sm font-medium">Application submitted successfully.</p>}
                {error && <p className="mb-4 p-3 rounded-lg bg-red-50 text-red-700 text-sm font-medium">{error}</p>}
                <form onSubmit={handleApply} className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Full Name</label>
                    <input type="text" required value={applicantName} onChange={(e) => setApplicantName(e.target.value)} className="w-full border border-slate-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#d5af34]/20 outline-none" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Email</label>
                    <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-slate-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#d5af34]/20 outline-none" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Message / Cover Note</label>
                    <textarea rows={4} value={message} onChange={(e) => setMessage(e.target.value)} className="w-full border border-slate-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#d5af34]/20 outline-none" placeholder="Tell us about your experience and interest..." />
                  </div>
                  <button type="submit" disabled={submitting} className="w-full bg-[#1a3f71] hover:bg-[#002b52] disabled:opacity-60 text-white font-bold py-3 rounded-lg">
                    {submitting ? 'Submitting...' : 'Submit'}
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default CareersPage;
