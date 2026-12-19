import React from 'react';
import {
  Link2,
  PhoneOff,
  KeyRound,
  EyeOff,
  GraduationCap,
  Bot,
  LifeBuoy,
  History,
  Check,
  ArrowRight,
  AlertTriangle,
  ShieldCheck,
  Info,
} from 'lucide-react';
import type { NavSection, TranslationDict } from '../i18n/translations';
import type { Language } from '../lib/firestoreValidation';
import type { ScanRecord } from '../lib/cyberStore';
import { DAILY_TIPS, SECURITY_CHECKLIST } from '../data/privacyAndTipsData';
import { calculateSafetyReadiness } from '../utils/securityScore';

interface DashboardViewProps {
  t: TranslationDict;
  language: Language;
  displayName: string | null;
  onNavigate: (section: NavSection) => void;
  scans: ScanRecord[];
  completedChecklist: string[];
  onToggleChecklist: (itemId: string) => void;
  completedModulesCount: number;
  totalModulesCount: number;
  alertsEnabled: boolean;
  serverStatus: { geminiConfigured: boolean; safeBrowsingConfigured: boolean } | null;
  isSignedIn: boolean;
}

const HERO_IMAGE = '/src/assets/images/cyber_shield_hero_1797691922149.jpg';

export function DashboardView({
  t,
  language,
  displayName,
  onNavigate,
  scans,
  completedChecklist,
  onToggleChecklist,
  completedModulesCount,
  totalModulesCount,
  alertsEnabled,
  serverStatus,
  isSignedIn,
}: DashboardViewProps) {
  const readiness = calculateSafetyReadiness({
    completedChecklistCount: completedChecklist.length,
    totalChecklistCount: SECURITY_CHECKLIST.length,
    completedAcademyModules: completedModulesCount,
    totalAcademyModules: totalModulesCount,
    mfaEnabledConfirmed: completedChecklist.includes('mfa_email'),
    scansPerformed: scans.length,
  });

  const dayIndex = new Date().getDate() % DAILY_TIPS[language].length;
  const dailyTip = DAILY_TIPS[language][dayIndex];

  const quickTools: Array<{
    id: NavSection;
    title: string;
    icon: React.ComponentType<{ className?: string }>;
    accentClass: string;
  }> = [
    { id: 'phishing', title: t.nav.phishing, icon: Link2, accentClass: 'text-[#2563FF] dark:text-[#00E5FF]' },
    { id: 'spam', title: t.nav.spam, icon: PhoneOff, accentClass: 'text-amber-600 dark:text-[#FFD43B]' },
    { id: 'password', title: t.nav.password, icon: KeyRound, accentClass: 'text-emerald-600 dark:text-[#39FF88]' },
    { id: 'privacy', title: t.nav.privacy, icon: EyeOff, accentClass: 'text-violet-600 dark:text-[#9B5CFF]' },
    { id: 'academy', title: t.nav.academy, icon: GraduationCap, accentClass: 'text-[#2563FF] dark:text-[#60A5FA]' },
    { id: 'assistant', title: t.nav.assistant, icon: Bot, accentClass: 'text-pink-600 dark:text-[#FF3CAC]' },
    { id: 'incident', title: t.nav.incident, icon: LifeBuoy, accentClass: 'text-red-600 dark:text-red-400' },
    { id: 'history', title: t.nav.history, icon: History, accentClass: 'text-slate-700 dark:text-slate-300' },
  ];

  const alerts: Array<{ id: string; text: string; tone: 'warn' | 'info' | 'ok' }> = [];
  if (serverStatus && !serverStatus.safeBrowsingConfigured) {
    alerts.push({ id: 'sb', text: t.dashboard.alertThreatIntelOff, tone: 'info' });
  }
  if (serverStatus && !serverStatus.geminiConfigured) {
    alerts.push({ id: 'ai', text: t.dashboard.alertAiOff, tone: 'warn' });
  }
  if (!isSignedIn) {
    alerts.push({ id: 'auth', text: t.dashboard.alertVerifyAccount, tone: 'info' });
  }
  if (alerts.length === 0) {
    alerts.push({ id: 'ok', text: t.dashboard.alertAllReady, tone: 'ok' });
  }

  const circleRadius = 46;
  const circumference = 2 * Math.PI * circleRadius;
  const strokeDashoffset =
    readiness.score === null
      ? circumference
      : circumference - (readiness.score / 100) * circumference;

  return (
    <div className="space-y-8">
      {/* Hero section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 cyber-glass cyber-neon-border rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-balance text-[#080D1B] dark:text-white leading-tight">
              {t.dashboard.welcome}
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              {displayName
                ? t.dashboard.greetingUser.replace('{name}', displayName)
                : t.dashboard.greetingGuest}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
              {t.dashboard.heroSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('phishing')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563FF] text-white text-sm font-semibold hover:bg-blue-600 transition-colors whitespace-nowrap"
            >
              <Link2 className="w-4 h-4" />
              {t.dashboard.scanQuickCta}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('assistant')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/90 text-[#080D1B] dark:text-slate-100 text-sm font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors whitespace-nowrap border border-slate-200 dark:border-slate-700"
            >
              <Bot className="w-4 h-4" />
              {t.dashboard.askAiCta}
            </button>
          </div>
        </div>

        {/* Hero visual + honest readiness indicator */}
        <div className="lg:col-span-5 relative rounded-2xl overflow-hidden bg-[#080D1B] border border-slate-200 dark:border-slate-800 min-h-[250px] flex flex-col justify-end">
          <img
            src={HERO_IMAGE}
            alt="Geometric digital shield"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080D1B] via-[#080D1B]/70 to-transparent" />

          <div className="relative z-10 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 flex items-center justify-center">
              <svg className="w-24 h-24 sm:w-28 sm:h-28 -rotate-90" viewBox="0 0 112 112" aria-hidden="true">
                <circle
                  cx="56"
                  cy="56"
                  r={circleRadius}
                  fill="none"
                  stroke="rgba(148,163,184,0.22)"
                  strokeWidth="8"
                />
                <circle
                  cx="56"
                  cy="56"
                  r={circleRadius}
                  fill="none"
                  stroke={
                    readiness.score === null
                      ? '#475569'
                      : readiness.score >= 70
                        ? '#39FF88'
                        : '#00E5FF'
                  }
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-all duration-500"
                />
              </svg>
              <span className="absolute font-mono text-2xl font-semibold text-white tabular-nums">
                {readiness.score === null ? '—' : `${readiness.score}%`}
              </span>
            </div>

            <div className="space-y-1.5 min-w-0">
              <p className="text-sm font-semibold text-white">
                {t.dashboard.readinessTitle}
              </p>
              <p className="text-xs text-slate-300 leading-relaxed">
                {readiness.score === null
                  ? t.dashboard.readinessNoData
                  : `${readiness.completedActions} / ${readiness.totalPossibleActions}`}
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                {t.dashboard.readinessDesc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Real metric strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="cyber-glass rounded-xl p-5 flex items-baseline justify-between">
          <span className="text-sm text-slate-600 dark:text-slate-400">{t.dashboard.checklistLabel}</span>
          <span className="font-mono text-2xl font-semibold text-[#080D1B] dark:text-white tabular-nums">
            {completedChecklist.length}/{SECURITY_CHECKLIST.length}
          </span>
        </div>
        <div className="cyber-glass rounded-xl p-5 flex items-baseline justify-between">
          <span className="text-sm text-slate-600 dark:text-slate-400">{t.dashboard.academyLabel}</span>
          <span className="font-mono text-2xl font-semibold text-[#080D1B] dark:text-white tabular-nums">
            {completedModulesCount}/{totalModulesCount}
          </span>
        </div>
        <div className="cyber-glass rounded-xl p-5 flex items-baseline justify-between">
          <span className="text-sm text-slate-600 dark:text-slate-400">{t.dashboard.scansLabel}</span>
          <span className="font-mono text-2xl font-semibold text-[#080D1B] dark:text-white tabular-nums">
            {scans.length}
          </span>
        </div>
      </section>

      {/* Quick access tools */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-[#080D1B] dark:text-white">
          {t.dashboard.quickAccessTitle}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {quickTools.map(({ id, title, icon: Icon, accentClass }) => (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              className="group cyber-glass rounded-xl p-5 text-left transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563FF] flex flex-col justify-between gap-4"
            >
              <Icon className={`w-6 h-6 ${accentClass}`} />
              <div className="flex items-center justify-between gap-2 w-full">
                <span className="text-sm font-semibold text-[#080D1B] dark:text-white">{title}</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#2563FF] dark:group-hover:text-[#00E5FF] transition-colors shrink-0" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Two-column row: Daily tip + Alerts + Checklist */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 cyber-glass rounded-2xl p-6 space-y-4">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-display text-lg font-bold text-[#080D1B] dark:text-white">
              {t.dashboard.checklistTitle}
            </h2>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {completedChecklist.length}/{SECURITY_CHECKLIST.length}
            </span>
          </div>
          <ul className="divide-y divide-slate-200 dark:divide-slate-800">
            {SECURITY_CHECKLIST.map((item) => {
              const checked = completedChecklist.includes(item.id);
              return (
                <li key={item.id} className="py-3 first:pt-1 last:pb-1">
                  <button
                    type="button"
                    onClick={() => onToggleChecklist(item.id)}
                    className="w-full flex items-start gap-3 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563FF] rounded-lg"
                    aria-pressed={checked}
                  >
                    <span
                      className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                        checked
                          ? 'bg-[#2563FF] border-[#2563FF] dark:bg-[#00E5FF] dark:border-[#00E5FF] text-white dark:text-[#080D1B]'
                          : 'border-slate-300 dark:border-slate-600 group-hover:border-[#2563FF]'
                      }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                    </span>
                    <span className="space-y-0.5">
                      <span
                        className={`block text-sm font-medium ${
                          checked
                            ? 'line-through text-slate-500 dark:text-slate-400'
                            : 'text-[#080D1B] dark:text-slate-100'
                        }`}
                      >
                        {item.label[language]}
                      </span>
                      <span className="block text-xs text-slate-500 dark:text-slate-400">
                        {item.detail[language]}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="lg:col-span-5 space-y-6">
          {/* Daily tip */}
          <div className="cyber-glass rounded-2xl p-6 space-y-3">
            <h2 className="font-display text-lg font-bold text-[#080D1B] dark:text-white">
              {t.dashboard.dailyTipTitle}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {dailyTip}
            </p>
          </div>

          {/* Alerts */}
          {alertsEnabled && (
            <div className="cyber-glass rounded-2xl p-6 space-y-3">
              <h2 className="font-display text-lg font-bold text-[#080D1B] dark:text-white">
                {t.dashboard.alertsTitle}
              </h2>
              <ul className="space-y-3">
                {alerts.map((alert) => (
                  <li key={alert.id} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                    {alert.tone === 'warn' && (
                      <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-[#FFD43B] shrink-0 mt-0.5" />
                    )}
                    {alert.tone === 'info' && (
                      <Info className="w-4 h-4 text-[#2563FF] dark:text-[#00E5FF] shrink-0 mt-0.5" />
                    )}
                    {alert.tone === 'ok' && (
                      <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-[#39FF88] shrink-0 mt-0.5" />
                    )}
                    <span className="leading-relaxed">{alert.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Recent scans */}
      <section className="cyber-glass rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-lg font-bold text-[#080D1B] dark:text-white">
            {t.dashboard.recentScansTitle}
          </h2>
          {scans.length > 0 && (
            <button
              type="button"
              onClick={() => onNavigate('history')}
              className="text-sm font-medium text-[#2563FF] dark:text-[#00E5FF] hover:underline whitespace-nowrap"
            >
              {t.dashboard.viewAllHistory}
            </button>
          )}
        </div>

        {scans.length === 0 ? (
          <div className="py-6 text-sm text-slate-500 dark:text-slate-400 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p>{t.dashboard.recentScansEmpty}</p>
            <button
              type="button"
              onClick={() => onNavigate('phishing')}
              className="px-4 py-2 rounded-lg bg-[#2563FF] text-white text-sm font-medium hover:bg-blue-600 transition-colors self-start whitespace-nowrap"
            >
              {t.dashboard.scanQuickCta}
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                  <th className="py-2 pr-4 font-medium">{t.history.urlLabel}</th>
                  <th className="py-2 px-4 font-medium">{t.history.riskLabel}</th>
                  <th className="py-2 px-4 font-medium">{t.history.sourceLabel}</th>
                  <th className="py-2 pl-4 font-medium text-right">{t.history.dateLabel}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
                {scans.slice(0, 5).map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-3 pr-4 font-mono text-xs text-[#080D1B] dark:text-slate-200 max-w-xs truncate">
                      {s.url}
                    </td>
                    <td className="py-3 px-4 font-semibold text-xs whitespace-nowrap">
                      <span
                        className={
                          s.riskLevel === 'SAFE'
                            ? 'text-emerald-700 dark:text-[#39FF88]'
                            : s.riskLevel === 'SUSPICIOUS'
                              ? 'text-amber-700 dark:text-[#FFD43B]'
                              : 'text-red-600 dark:text-red-400'
                        }
                      >
                        {s.riskLevel === 'SAFE'
                          ? t.phishing.riskSafe
                          : s.riskLevel === 'SUSPICIOUS'
                            ? t.phishing.riskSuspicious
                            : t.phishing.riskDangerous}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap">
                      {s.analysisSource === 'hybrid'
                        ? t.phishing.sourceHybrid
                        : s.analysisSource === 'threat_intel'
                          ? t.phishing.sourceThreatIntel
                          : t.phishing.sourceHeuristic}
                    </td>
                    <td className="py-3 pl-4 text-xs text-slate-500 dark:text-slate-400 text-right tabular-nums whitespace-nowrap">
                      {new Date(s.createdAtIso).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
