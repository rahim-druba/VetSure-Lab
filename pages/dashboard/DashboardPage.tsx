import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { FileText, FilePlus, Receipt, Bell } from 'lucide-react';
import { LanguageContext } from '../../App';
import { useAuth } from '../../context/AuthContext';
import { useSubmissions } from '../../context/SubmissionsContext';
import { useNotifications } from '../../context/NotificationsContext';
import { TRANSLATIONS } from '../../constants';

const DashboardPage: React.FC = () => {
  const { lang } = useContext(LanguageContext);
  const { user } = useAuth();
  const { getSubmissionsForUser } = useSubmissions();
  const { unreadCount } = useNotifications();
  const submissions = getSubmissionsForUser(user?.id ?? null).slice(0, 5);

  const cards = [
    {
      to: '/dashboard/submissions',
      icon: FileText,
      title: TRANSLATIONS.mySubmissions[lang],
      count: submissions.length,
      bg: 'bg-[#1a3f71]',
      text: 'text-white',
    },
    {
      to: '/application-submit',
      icon: FilePlus,
      title: TRANSLATIONS.bookTest[lang],
      subtitle: TRANSLATIONS.quickActions[lang],
      bg: 'bg-white border-2 border-[#d5af34]',
      text: 'text-[#1a3f71]',
    },
    {
      to: '/dashboard/invoices',
      icon: Receipt,
      title: TRANSLATIONS.invoices[lang],
      count: submissions.filter((s) => s.invoiceId).length,
      bg: 'bg-white border border-slate-200',
      text: 'text-[#1a3f71]',
    },
    {
      to: '/dashboard/notifications',
      icon: Bell,
      title: TRANSLATIONS.notifications[lang],
      count: unreadCount,
      bg: 'bg-white border border-slate-200',
      text: 'text-[#1a3f71]',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in duration-500">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-[#1a3f71] tracking-tight">
          {TRANSLATIONS.welcomeBack[lang]}, {user?.name?.split(' ')[0]}
        </h1>
        <p className="text-slate-500 text-sm mt-0.5">
          {TRANSLATIONS.dashboard[lang]}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {cards.map((card) => (
          <Link
            key={card.to}
            to={card.to}
            className={`${card.bg} ${card.text} rounded-lg p-4 shadow-sm hover:shadow transition-all flex flex-col gap-2`}
          >
            <card.icon size={20} className={card.text.includes('white') ? 'text-white' : 'text-[#d5af34]'} />
            <div>
              <h2 className="font-semibold text-sm tracking-tight">{card.title}</h2>
              {card.subtitle && (
                <p className="text-xs opacity-90 mt-0.5">{card.subtitle}</p>
              )}
              {card.count !== undefined && card.count > 0 && (
                <p className="text-lg font-semibold mt-0.5">{card.count}</p>
              )}
            </div>
          </Link>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-100">
          <h2 className="text-base font-semibold text-[#1a3f71]">
            {TRANSLATIONS.recentSubmissions[lang]}
          </h2>
        </div>
        <div className="divide-y divide-slate-100">
          {submissions.length === 0 ? (
            <div className="px-4 py-8 text-center text-slate-500 text-sm">
              {TRANSLATIONS.noSubmissionsYet[lang]}
              <Link
                to="/application-submit"
                className="block mt-3 text-[#1a3f71] font-bold hover:text-[#d5af34]"
              >
                {TRANSLATIONS.bookTest[lang]}
              </Link>
            </div>
          ) : (
            submissions.map((s) => (
              <Link
                key={s.id}
                to={`/dashboard/submissions?view=${s.id}`}
                className="flex items-center justify-between px-4 py-3 hover:bg-slate-50 transition-colors"
              >
                <div>
                  <p className="font-bold text-slate-800">{s.invoiceId}</p>
                  <p className="text-sm text-slate-500">
                    {s.formData.animalInfo.species || '—'} · {s.formData.ownerDetails.ownerName}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                    s.status === 'Completed'
                      ? 'bg-emerald-100 text-emerald-800'
                      : s.status === 'In Progress'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {s.status === 'Pending'
                    ? TRANSLATIONS.pending[lang]
                    : s.status === 'In Progress'
                    ? TRANSLATIONS.inProgress[lang]
                    : TRANSLATIONS.completed[lang]}
                </span>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
