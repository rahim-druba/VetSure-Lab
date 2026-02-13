
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, Clock, MessageSquare } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { TRANSLATIONS } from '../constants';
import { useData } from '../context/DataContext';
import { LanguageContext } from '../App';
import { LAB_INFO } from '../config/applicationConfig';

const ContactPage = () => {
  const { lang } = React.useContext(LanguageContext);
  const { labInfo } = useData();
  const lab = labInfo ?? LAB_INFO;
  const [fullName, setFullName] = useState('');
  const [clinicName, setClinicName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      if (supabase) {
        const { error: err } = await supabase.from('contact_submissions').insert({
          full_name: fullName.trim(),
          clinic_name: clinicName.trim() || null,
          email: email.trim(),
          phone: phone.trim() || null,
          subject,
          message: message.trim(),
        });
        if (err) throw err;
        setSuccess(true);
        setFullName('');
        setClinicName('');
        setEmail('');
        setPhone('');
        setSubject('General Inquiry');
        setMessage('');
      } else {
        setSuccess(true);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to send message.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8 sm:py-10 lg:py-12 animate-in fade-in duration-500">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-xl md:text-2xl font-black text-[#1a3f71] mb-2">{TRANSLATIONS.contact[lang]}</h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            {lang === 'EN' ? 'Whether you have a technical question or need to set up a new account, our team is here to help.' : lang === 'KK' ? 'Техникалық сұрақтарыңыз болса немесе жаңа тіркелгі құру қажет болса, біздің команда көмектесуге дайын.' : 'Технические вопросы или создание учётной записи — наша команда готова помочь.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-5 rounded-lg shadow-sm border border-slate-200">
              <h3 className="text-base font-semibold text-[#1a3f71] mb-4 flex items-center gap-2">
                <MessageSquare size={18} className="text-[#d5af34]" /> {lang === 'EN' ? 'Contact Details' : lang === 'KK' ? 'Байланыс мәліметтері' : 'Контактные данные'}
              </h3>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="bg-[#1a3f71]/5 p-2 rounded-lg text-[#1a3f71] h-fit shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase">{TRANSLATIONS.tel?.[lang] ?? 'Phone'}</p>
                    <a href={`tel:${lab.phone?.replace(/\s/g, '')}`} className="text-base font-bold text-[#1a3f71] hover:text-[#d5af34]">{lab.phone}</a>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="bg-[#1a3f71]/5 p-2 rounded-lg text-[#1a3f71] h-fit shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase">Email</p>
                    <a href={`mailto:${lab.email}`} className="text-base font-bold text-[#1a3f71] hover:text-[#d5af34] break-all">{lab.email}</a>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="bg-[#1a3f71]/5 p-2 rounded-lg text-[#1a3f71] h-fit shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase">{lang === 'EN' ? 'Hours' : lang === 'KK' ? 'Уақыты' : 'Часы работы'}</p>
                    <p className="text-sm font-medium text-[#1a3f71]">{TRANSLATIONS.receptionHours[lang]}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#1a3f71] text-white p-5 rounded-lg shadow-sm">
              <h3 className="text-base font-semibold mb-3">{TRANSLATIONS.sampleDropoff[lang]}</h3>
              <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                {TRANSLATIONS.sampleDropoffPara[lang]}
              </p>
              <Link to="/locations" className="block w-full bg-[#d5af34] hover:bg-white hover:text-[#1a3f71] text-white font-bold py-2.5 rounded-md transition-colors text-sm text-center">
                {TRANSLATIONS.labLocations[lang]}
              </Link>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-5 sm:p-6 rounded-lg shadow-sm border border-slate-200">
              <h2 className="text-base font-semibold text-[#1a3f71] mb-6">{lang === 'EN' ? 'Send us a Message' : lang === 'KK' ? 'Хабарлама жіберу' : 'Отправить сообщение'}</h2>
              {success && <p className="mb-4 p-3 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-medium">{lang === 'EN' ? "Message sent successfully. We'll get back to you soon." : lang === 'KK' ? 'Хабарлама сәтті жіберілді.' : 'Сообщение отправлено.'}</p>}
              {error && <p className="mb-4 p-3 rounded-lg bg-red-50 text-red-700 text-xs font-medium">{error}</p>}
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase">{lang === 'EN' ? 'Full Name' : lang === 'KK' ? 'Толық аты-жөні' : 'Имя'}</label>
                  <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-[#d5af34]/30 focus:border-[#d5af34] outline-none" placeholder={lang === 'EN' ? 'Enter your name' : lang === 'KK' ? 'Аты-жөніңізді енгізіңіз' : 'Ваше имя'} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase">{TRANSLATIONS.practiceName?.[lang] ?? 'Clinic Name'}</label>
                  <input type="text" value={clinicName} onChange={(e) => setClinicName(e.target.value)} className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-[#d5af34]/30 focus:border-[#d5af34] outline-none" placeholder={lang === 'EN' ? 'Clinic or practice name' : lang === 'KK' ? 'Клиника аты' : 'Клиника'} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase">Email</label>
                  <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-[#d5af34]/30 focus:border-[#d5af34] outline-none" placeholder="email@example.com" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase">{TRANSLATIONS.tel?.[lang] ?? 'Phone'}</label>
                  <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-[#d5af34]/30 focus:border-[#d5af34] outline-none" placeholder={lang === 'EN' ? 'Contact number' : lang === 'KK' ? 'Байланыс нөмірі' : 'Телефон'} />
                </div>
                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">{lang === 'EN' ? 'Subject' : lang === 'KK' ? 'Тақырып' : 'Тема'}</label>
                  <select value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-[#d5af34]/30 focus:border-[#d5af34] outline-none bg-white">
                    <option>General Inquiry</option>
                    <option>Diagnostic Result Inquiry</option>
                    <option>New Account Request</option>
                    <option>Technical Support</option>
                    <option>Consumables Order</option>
                  </select>
                </div>
                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">{lang === 'EN' ? 'Message' : lang === 'KK' ? 'Хабарлама' : 'Сообщение'}</label>
                  <textarea rows={4} required value={message} onChange={(e) => setMessage(e.target.value)} className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-[#d5af34]/30 focus:border-[#d5af34] outline-none resize-none" placeholder={lang === 'EN' ? 'How can we help you?' : lang === 'KK' ? 'Қалай көмектесе аламыз?' : 'Чем можем помочь?'}></textarea>
                </div>
                <div className="md:col-span-2">
                  <button type="submit" disabled={submitting} className="bg-[#1a3f71] hover:bg-[#0d2547] disabled:opacity-60 text-white px-6 py-3 rounded-lg font-bold text-sm transition-all shadow-md">
                    {submitting ? (lang === 'EN' ? 'Sending...' : lang === 'KK' ? 'Жіберілуде...' : 'Отправка...') : (lang === 'EN' ? 'Send Message' : lang === 'KK' ? 'Жіберу' : 'Отправить')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
