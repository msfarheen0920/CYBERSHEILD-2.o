import React, { useState } from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  Lock,
  Unlock,
  Search,
  Info,
  X,
} from 'lucide-react';
import type { TranslationDict } from '../i18n/translations';
import type { ScanRecord } from '../lib/cyberStore';

interface ScanApiResponse {
  url: string;
  hostname: string;
  riskLevel: 'SAFE' | 'SUSPICIOUS' | 'DANGEROUS';
  riskScore: number;
  analysisSource: 'threat_intel' | 'heuristic' | 'hybrid';
  summary: string;
  reasons: string[];
  indicators: string[];
  recommendations: string[];
  httpsAvailable: boolean;
  isShortened: boolean;
  threatIntelChecked: boolean;
  threatIntelNote: string;
  threatIntelMatches: string[];
  tlsInfo?: { checked: boolean; valid?: boolean; issuer?: string; validTo?: string; error?: string };
  scannedAt: string;
}

interface PhishingDetectorViewProps {
  t: TranslationDict;
  onScanSaved: (result: Omit<ScanRecord, 'id' | 'ownerId' | 'createdAtIso' | 'sourceStorage'>) => Promise<'cloud' | 'local'>;
}

const SAMPLE_URLS = [
  'http://paypa1-secure-verify.xyz/login?account=update',
  'https://bit.ly/3example-link',
  'https://www.wikipedia.org',
];

export function PhishingDetectorView({ t, onScanSaved }: PhishingDetectorViewProps) {
  const [inputUrl, setInputUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ScanApiResponse | null>(null);
  const [storageState, setStorageState] = useState<'cloud' | 'local' | null>(null);

  const runScan = async (urlToScan: string) => {
    const trimmed = urlToScan.trim();
    if (!trimmed) {
      setError('Please enter a website URL.');
      return;
    }

    setLoading(true);
    setError(null);
    setStorageState(null);

    try {
      const response = await fetch('/api/scan-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: trimmed }),
      });
      const data = await response.json();
      if (!response.ok) {
        setResult(null);
        setError(data?.error || 'Could not analyze the submitted URL.');
        return;
      }

      const typed = data as ScanApiResponse;
      setResult(typed);

      const savedTo = await onScanSaved({
        url: typed.url,
        hostname: typed.hostname,
        riskLevel: typed.riskLevel,
        riskScore: typed.riskScore,
        analysisSource: typed.analysisSource,
        summary: typed.summary,
        reasons: typed.reasons,
        indicators: typed.indicators,
        recommendations: typed.recommendations,
        httpsAvailable: typed.httpsAvailable,
        isShortened: typed.isShortened,
        threatIntelChecked: typed.threatIntelChecked,
      });
      setStorageState(savedTo);
    } catch {
      setResult(null);
      setError('Network error while contacting the URL analyzer. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runScan(inputUrl);
  };

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#080D1B] dark:text-white">
          {t.phishing.title}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          {t.phishing.subtitle}
        </p>
      </header>

      {/* Scanner form */}
      <form onSubmit={handleSubmit} className="cyber-glass cyber-neon-border rounded-2xl p-6 space-y-4">
        <div className="space-y-2">
          <label
            htmlFor="phishing-url-input"
            className="block text-sm font-medium text-[#080D1B] dark:text-slate-100"
          >
            {t.phishing.inputLabel}
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              id="phishing-url-input"
              type="text"
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              placeholder={t.phishing.inputPlaceholder}
              autoComplete="off"
              spellCheck={false}
              className="flex-1 px-4 py-3 rounded-xl font-mono text-sm bg-slate-50 dark:bg-[#080D1B] border border-slate-300 dark:border-slate-700 text-[#080D1B] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563FF] dark:focus:ring-[#00E5FF]"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#2563FF] text-white text-sm font-semibold hover:bg-blue-600 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
            >
              <Search className="w-4 h-4" />
              {loading ? t.phishing.analyzingBtn : t.phishing.analyzeBtn}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>{t.phishing.examplesLabel}</span>
          {SAMPLE_URLS.map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => {
                setInputUrl(sample);
                void runScan(sample);
              }}
              className="font-mono underline hover:text-[#2563FF] dark:hover:text-[#00E5FF] break-all text-left"
            >
              {sample.replace(/^https?:\/\//, '').slice(0, 32)}
              {sample.replace(/^https?:\/\//, '').length > 32 ? '…' : ''}
            </button>
          ))}
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400 flex items-start gap-2">
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#2563FF] dark:text-[#00E5FF]" />
          <span>{t.phishing.demoNote}</span>
        </p>
      </form>

      {error && (
        <div
          role="alert"
          className="rounded-xl p-4 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 text-sm flex items-start gap-2.5"
        >
          <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {result && (
        <section className="space-y-5" aria-live="polite">
          {/* Verdict header card */}
          <div className="cyber-glass rounded-2xl p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="flex items-start gap-4 min-w-0">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                    result.riskLevel === 'SAFE'
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-[#39FF88]'
                      : result.riskLevel === 'SUSPICIOUS'
                        ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/70 dark:text-[#FFD43B]'
                        : 'bg-red-100 text-red-700 dark:bg-red-950/70 dark:text-red-400'
                  }`}
                >
                  {result.riskLevel === 'SAFE' ? (
                    <ShieldCheck className="w-6 h-6" />
                  ) : result.riskLevel === 'SUSPICIOUS' ? (
                    <AlertTriangle className="w-6 h-6" />
                  ) : (
                    <ShieldAlert className="w-6 h-6" />
                  )}
                </div>
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className={`font-display text-xl font-bold ${
                        result.riskLevel === 'SAFE'
                          ? 'text-emerald-700 dark:text-[#39FF88]'
                          : result.riskLevel === 'SUSPICIOUS'
                            ? 'text-amber-700 dark:text-[#FFD43B]'
                            : 'text-red-600 dark:text-red-400'
                      }`}
                    >
                      {result.riskLevel === 'SAFE'
                        ? t.phishing.riskSafe
                        : result.riskLevel === 'SUSPICIOUS'
                          ? t.phishing.riskSuspicious
                          : t.phishing.riskDangerous}
                    </span>
                    <span className="text-slate-400" aria-hidden="true">·</span>
                    <span className="font-mono text-slate-600 dark:text-slate-300 tabular-nums">
                      {result.riskScore}/100
                    </span>
                    <span className="text-slate-400" aria-hidden="true">·</span>
                    <span className="text-slate-600 dark:text-slate-300 font-medium">
                      {result.analysisSource === 'hybrid'
                        ? t.phishing.sourceHybrid
                        : result.analysisSource === 'threat_intel'
                          ? t.phishing.sourceThreatIntel
                          : t.phishing.sourceHeuristic}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {result.summary}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setResult(null);
                  setStorageState(null);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-[#080D1B] dark:hover:text-white self-start shrink-0"
              >
                <X className="w-4 h-4" />
                {t.phishing.clearResult}
              </button>
            </div>

            {/* Visual risk meter */}
            <div className="space-y-1.5">
              <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 rounded-full ${
                    result.riskLevel === 'SAFE'
                      ? 'bg-emerald-500 dark:bg-[#39FF88]'
                      : result.riskLevel === 'SUSPICIOUS'
                        ? 'bg-amber-500 dark:bg-[#FFD43B]'
                        : 'bg-red-500 dark:bg-[#FF3CAC]'
                  }`}
                  style={{ width: `${Math.max(8, result.riskScore)}%` }}
                />
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {result.threatIntelNote}
              </p>
            </div>

            {/* Submitted URL & metadata */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="space-y-1 min-w-0">
                <p className="text-xs text-slate-500 dark:text-slate-400">{t.phishing.submittedUrl}</p>
                <p className="font-mono text-xs text-[#080D1B] dark:text-slate-100 break-all">
                  {result.url}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{t.phishing.openWarning}</p>
              </div>
              <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  {result.httpsAvailable ? (
                    <Lock className="w-4 h-4 text-emerald-600 dark:text-[#39FF88] shrink-0" />
                  ) : (
                    <Unlock className="w-4 h-4 text-amber-600 dark:text-[#FFD43B] shrink-0" />
                  )}
                  <span>{result.httpsAvailable ? t.phishing.httpsLabel : t.phishing.httpLabel}</span>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-slate-400">{t.phishing.tlsLabel}: </span>
                  <span>
                    {result.tlsInfo?.checked
                      ? result.tlsInfo.valid
                        ? `${t.phishing.tlsValid}${result.tlsInfo.issuer ? ` (${result.tlsInfo.issuer})` : ''}`
                        : t.phishing.tlsInvalid
                      : t.phishing.tlsNotChecked}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-slate-400">{t.phishing.scannedAtLabel}: </span>
                  <span className="tabular-nums font-mono">{new Date(result.scannedAt).toLocaleString()}</span>
                </div>
                {storageState && (
                  <p className="text-emerald-700 dark:text-[#39FF88]">
                    {storageState === 'cloud' ? t.phishing.savedCloud : t.phishing.savedLocal}
                  </p>
                )}
              </div>
            </div>

            {result.isShortened && (
              <div className="rounded-xl p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-800 dark:text-[#FFD43B]">
                {t.phishing.shortenerWarning}
              </div>
            )}

            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.phishing.httpsDisclaimer}
            </p>
          </div>

          {/* Breakdown columns */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="cyber-glass rounded-2xl p-5 space-y-3">
              <h2 className="font-display text-base font-bold text-[#080D1B] dark:text-white">
                {t.phishing.reasonsTitle}
              </h2>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {result.reasons.map((r, i) => (
                  <li key={i} className="pb-2 border-b border-slate-100 dark:border-slate-800/70 last:border-0 last:pb-0">
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            <div className="cyber-glass rounded-2xl p-5 space-y-3">
              <h2 className="font-display text-base font-bold text-[#080D1B] dark:text-white">
                {t.phishing.indicatorsTitle}
              </h2>
              {result.indicators.length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-400">{t.phishing.noIndicators}</p>
              ) : (
                <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
                  {result.indicators.map((ind, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-[#FFD43B] shrink-0 mt-0.5" />
                      <span>{ind}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="cyber-glass rounded-2xl p-5 space-y-3">
              <h2 className="font-display text-base font-bold text-[#080D1B] dark:text-white">
                {t.phishing.recommendationsTitle}
              </h2>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {result.recommendations.map((rec, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-[#39FF88] shrink-0 mt-0.5" />
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
