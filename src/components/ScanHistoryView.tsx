import React, { useState } from 'react';
import { Trash2, Link2 } from 'lucide-react';
import type { NavSection, TranslationDict } from '../i18n/translations';
import type { RiskLevel } from '../lib/firestoreValidation';
import type { ScanRecord } from '../lib/cyberStore';

interface ScanHistoryViewProps {
  t: TranslationDict;
  scans: ScanRecord[];
  onDeleteScan: (scanId: string) => Promise<void>;
  onClearLocal: () => void;
  onNavigate: (section: NavSection) => void;
  isSignedIn: boolean;
}

export function ScanHistoryView({
  t,
  scans,
  onDeleteScan,
  onClearLocal,
  onNavigate,
  isSignedIn,
}: ScanHistoryViewProps) {
  const [filter, setFilter] = useState<'ALL' | RiskLevel>('ALL');
  const [search, setSearch] = useState('');

  const filtered = scans.filter((s) => {
    const matchesRisk = filter === 'ALL' || s.riskLevel === filter;
    const matchesSearch = !search.trim() || s.url.toLowerCase().includes(search.toLowerCase());
    return matchesRisk && matchesSearch;
  });

  const filters: Array<{ id: 'ALL' | RiskLevel; label: string }> = [
    { id: 'ALL', label: t.common.all },
    { id: 'SAFE', label: t.phishing.riskSafe },
    { id: 'SUSPICIOUS', label: t.phishing.riskSuspicious },
    { id: 'DANGEROUS', label: t.phishing.riskDangerous },
  ];

  return (
    <div className="space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#080D1B] dark:text-white">
            {t.history.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            {t.history.subtitle}
          </p>
        </div>
        {!isSignedIn && scans.length > 0 && (
          <button
            type="button"
            onClick={onClearLocal}
            className="px-4 py-2 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 self-start shrink-0"
          >
            {t.history.clearAllBtn}
          </button>
        )}
      </header>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="inline-flex flex-wrap p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/80 gap-1" role="group" aria-label={t.history.filterLabel}>
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                filter === f.id
                  ? 'bg-white dark:bg-[#101A30] text-[#080D1B] dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#080D1B] dark:hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t.common.search}
          aria-label={t.common.search}
          className="px-3.5 py-2 rounded-xl text-sm bg-white dark:bg-[#101A30] border border-slate-200 dark:border-slate-800 text-[#080D1B] dark:text-white md:w-72"
        />
      </div>

      {filtered.length === 0 ? (
        <section className="cyber-glass rounded-2xl p-10 text-center space-y-4">
          <Link2 className="w-8 h-8 mx-auto text-slate-400" />
          <h2 className="font-display text-lg font-bold text-[#080D1B] dark:text-white">
            {t.history.emptyTitle}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">{t.history.emptyBody}</p>
          <button
            type="button"
            onClick={() => onNavigate('phishing')}
            className="px-5 py-2.5 rounded-xl bg-[#2563FF] text-white text-sm font-semibold hover:bg-blue-600"
          >
            {t.history.goToScanner}
          </button>
        </section>
      ) : (
        <section className="cyber-glass rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 dark:bg-[#080D1B]/60 border-b border-slate-200 dark:border-slate-800">
                <tr className="text-left text-xs text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-4 font-medium">{t.history.urlLabel}</th>
                  <th className="py-3 px-4 font-medium">{t.history.riskLabel}</th>
                  <th className="py-3 px-4 font-medium">{t.history.sourceLabel}</th>
                  <th className="py-3 px-4 font-medium text-right">{t.history.dateLabel}</th>
                  <th className="py-3 px-4 font-medium text-right">{t.history.actionsLabel}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
                {filtered.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-3 px-4 font-mono text-xs text-[#080D1B] dark:text-slate-200 max-w-sm truncate">
                      {s.url}
                    </td>
                    <td className="py-3 px-4 text-xs font-semibold whitespace-nowrap">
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
                            : t.phishing.riskDangerous}{' '}
                        <span className="font-mono font-normal text-slate-400 tabular-nums">
                          ({s.riskScore})
                        </span>
                      </span>
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap">
                      {s.analysisSource === 'hybrid'
                        ? t.phishing.sourceHybrid
                        : s.analysisSource === 'threat_intel'
                          ? t.phishing.sourceThreatIntel
                          : t.phishing.sourceHeuristic}
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-500 dark:text-slate-400 text-right tabular-nums whitespace-nowrap">
                      {new Date(s.createdAtIso).toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => void onDeleteScan(s.id)}
                        aria-label={`${t.common.delete} ${s.hostname}`}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
