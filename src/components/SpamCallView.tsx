import React, { useState } from 'react';
import {
  PhoneOff,
  Search,
  AlertTriangle,
  ShieldCheck,
  Info,
  CheckCircle2,
  LogIn,
} from 'lucide-react';
import type { TranslationDict } from '../i18n/translations';
import {
  ALLOWED_SPAM_CATEGORIES,
  VALIDATION_LIMITS,
  type SpamCategory,
} from '../lib/firestoreValidation';
import {
  classifySpamReportCount,
  validateAndNormalizePhone,
} from '../utils/phoneValidator';
import {
  createSpamReport,
  searchSpamReportsByPhone,
  type SpamReportRecord,
} from '../lib/cyberStore';

interface SpamCallViewProps {
  t: TranslationDict;
  userUid: string | null;
  onSignIn: () => void;
}

const COUNTRY_CODES = ['+91', '+1', '+44', '+61', '+65', '+971', '+49', '+33'];

export function SpamCallView({ t, userUid, onSignIn }: SpamCallViewProps) {
  const [countryCode, setCountryCode] = useState('+91');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [searchedPhone, setSearchedPhone] = useState<string | null>(null);
  const [reports, setReports] = useState<SpamReportRecord[]>([]);

  const [reportCategory, setReportCategory] = useState<SpamCategory>('otp_scam');
  const [reportSummary, setReportSummary] = useState('');
  const [reportPhone, setReportPhone] = useState('');
  const [reportCode, setReportCode] = useState('+91');
  const [submitting, setSubmitting] = useState(false);
  const [reportError, setReportError] = useState<string | null>(null);
  const [reportSuccess, setReportSuccess] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setSearchError(null);
    setSearchedPhone(null);

    const normalized = validateAndNormalizePhone(countryCode, phoneNumber);
    if (!normalized.ok || !normalized.normalized) {
      setSearchError(normalized.error || 'Enter a valid phone number.');
      return;
    }

    setSearching(true);
    try {
      const results = await searchSpamReportsByPhone(normalized.normalized);
      setReports(results);
      setSearchedPhone(normalized.normalized);
    } catch {
      setSearchError('Could not query community spam reports right now. Please try again.');
    } finally {
      setSearching(false);
    }
  };

  const handleSubmitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    setReportError(null);
    setReportSuccess(null);

    if (!userUid) {
      setReportError(t.spam.signInRequiredToReport);
      return;
    }

    const normalized = validateAndNormalizePhone(reportCode, reportPhone);
    if (!normalized.ok || !normalized.normalized || !normalized.countryCode) {
      setReportError(normalized.error || 'Invalid phone number.');
      return;
    }

    const cleanSummary = reportSummary.trim();
    if (cleanSummary.length < VALIDATION_LIMITS.SPAM_SUMMARY_MIN) {
      setReportError(`Please write at least ${VALIDATION_LIMITS.SPAM_SUMMARY_MIN} characters describing the call.`);
      return;
    }

    setSubmitting(true);
    try {
      const created = await createSpamReport(userUid, {
        normalizedPhone: normalized.normalized,
        countryCode: normalized.countryCode,
        category: reportCategory,
        summary: cleanSummary,
      });
      setReportSuccess(t.spam.reportSuccess);
      setReportSummary('');
      if (searchedPhone === normalized.normalized) {
        setReports((prev) => [created, ...prev]);
      }
    } catch {
      setReportError('Could not save your report. Make sure your account email is verified.');
    } finally {
      setSubmitting(false);
    }
  };

  const classification = classifySpamReportCount(reports.length);

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#080D1B] dark:text-white">
          {t.spam.title}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          {t.spam.subtitle}
        </p>
      </header>

      {/* Honest technical limitation notice */}
      <div className="cyber-glass rounded-2xl p-5 flex items-start gap-3">
        <Info className="w-5 h-5 text-[#2563FF] dark:text-[#00E5FF] shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="text-sm font-semibold text-[#080D1B] dark:text-white">{t.spam.limitationTitle}</p>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{t.spam.limitationBody}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Lookup tool */}
        <section className="lg:col-span-6 cyber-glass rounded-2xl p-6 space-y-5">
          <h2 className="font-display text-lg font-bold text-[#080D1B] dark:text-white">
            {t.spam.lookupTitle}
          </h2>
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <label htmlFor="lookup-cc" className="block text-xs font-medium text-slate-600 dark:text-slate-300">
                  {t.spam.countryCodeLabel}
                </label>
                <select
                  id="lookup-cc"
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl font-mono text-sm bg-slate-50 dark:bg-[#080D1B] border border-slate-300 dark:border-slate-700 text-[#080D1B] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#2563FF]"
                >
                  {COUNTRY_CODES.map((cc) => (
                    <option key={cc} value={cc}>
                      {cc}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2 space-y-1.5">
                <label htmlFor="lookup-phone" className="block text-xs font-medium text-slate-600 dark:text-slate-300">
                  {t.spam.phoneLabel}
                </label>
                <input
                  id="lookup-phone"
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder={t.spam.phonePlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-xl font-mono text-sm bg-slate-50 dark:bg-[#080D1B] border border-slate-300 dark:border-slate-700 text-[#080D1B] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563FF]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={searching}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563FF] text-white text-sm font-semibold hover:bg-blue-600 disabled:opacity-60 transition-colors"
            >
              <Search className="w-4 h-4" />
              {searching ? t.spam.lookingUp : t.spam.lookupBtn}
            </button>
          </form>

          {searchError && (
            <p role="alert" className="text-sm text-red-600 dark:text-red-400">
              {searchError}
            </p>
          )}

          {searchedPhone && (
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-4" aria-live="polite">
              <div className="flex items-start gap-3">
                {classification === 'NO_REPORTS' ? (
                  <ShieldCheck className="w-6 h-6 text-emerald-600 dark:text-[#39FF88] shrink-0 mt-0.5" />
                ) : classification === 'COMMUNITY_SUSPICIOUS' ? (
                  <AlertTriangle className="w-6 h-6 text-amber-600 dark:text-[#FFD43B] shrink-0 mt-0.5" />
                ) : (
                  <PhoneOff className="w-6 h-6 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                )}
                <div className="space-y-1">
                  <p className="font-mono text-sm font-semibold text-[#080D1B] dark:text-white">
                    {searchedPhone}
                  </p>
                  <p
                    className={`text-sm font-semibold ${
                      classification === 'NO_REPORTS'
                        ? 'text-emerald-700 dark:text-[#39FF88]'
                        : classification === 'COMMUNITY_SUSPICIOUS'
                          ? 'text-amber-700 dark:text-[#FFD43B]'
                          : 'text-red-600 dark:text-red-400'
                    }`}
                  >
                    {classification === 'NO_REPORTS'
                      ? t.spam.noReports
                      : classification === 'COMMUNITY_SUSPICIOUS'
                        ? t.spam.suspiciousReports
                        : t.spam.highRiskReports}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {t.spam.reportsCountLabel}: {reports.length}
                  </p>
                </div>
              </div>

              {reports.length > 0 && (
                <ul className="space-y-3 pt-2">
                  {reports.map((rep) => (
                    <li
                      key={rep.id}
                      className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#080D1B] border border-slate-200 dark:border-slate-800 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-medium text-[#080D1B] dark:text-slate-200">
                          {t.spam.categories[rep.category] || rep.category}
                        </span>
                        <span className="tabular-nums font-mono">
                          {new Date(rep.createdAtIso).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-300">{rep.summary}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </section>

        {/* Report submission */}
        <section className="lg:col-span-6 cyber-glass rounded-2xl p-6 space-y-5">
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-[#080D1B] dark:text-white">
              {t.spam.reportTitle}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">{t.spam.reportSubtitle}</p>
          </div>

          {!userUid ? (
            <div className="rounded-xl p-5 bg-slate-50 dark:bg-[#080D1B] border border-slate-200 dark:border-slate-800 space-y-3">
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {t.spam.signInRequiredToReport}
              </p>
              <button
                type="button"
                onClick={onSignIn}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2563FF] text-white text-sm font-medium hover:bg-blue-600 transition-colors"
              >
                <LogIn className="w-4 h-4" />
                {t.common.signIn}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmitReport} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <label htmlFor="rep-cc" className="block text-xs font-medium text-slate-600 dark:text-slate-300">
                    {t.spam.countryCodeLabel}
                  </label>
                  <select
                    id="rep-cc"
                    value={reportCode}
                    onChange={(e) => setReportCode(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl font-mono text-sm bg-slate-50 dark:bg-[#080D1B] border border-slate-300 dark:border-slate-700 text-[#080D1B] dark:text-white"
                  >
                    {COUNTRY_CODES.map((cc) => (
                      <option key={cc} value={cc}>
                        {cc}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2 space-y-1.5">
                  <label htmlFor="rep-phone" className="block text-xs font-medium text-slate-600 dark:text-slate-300">
                    {t.spam.phoneLabel}
                  </label>
                  <input
                    id="rep-phone"
                    type="tel"
                    value={reportPhone}
                    onChange={(e) => setReportPhone(e.target.value)}
                    placeholder={t.spam.phonePlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl font-mono text-sm bg-slate-50 dark:bg-[#080D1B] border border-slate-300 dark:border-slate-700 text-[#080D1B] dark:text-white"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="rep-category" className="block text-xs font-medium text-slate-600 dark:text-slate-300">
                  {t.spam.categoryLabel}
                </label>
                <select
                  id="rep-category"
                  value={reportCategory}
                  onChange={(e) => setReportCategory(e.target.value as SpamCategory)}
                  className="w-full px-3 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-[#080D1B] border border-slate-300 dark:border-slate-700 text-[#080D1B] dark:text-white"
                >
                  {ALLOWED_SPAM_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {t.spam.categories[cat]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="rep-summary" className="block text-xs font-medium text-slate-600 dark:text-slate-300">
                  {t.spam.summaryLabel}
                </label>
                <textarea
                  id="rep-summary"
                  rows={3}
                  maxLength={VALIDATION_LIMITS.SPAM_SUMMARY_MAX}
                  value={reportSummary}
                  onChange={(e) => setReportSummary(e.target.value)}
                  placeholder={t.spam.summaryPlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-[#080D1B] border border-slate-300 dark:border-slate-700 text-[#080D1B] dark:text-white resize-none"
                />
              </div>

              {reportError && (
                <p role="alert" className="text-sm text-red-600 dark:text-red-400">
                  {reportError}
                </p>
              )}
              {reportSuccess && (
                <p className="text-sm text-emerald-700 dark:text-[#39FF88] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{reportSuccess}</span>
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2.5 rounded-xl bg-[#2563FF] text-white text-sm font-semibold hover:bg-blue-600 disabled:opacity-60 transition-colors"
              >
                {submitting ? t.spam.submittingReport : t.spam.submitReportBtn}
              </button>
            </form>
          )}
        </section>
      </div>

      {/* Prevention tips */}
      <section className="cyber-glass rounded-2xl p-6 space-y-4">
        <h2 className="font-display text-lg font-bold text-[#080D1B] dark:text-white">
          {t.spam.tipsTitle}
        </h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-600 dark:text-slate-300">
          {t.spam.tips.map((tip, i) => (
            <li key={i} className="flex items-start gap-2.5 leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-[#39FF88] shrink-0 mt-1" />
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
