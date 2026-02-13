import React, { useState, useContext } from 'react';
import { Save } from 'lucide-react';
import { LanguageContext } from '../../App';
import { useAuth } from '../../context/AuthContext';
import { TRANSLATIONS } from '../../constants';
import { CITIES } from '../../config/applicationConfig';
import { getVetDisplayName } from '../../constants';
import { useData } from '../../context/DataContext';

const AccountSettingsPage: React.FC = () => {
  const { lang } = useContext(LanguageContext);
  const { user, updateProfile } = useAuth();
  const { registeredVets, citiesFromDirectory } = useData();
  const [saved, setSaved] = useState(false);
  const cities = citiesFromDirectory.length > 0 ? [...new Set([...CITIES, ...citiesFromDirectory])].sort() : [...CITIES];

  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [address, setAddress] = useState(user?.address ?? '');
  const [preferredCity, setPreferredCity] = useState(user?.preferredCity ?? '');
  const [preferredVetId, setPreferredVetId] = useState(user?.preferredVetId ?? '');
  const [notificationsEnabled, setNotificationsEnabled] = useState(
    user?.notificationsEnabled ?? true
  );

  if (!user) return null;

  const handleSave = () => {
    updateProfile({
      name,
      email,
      phone,
      address,
      preferredCity: preferredCity || undefined,
      preferredVetId: preferredVetId || undefined,
      notificationsEnabled,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const inputClass =
    'w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-[#d5af34]';
  const labelClass = 'text-xs font-medium text-slate-500 block mb-1';

  return (
    <div className="max-w-2xl mx-auto animate-in fade-in duration-500">
      <h1 className="text-xl font-semibold text-[#1a3f71] mb-5">
        {TRANSLATIONS.accountSettings[lang]}
      </h1>

      <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-5 space-y-5">
          <h2 className="text-base font-semibold text-[#1a3f71]">
            {TRANSLATIONS.updateProfile[lang]}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="md:col-span-2">
              <label className={labelClass}>{TRANSLATIONS.ownerName[lang]}</label>
              <input
                type="text"
                className={inputClass}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass}>{TRANSLATIONS.email[lang]}</label>
              <input
                type="email"
                className={inputClass}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass}>{TRANSLATIONS.phone[lang]}</label>
              <input
                type="tel"
                className={inputClass}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>{TRANSLATIONS.address[lang]}</label>
              <input
                type="text"
                className={inputClass}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>
          </div>

          <hr className="border-slate-100" />

          <h2 className="text-base font-semibold text-[#1a3f71]">
            {TRANSLATIONS.defaultOwnerInfo[lang]}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>{TRANSLATIONS.preferredCity[lang]}</label>
              <select
                className={inputClass}
                value={preferredCity}
                onChange={(e) => setPreferredCity(e.target.value)}
              >
                <option value="">{TRANSLATIONS.allCities[lang]}</option>
                {cities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>{TRANSLATIONS.preferredVet[lang]}</label>
              <select
                className={inputClass}
                value={preferredVetId}
                onChange={(e) => setPreferredVetId(e.target.value)}
              >
                <option value="">—</option>
                {registeredVets.map((v) => (
                  <option key={v.id} value={v.id}>
                    {getVetDisplayName(v.id, lang) || v.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <hr className="border-slate-100" />

          <h2 className="text-base font-semibold text-[#1a3f71]">
            {TRANSLATIONS.notificationPrefs[lang]}
          </h2>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={notificationsEnabled}
              onChange={(e) => setNotificationsEnabled(e.target.checked)}
              className="rounded border-slate-300 text-[#1a3f71] focus:ring-[#d5af34]"
            />
            <span className="text-sm font-medium text-slate-700">
              {TRANSLATIONS.invoiceReady[lang]} & {TRANSLATIONS.testCompleted[lang]}
            </span>
          </label>

          <div className="pt-3">
            <button
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 bg-[#1a3f71] hover:bg-[#0d2547] text-white font-semibold px-4 py-2 rounded-md text-sm transition-colors"
            >
              <Save size={16} />
              {TRANSLATIONS.saveChanges[lang]}
            </button>
            {saved && (
              <span className="ml-3 text-sm font-bold text-emerald-600">Saved!</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountSettingsPage;
