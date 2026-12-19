import React from 'react';
import {
  Check,
  EyeOff,
  Users,
  Database,
  Globe,
  Sliders,
  Smartphone,
  MapPin,
  Cookie,
  UserCheck,
  Lock,
} from 'lucide-react';
import type { TranslationDict } from '../i18n/translations';
import type { Language } from '../lib/firestoreValidation';
import { PRIVACY_TOPICS, SECURITY_CHECKLIST } from '../data/privacyAndTipsData';

interface PrivacyCenterViewProps {
  t: TranslationDict;
  language: Language;
  completedChecklist: string[];
  onToggleChecklist: (itemId: string) => void;
}

const PRIVACY_BANNER = '/src/assets/images/privacy_center_banner_1797691922429.jpg';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  EyeOff,
  Users,
  Database,
  Globe,
  Sliders,
  Smartphone,
  MapPin,
  Cookie,
  UserCheck,
  Lock,
};

export function PrivacyCenterView({
  t,
  language,
  completedChecklist,
  onToggleChecklist,
}: PrivacyCenterViewProps) {
  return (
    <div className="space-y-8">
      {/* Visual header banner */}
      <section className="relative rounded-2xl overflow-hidden bg-[#080D1B] border border-slate-200 dark:border-slate-800 min-h-[190px] flex items-end">
        <img
          src={PRIVACY_BANNER}
          alt="Abstract layered privacy vault"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080D1B] via-[#080D1B]/70 to-transparent" />
        <div className="relative z-10 p-6 sm:p-8 space-y-2 max-w-3xl">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            {t.privacy.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            {t.privacy.subtitle}
          </p>
        </div>
      </section>

      {/* Interactive privacy checklist */}
      <section className="cyber-glass rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold text-[#080D1B] dark:text-white">
              {t.privacy.checklistTitle}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.privacy.checklistSubtitle}
            </p>
          </div>
          <span className="font-mono text-sm font-semibold tabular-nums text-[#2563FF] dark:text-[#00E5FF]">
            {completedChecklist.length}/{SECURITY_CHECKLIST.length}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {SECURITY_CHECKLIST.map((item) => {
            const checked = completedChecklist.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={checked}
                onClick={() => onToggleChecklist(item.id)}
                className={`p-4 rounded-xl border text-left flex items-start gap-3 transition-colors ${
                  checked
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900'
                    : 'bg-slate-50 dark:bg-[#080D1B]/60 border-slate-200 dark:border-slate-800 hover:border-[#2563FF]'
                }`}
              >
                <span
                  className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                    checked
                      ? 'bg-emerald-600 border-emerald-600 dark:bg-[#39FF88] dark:border-[#39FF88] text-white dark:text-[#080D1B]'
                      : 'border-slate-300 dark:border-slate-600'
                  }`}
                >
                  {checked && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                </span>
                <span className="space-y-0.5">
                  <span className="block text-sm font-medium text-[#080D1B] dark:text-slate-100">
                    {item.label[language]}
                  </span>
                  <span className="block text-xs text-slate-500 dark:text-slate-400">
                    {item.detail[language]}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 10 Privacy guide cards */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-[#080D1B] dark:text-white">
          {t.privacy.topicsTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PRIVACY_TOPICS.map((topic) => {
            const Icon = ICON_MAP[topic.icon] || EyeOff;
            return (
              <article key={topic.id} className="cyber-glass rounded-2xl p-6 space-y-3">
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5 text-violet-600 dark:text-[#9B5CFF] shrink-0" />
                  <h3 className="font-display text-base font-bold text-[#080D1B] dark:text-white">
                    {topic.title[language]}
                  </h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {topic.summary[language]}
                </p>
                <ul className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
                  {topic.tips[language].map((tip, i) => (
                    <li key={i} className="flex items-start gap-2 leading-relaxed">
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-[#39FF88] shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
