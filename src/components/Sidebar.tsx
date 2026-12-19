import React from 'react';
import {
  LayoutDashboard,
  Link2,
  PhoneOff,
  KeyRound,
  EyeOff,
  GraduationCap,
  Bot,
  LifeBuoy,
  History,
  Settings,
  X,
  LogIn,
  LogOut,
} from 'lucide-react';
import type { NavSection, TranslationDict } from '../i18n/translations';

interface SidebarProps {
  active: NavSection;
  onSelect: (section: NavSection) => void;
  t: TranslationDict;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  user: { displayName?: string | null; email?: string | null; photoURL?: string | null } | null;
  onSignIn: () => void;
  onSignOut: () => void;
}

const NAV_ITEMS: Array<{ id: NavSection; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'dashboard', icon: LayoutDashboard },
  { id: 'phishing', icon: Link2 },
  { id: 'spam', icon: PhoneOff },
  { id: 'password', icon: KeyRound },
  { id: 'privacy', icon: EyeOff },
  { id: 'academy', icon: GraduationCap },
  { id: 'assistant', icon: Bot },
  { id: 'incident', icon: LifeBuoy },
  { id: 'history', icon: History },
  { id: 'settings', icon: Settings },
];

export function CyberLogoMark({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 3L5 8.5V17.4C5 25.1 10.5 31.3 18 33.5C25.5 31.3 31 25.1 31 17.4V8.5L18 3Z"
        className="fill-[#2563FF]/15 stroke-[#2563FF] dark:stroke-[#00E5FF]"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M18 8.5L10.5 11.7V17.1C10.5 22.1 13.7 26.2 18 27.8C22.3 26.2 25.5 22.1 25.5 17.1V11.7L18 8.5Z"
        className="stroke-[#2563FF] dark:stroke-[#00E5FF]"
        strokeWidth="1.5"
        strokeOpacity="0.65"
      />
      <path
        d="M14.2 17.8L16.8 20.4L22.2 14.8"
        className="stroke-[#16A34A] dark:stroke-[#39FF88]"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Sidebar({
  active,
  onSelect,
  t,
  isOpenMobile,
  onCloseMobile,
  user,
  onSignIn,
  onSignOut,
}: SidebarProps) {
  const handleSelect = (section: NavSection) => {
    onSelect(section);
    onCloseMobile();
  };

  const content = (
    <div className="flex flex-col h-full bg-white dark:bg-[#0B1224] border-r border-slate-200 dark:border-slate-800/80">
      {/* Brand header */}
      <div className="flex items-center justify-between px-5 h-16 border-b border-slate-200 dark:border-slate-800/80 shrink-0">
        <button
          type="button"
          onClick={() => handleSelect('dashboard')}
          className="flex items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563FF] rounded-lg"
        >
          <CyberLogoMark className="w-8 h-8 shrink-0" />
          <span className="font-display font-bold text-lg tracking-tight text-[#080D1B] dark:text-white whitespace-nowrap">
            {t.brandName}
          </span>
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label={t.common.close}
          className="lg:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Primary navigation */}
      <nav aria-label="Main navigation" className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {NAV_ITEMS.map(({ id, icon: Icon }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleSelect(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563FF] ${
                isActive
                  ? 'bg-[#2563FF]/10 text-[#1D4ED8] dark:bg-[#00E5FF]/12 dark:text-[#00E5FF]'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-[#080D1B] dark:hover:text-white'
              }`}
            >
              <Icon className="w-[18px] h-[18px] shrink-0" />
              <span className="truncate">{t.nav[id]}</span>
            </button>
          );
        })}
      </nav>

      {/* Account footer */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800/80 shrink-0">
        {user ? (
          <div className="space-y-3">
            <div className="flex items-center gap-3 min-w-0">
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.displayName || 'User avatar'}
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 rounded-full object-cover shrink-0 border border-slate-200 dark:border-slate-700"
                />
              ) : (
                <div className="w-9 h-9 rounded-full bg-[#2563FF]/15 text-[#2563FF] dark:text-[#00E5FF] flex items-center justify-center font-semibold text-sm shrink-0">
                  {(user.displayName || user.email || 'U').charAt(0).toUpperCase()}
                </div>
              )}
              <div className="min-w-0">
                <p className="text-sm font-medium text-[#080D1B] dark:text-white truncate">
                  {user.displayName || t.common.signedInAs}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  {t.common.cloudSynced}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onSignOut}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              {t.common.signOut}
            </button>
          </div>
        ) : (
          <div className="space-y-2.5">
            <p className="text-xs text-slate-500 dark:text-slate-400">{t.common.guestMode}</p>
            <button
              type="button"
              onClick={onSignIn}
              className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium bg-[#2563FF] text-white hover:bg-blue-600 transition-colors"
            >
              <LogIn className="w-4 h-4" />
              {t.common.signIn}
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 h-screen sticky top-0">
        {content}
      </aside>

      {/* Mobile drawer */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <button
            type="button"
            aria-label={t.common.close}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <aside className="relative w-72 max-w-[85vw] h-full z-10 shadow-2xl">
            {content}
          </aside>
        </div>
      )}
    </>
  );
}
