import React, { useContext } from 'react';
import { Bell, FileText, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LanguageContext } from '../../App';
import { useNotifications } from '../../context/NotificationsContext';
import { TRANSLATIONS } from '../../constants';

const NotificationsPage: React.FC = () => {
  const { lang } = useContext(LanguageContext);
  const { notifications, unreadCount, markAsRead, markAllAsRead, removeNotification } =
    useNotifications();

  return (
    <div className="max-w-2xl mx-auto animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
        <h1 className="text-xl font-semibold text-[#1a3f71]">
          {TRANSLATIONS.notifications[lang]}
        </h1>
        {unreadCount > 0 && (
          <button
            onClick={markAllAsRead}
            className="text-sm font-bold text-[#1a3f71] hover:text-[#d5af34] transition-colors"
          >
            {TRANSLATIONS.markAllRead[lang]}
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="bg-white rounded-lg p-8 text-center border border-slate-200">
          <Bell size={32} className="mx-auto text-slate-300 mb-3" />
          <p className="text-slate-500 text-sm">{TRANSLATIONS.noNotifications[lang]}</p>
        </div>
      ) : (
        <div className="space-y-2">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`bg-white rounded-lg p-3 border transition-colors ${
                n.read ? 'border-slate-100' : 'border-[#d5af34]/50 bg-[#d5af34]/5'
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                    n.type === 'invoice_ready'
                      ? 'bg-[#1a3f71]/10 text-[#1a3f71]'
                      : n.type === 'test_completed'
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {n.type === 'invoice_ready' ? (
                    <FileText size={16} />
                  ) : n.type === 'test_completed' ? (
                    <CheckCircle size={16} />
                  ) : (
                    <Bell size={16} />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-800 text-sm">{n.title}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{n.message}</p>
                  <p className="text-xs text-slate-400 mt-2">
                    {new Date(n.createdAt).toLocaleString()}
                  </p>
                  {n.link && (
                    <Link
                      to={n.link}
                      onClick={() => markAsRead(n.id)}
                      className="inline-block mt-2 text-sm font-bold text-[#1a3f71] hover:text-[#d5af34]"
                    >
                      View →
                    </Link>
                  )}
                </div>
                {!n.read && (
                  <button
                    onClick={() => markAsRead(n.id)}
                    className="text-xs font-bold text-[#1a3f71] hover:text-[#d5af34] shrink-0"
                  >
                    Mark read
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotificationsPage;
