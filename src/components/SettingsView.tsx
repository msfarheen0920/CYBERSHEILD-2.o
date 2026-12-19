import React, { useState } from 'react';
import { Sun, Moon, CheckCircle2, LogIn, LogOut } from 'lucide-react';
import type { TranslationDict } from '../i18n/translations';
import type { Language, ThemeMode } from '../lib/firestoreValidation';

interface SettingsViewProps {
  t: TranslationDict;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
  alertsEnabled: boolean;
  onToggleAlerts: (enabled: boolean) => void;
  displayName: string;
  onSaveProfile: (name: string) => Promise<void>;
  serverStatus: { geminiConfigured: boolean; safeBrowsingConfigured: boolean } | null;
  user: { displayName?: string | null; email?: string | null } | null;
  onSignIn: () => void;
  onSignOut: () => void;
  onResetLocal: () => void;
}

export function SettingsView({
  t,
  language,
  onChangeLanguage,
  theme,
  onChangeTheme,
  alertsEnabled,
  onToggleAlerts,
  displayName,
  onSaveProfile,
  serverStatus,
  user,
  onSignIn,
  onSignOut,
  onResetLocal,
}: SettingsViewProps) {
  const [nameInput, setNameInput] = useState(displayName);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [resetMsg, setResetMsg] = useState<string | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavedMsg(null);
    await onSaveProfile(nameInput);
    setSavedMsg(t.settings.profileSaved);
  };

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#080D1B] dark:text-white">
          {t.settings.title}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          {t.settings.subtitle}
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Appearance */}
        <section className="cyber-glass rounded-2xl p-6 space-y-4">
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-[#080D1B] dark:text-white">
              {t.settings.appearanceTitle}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">{t.settings.appearanceDesc}</p>
          </div>
          <div className="inline-flex p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800 gap-1">
            <button
              type="button"
              onClick={() => onChangeTheme('dark')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                theme === 'dark'
                  ? 'bg-white dark:bg-[#101A30] text-[#080D1B] dark:text-[#00E5FF] shadow-xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <Moon className="w-4 h-4" />
              {t.common.darkMode}
            </button>
            <button
              type="button"
              onClick={() => onChangeTheme('light')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                theme === 'light'
                  ? 'bg-white dark:bg-[#101A30] text-[#080D1B] shadow-xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <Sun className="w-4 h-4" />
              {t.common.lightMode}
            </button>
          </div>
        </section>

        {/* Language */}
        <section className="cyber-glass rounded-2xl p-6 space-y-4">
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-[#080D1B] dark:text-white">
              {t.settings.languageTitle}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">{t.settings.languageDesc}</p>
          </div>
          <div className="inline-flex flex-wrap p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800 gap-1">
            {(
              [
                { code: 'en', label: 'English' },
                { code: 'te', label: 'తెలుగు' },
                { code: 'hi', label: 'हिन्दी' },
              ] as const
            ).map(({ code, label }) => (
              <button
                key={code}
                type="button"
                onClick={() => onChangeLanguage(code)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  language === code
                    ? 'bg-white dark:bg-[#101A30] text-[#2563FF] dark:text-[#00E5FF] shadow-xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </section>

        {/* Profile & alerts */}
        <section className="cyber-glass rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-[#080D1B] dark:text-white">
            {t.settings.profileTitle}
          </h2>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="pref-name" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                {t.settings.displayNameLabel}
              </label>
              <input
                id="pref-name"
                type="text"
                maxLength={100}
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-[#080D1B] border border-slate-300 dark:border-slate-700 text-[#080D1B] dark:text-white"
              />
            </div>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={alertsEnabled}
                onChange={(e) => onToggleAlerts(e.target.checked)}
                className="mt-1 accent-[#2563FF] w-4 h-4"
              />
              <span className="space-y-0.5">
                <span className="block text-sm font-medium text-[#080D1B] dark:text-slate-100">
                  {t.settings.alertsTitle}
                </span>
                <span className="block text-xs text-slate-500 dark:text-slate-400">
                  {t.settings.alertsDesc}
                </span>
              </span>
            </label>

            {savedMsg && (
              <p className="text-xs text-emerald-700 dark:text-[#39FF88] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                {savedMsg}
              </p>
            )}

            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#2563FF] text-white text-sm font-semibold hover:bg-blue-600 transition-colors"
            >
              {t.settings.saveProfileBtn}
            </button>
          </form>
        </section>

        {/* Account & integrations */}
        <section className="cyber-glass rounded-2xl p-6 space-y-5">
          <div className="space-y-2">
            <h2 className="font-display text-lg font-bold text-[#080D1B] dark:text-white">
              {t.settings.accountTitle}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">{t.settings.authHint}</p>
            {user ? (
              <div className="flex items-center justify-between gap-3 pt-1">
                <span className="text-sm text-[#080D1B] dark:text-slate-200 truncate">
                  {user.email || user.displayName}
                </span>
                <button
                  type="button"
                  onClick={onSignOut}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  {t.common.signOut}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onSignIn}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2563FF] text-white text-sm font-medium hover:bg-blue-600"
              >
                <LogIn className="w-4 h-4" />
                {t.common.signIn}
              </button>
            )}
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
            <h3 className="text-sm font-semibold text-[#080D1B] dark:text-white">
              {t.settings.integrationsTitle}
            </h3>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600 dark:text-slate-300">{t.settings.geminiStatusLabel}</span>
              <span
                className={`font-medium ${
                  serverStatus?.geminiConfigured
                    ? 'text-emerald-700 dark:text-[#39FF88]'
                    : 'text-amber-700 dark:text-[#FFD43B]'
                }`}
              >
                {serverStatus?.geminiConfigured ? t.settings.configured : t.settings.notConfigured}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600 dark:text-slate-300">{t.settings.safeBrowsingStatusLabel}</span>
              <span
                className={`font-medium ${
                  serverStatus?.safeBrowsingConfigured
                    ? 'text-emerald-700 dark:text-[#39FF88]'
                    : 'text-amber-700 dark:text-[#FFD43B]'
                }`}
              >
                {serverStatus?.safeBrowsingConfigured ? t.settings.configured : t.settings.notConfigured}
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <button
              type="button"
              onClick={() => {
                onResetLocal();
                setResetMsg(t.settings.resetConfirm);
              }}
              className="text-xs font-medium text-red-600 dark:text-red-400 hover:underline"
            >
              {t.settings.resetLocalBtn}
            </button>
            {resetMsg && <p className="text-xs text-slate-500 dark:text-slate-400">{resetMsg}</p>}
          </div>
        </section>
      </div>
    </div>
  );
}
