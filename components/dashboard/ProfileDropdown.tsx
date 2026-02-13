import React, { useState, useRef, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronDown, User, Settings, FileText, Receipt, LogOut, LayoutDashboard, Bell } from 'lucide-react';
import { LanguageContext } from '../../App';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationsContext';
import { TRANSLATIONS } from '../../constants';

const ProfileDropdown: React.FC = () => {
  const { lang } = useContext(LanguageContext);
  const { user, isLoggedIn, logout } = useAuth();
  const { unreadCount } = useNotifications();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('click', h);
    return () => document.removeEventListener('click', h);
  }, []);

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate('/');
  };

  if (!isLoggedIn || !user) return null;

  const initials = user.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const menuItems = [
    { to: '/dashboard', icon: LayoutDashboard, label: TRANSLATIONS.dashboard[lang] },
    { to: '/dashboard/settings', icon: Settings, label: TRANSLATIONS.settingsAccountInfo[lang] },
    { to: '/dashboard/submissions', icon: FileText, label: TRANSLATIONS.mySubmissions[lang] },
    { to: '/dashboard/invoices', icon: Receipt, label: TRANSLATIONS.invoices[lang] },
    { action: handleLogout, icon: LogOut, label: TRANSLATIONS.logout[lang] },
  ];

  return (
    <div ref={ref} className="relative flex items-center gap-2">
      <Link
        to="/dashboard/notifications"
        className="relative p-2 text-[#1a3f71] hover:text-[#d5af34] hover:bg-slate-50 rounded-lg transition-colors"
        title={TRANSLATIONS.notifications[lang]}
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] flex items-center justify-center bg-[#d5af34] text-[#1a3f71] text-[10px] font-black rounded-full px-1">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </Link>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 p-1 pr-2 rounded-full hover:bg-slate-50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#d5af34]"
        aria-expanded={open}
        aria-haspopup="true"
      >
        <div
          className="w-9 h-9 rounded-full bg-[#1a3f71] text-white flex items-center justify-center font-black text-sm shrink-0"
          style={{ background: 'linear-gradient(135deg, #1a3f71 0%, #2d5a9e 100%)' }}
        >
          {initials}
        </div>
        <ChevronDown
          size={16}
          className={`text-slate-600 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-56 bg-white shadow-xl rounded-[15px] py-2 z-50 border border-slate-100 overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-100">
            <p className="text-sm font-black text-[#1a3f71] truncate">{user.name}</p>
            <p className="text-xs text-slate-500 truncate">{user.email}</p>
          </div>
          {menuItems.map((item, i) =>
            item.to ? (
              <Link
                key={i}
                to={item.to}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-[#f4f7fa] hover:text-[#1a3f71] transition-colors"
              >
                <item.icon size={16} className="text-[#d5af34] shrink-0" />
                {item.label}
              </Link>
            ) : (
              <button
                key={i}
                onClick={() => item.action?.()}
                className="w-full flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-red-50 hover:text-red-700 transition-colors text-left"
              >
                <item.icon size={16} className="shrink-0" />
                {item.label}
              </button>
            )
          )}
        </div>
      )}
    </div>
  );
};

export default ProfileDropdown;
