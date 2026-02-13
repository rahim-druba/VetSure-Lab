import React, { useState, useContext } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, FileText, FilePlus, Receipt, Users, Bell, Settings, LayoutDashboard, Inbox } from 'lucide-react';
import { LanguageContext } from '../../App';
import { TRANSLATIONS } from '../../constants';

const DASHBOARD_LINKS = [
  { to: '/dashboard', icon: LayoutDashboard, labelKey: 'dashboard' as const },
  { to: '/dashboard/submissions', icon: FileText, labelKey: 'mySubmissions' as const },
  { to: '/dashboard/form-inbox', icon: Inbox, labelKey: 'formInbox' as const },
  { to: '/application-submit', icon: FilePlus, labelKey: 'bookTest' as const },
  { to: '/dashboard/invoices', icon: Receipt, labelKey: 'invoices' as const },
  { to: '/vet-directory', icon: Users, labelKey: 'vetDirectory' as const },
  { to: '/dashboard/notifications', icon: Bell, labelKey: 'notifications' as const },
  { to: '/dashboard/settings', icon: Settings, labelKey: 'accountSettings' as const },
];

const DashboardLayout: React.FC = () => {
  const { lang } = useContext(LanguageContext);
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f4f7fa] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 w-56 min-h-screen bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between h-14 px-3 border-b border-slate-100 lg:border-0">
          <Link to="/dashboard" className="flex items-center">
            <span className="text-base font-bold text-[#1a3f71] tracking-tight uppercase">
              VetSure<span className="text-[#d5af34] ml-0.5"> Lab</span>
            </span>
          </Link>
            <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-md text-[#1a3f71] hover:bg-slate-50"
          >
            <X size={20} />
          </button>
        </div>
        <nav className="p-3 space-y-0.5">
          {DASHBOARD_LINKS.map(({ to, icon: Icon, labelKey }) => {
            const isActive =
              to === '/dashboard'
                ? location.pathname === '/dashboard'
                : location.pathname.startsWith(to);
            return (
              <Link
                key={to}
                to={to}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#1a3f71] text-white'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-[#1a3f71]'
                }`}
              >
                <Icon size={16} className="shrink-0" />
                {TRANSLATIONS[labelKey][lang]}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-slate-200 px-4 sm:px-5 lg:px-6 py-2">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-1.5 rounded-md text-[#1a3f71] hover:bg-slate-50"
            >
              <Menu size={20} />
            </button>
            <div className="flex-1 lg:flex-none" />
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-5 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
