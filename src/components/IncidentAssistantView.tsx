import React, { useState } from 'react';
import {
  AlertTriangle,
  ExternalLink,
  PhoneCall,
  ShieldCheck,
  Trash2,
  FileText,
} from 'lucide-react';
import type { TranslationDict } from '../i18n/translations';
import {
  ALLOWED_INCIDENT_TYPES,
  VALIDATION_LIMITS,
  type IncidentType,
  type Language,
} from '../lib/firestoreValidation';
import { INCIDENT_PLAYBOOKS } from '../data/incidentData';
import type { IncidentDraftRecord } from '../lib/cyberStore';

interface IncidentAssistantViewProps {
  t: TranslationDict;
  language: Language;
  drafts: IncidentDraftRecord[];
  onSaveDraft: (payload: {
    incidentType: IncidentType;
    description: string;
    incidentDate: string;
    details: string;
    evidenceFileName: string;
  }) => Promise<void>;
  onDeleteDraft: (id: string) => Promise<void>;
  isSignedIn: boolean;
}

export function IncidentAssistantView({
  t,
  language,
  drafts,
  onSaveDraft,
  onDeleteDraft,
  isSignedIn,
}: IncidentAssistantViewProps) {
  const [incidentType, setIncidentType] = useState<IncidentType>('phishing_website');
  const [description, setDescription] = useState('');
  const [incidentDate, setIncidentDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [details, setDetails] = useState('');
  const [evidenceFileName, setEvidenceFileName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [showPlan, setShowPlan] = useState(false);

  const playbook = INCIDENT_PLAYBOOKS[incidentType];

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSavedNotice(null);

    if (description.trim().length < VALIDATION_LIMITS.INCIDENT_DESC_MIN) {
      setError(`Please enter at least ${VALIDATION_LIMITS.INCIDENT_DESC_MIN} characters describing the incident.`);
      return;
    }
    setShowPlan(true);
  };

  const handleSaveDraft = async () => {
    setError(null);
    setSavedNotice(null);
    if (description.trim().length < VALIDATION_LIMITS.INCIDENT_DESC_MIN) {
      setError(`Please enter at least ${VALIDATION_LIMITS.INCIDENT_DESC_MIN} characters describing the incident.`);
      return;
    }
    try {
      await onSaveDraft({
        incidentType,
        description: description.trim(),
        incidentDate,
        details: details.trim(),
        evidenceFileName: evidenceFileName.trim(),
      });
      setSavedNotice(isSignedIn ? t.common.cloudSynced : t.common.localSessionNotice);
      setShowPlan(true);
    } catch {
      setError('Could not save your draft right now. Please try again.');
    }
  };

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#080D1B] dark:text-white">
          {t.incident.title}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          {t.incident.subtitle}
        </p>
      </header>

      {/* Official Indian Cybercrime Helpline Banner */}
      <section className="cyber-glass cyber-neon-border rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-sm font-bold text-[#080D1B] dark:text-white flex items-center gap-2">
            <PhoneCall className="w-4 h-4 text-red-600 dark:text-[#FF3CAC]" />
            {t.incident.helplineTitle}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {t.incident.helplineDesc}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <span className="font-mono text-2xl font-bold text-red-600 dark:text-[#FF3CAC] tabular-nums px-4 py-2 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900">
            1930
          </span>
          <a
            href="https://cybercrime.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2563FF] text-white text-sm font-semibold hover:bg-blue-600 transition-colors whitespace-nowrap"
          >
            {t.incident.portalLabel}
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Official notice & sensitive data warning */}
      <div className="rounded-2xl p-5 bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-900/80 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-[#FFD43B] shrink-0 mt-0.5" />
        <div className="space-y-1 text-sm">
          <p className="font-semibold text-amber-900 dark:text-[#FFD43B]">{t.incident.officialNoticeTitle}</p>
          <p className="text-amber-800 dark:text-amber-100 leading-relaxed">{t.incident.officialNoticeBody}</p>
          <p className="font-semibold text-red-700 dark:text-red-300 pt-1">{t.incident.privacyWarning}</p>
        </div>
      </div>

      {/* Incident intake form */}
      <form onSubmit={handleGenerate} className="cyber-glass rounded-2xl p-6 space-y-5">
        <div className="space-y-2">
          <span className="block text-sm font-semibold text-[#080D1B] dark:text-white">
            {t.incident.selectTypeLabel}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {ALLOWED_INCIDENT_TYPES.map((typeKey) => {
              const active = incidentType === typeKey;
              return (
                <button
                  key={typeKey}
                  type="button"
                  onClick={() => {
                    setIncidentType(typeKey);
                    setShowPlan(true);
                  }}
                  aria-pressed={active}
                  className={`px-3.5 py-2.5 rounded-xl border text-xs font-medium text-left transition-colors ${
                    active
                      ? 'border-[#2563FF] dark:border-[#00E5FF] bg-[#2563FF]/10 dark:bg-[#00E5FF]/12 text-[#1D4ED8] dark:text-[#00E5FF]'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D1B]/60 text-slate-700 dark:text-slate-300 hover:border-slate-400'
                  }`}
                >
                  {t.incident.types[typeKey]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="inc-date" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
              {t.incident.dateLabel}
            </label>
            <input
              id="inc-date"
              type="date"
              value={incidentDate}
              onChange={(e) => setIncidentDate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl text-sm font-mono bg-slate-50 dark:bg-[#080D1B] border border-slate-300 dark:border-slate-700 text-[#080D1B] dark:text-white"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="inc-evidence" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
              {t.incident.evidenceLabel}
            </label>
            <input
              id="inc-evidence"
              type="text"
              maxLength={VALIDATION_LIMITS.EVIDENCE_FILENAME_MAX}
              value={evidenceFileName}
              onChange={(e) => setEvidenceFileName(e.target.value)}
              placeholder="screenshot_reference.png"
              className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-[#080D1B] border border-slate-300 dark:border-slate-700 text-[#080D1B] dark:text-white"
            />
            <p className="text-xs text-slate-500 dark:text-slate-400">{t.incident.evidenceHint}</p>
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="inc-desc" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
            {t.incident.descriptionLabel}
          </label>
          <textarea
            id="inc-desc"
            rows={4}
            maxLength={VALIDATION_LIMITS.INCIDENT_DESC_MAX}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder={t.incident.descriptionPlaceholder}
            className="w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-[#080D1B] border border-slate-300 dark:border-slate-700 text-[#080D1B] dark:text-white resize-none"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="inc-details" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
            {t.incident.detailsLabel}
          </label>
          <input
            id="inc-details"
            type="text"
            maxLength={VALIDATION_LIMITS.INCIDENT_DETAILS_MAX}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder={t.incident.detailsPlaceholder}
            className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-[#080D1B] border border-slate-300 dark:border-slate-700 text-[#080D1B] dark:text-white"
          />
        </div>

        {error && (
          <p role="alert" className="text-sm text-red-600 dark:text-red-400">
            {error}
          </p>
        )}
        {savedNotice && (
          <p className="text-sm text-emerald-700 dark:text-[#39FF88]">{savedNotice}</p>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-[#2563FF] text-white text-sm font-semibold hover:bg-blue-600 transition-colors"
          >
            {t.incident.generatePlanBtn}
          </button>
          <button
            type="button"
            onClick={() => void handleSaveDraft()}
            className="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-[#080D1B] dark:text-slate-100 text-sm font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            {t.incident.saveDraftBtn}
          </button>
        </div>
      </form>

      {/* Action playbook */}
      {showPlan && (
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-5" aria-live="polite">
          <div className="cyber-glass rounded-2xl p-5 space-y-3">
            <h2 className="font-display text-base font-bold text-[#080D1B] dark:text-white">
              {t.incident.immediateStepsTitle}
            </h2>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {playbook.immediateSteps[language].map((step, i) => (
                <li key={i} className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-red-600 dark:text-[#FF3CAC] shrink-0 mt-0.5" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="cyber-glass rounded-2xl p-5 space-y-3">
            <h2 className="font-display text-base font-bold text-[#080D1B] dark:text-white">
              {t.incident.accountProtectionTitle}
            </h2>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {playbook.accountProtection[language].map((step, i) => (
                <li key={i} className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#2563FF] dark:text-[#00E5FF] shrink-0 mt-0.5" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="cyber-glass rounded-2xl p-5 space-y-3">
            <h2 className="font-display text-base font-bold text-[#080D1B] dark:text-white">
              {t.incident.nextStepsTitle}
            </h2>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {playbook.nextSteps[language].map((step, i) => (
                <li key={i} className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-[#39FF88] shrink-0 mt-0.5" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
            <a
              href="https://www.cybercrime.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563FF] dark:text-[#00E5FF] hover:underline pt-2"
            >
              www.cybercrime.gov.in
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </section>
      )}

      {/* Saved drafts */}
      <section className="cyber-glass rounded-2xl p-6 space-y-4">
        <h2 className="font-display text-lg font-bold text-[#080D1B] dark:text-white">
          {t.incident.savedDraftsTitle}
        </h2>
        {drafts.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">{t.incident.noDrafts}</p>
        ) : (
          <ul className="divide-y divide-slate-200 dark:divide-slate-800">
            {drafts.map((d) => (
              <li key={d.id} className="py-4 first:pt-1 last:pb-1 flex items-start justify-between gap-4">
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <FileText className="w-3.5 h-3.5" />
                    <span className="font-semibold text-[#080D1B] dark:text-white">
                      {t.incident.types[d.incidentType] || d.incidentType}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{d.incidentDate}</span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 break-words">
                    {d.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void onDeleteDraft(d.id)}
                  aria-label={`${t.common.delete} ${t.incident.types[d.incidentType]}`}
                  className="p-2 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
