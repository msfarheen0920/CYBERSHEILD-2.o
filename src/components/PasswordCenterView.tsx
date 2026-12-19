import React, { useMemo, useState } from 'react';
import {
  Eye,
  EyeOff,
  Check,
  X,
  Copy,
  RefreshCw,
  ShieldCheck,
  Lock,
} from 'lucide-react';
import type { TranslationDict } from '../i18n/translations';
import {
  evaluatePasswordStrength,
  generateSecurePassword,
} from '../utils/passwordStrength';

interface PasswordCenterViewProps {
  t: TranslationDict;
}

export function PasswordCenterView({ t }: PasswordCenterViewProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [genLength, setGenLength] = useState(18);
  const [includeUpper, setIncludeUpper] = useState(true);
  const [includeLower, setIncludeLower] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [generated, setGenerated] = useState(() =>
    generateSecurePassword({
      length: 18,
      uppercase: true,
      lowercase: true,
      numbers: true,
      symbols: true,
    })
  );
  const [copied, setCopied] = useState(false);

  const analysis = useMemo(() => evaluatePasswordStrength(password), [password]);

  const handleGenerate = () => {
    const next = generateSecurePassword({
      length: genLength,
      uppercase: includeUpper,
      lowercase: includeLower,
      numbers: includeNumbers,
      symbols: includeSymbols,
    });
    setGenerated(next);
    setCopied(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generated);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored cleanly
    }
  };

  const barColors = [
    'bg-red-500 dark:bg-[#FF3CAC]',
    'bg-orange-500',
    'bg-amber-500 dark:bg-[#FFD43B]',
    'bg-blue-500 dark:bg-[#00E5FF]',
    'bg-emerald-500 dark:bg-[#39FF88]',
  ];

  const checkEntries: Array<[keyof typeof analysis.checks, boolean]> = [
    ['minLength12', analysis.checks.minLength12],
    ['hasLowercase', analysis.checks.hasLowercase],
    ['hasUppercase', analysis.checks.hasUppercase],
    ['hasNumber', analysis.checks.hasNumber],
    ['hasSymbol', analysis.checks.hasSymbol],
    ['noCommonPattern', analysis.checks.noCommonPattern],
    ['noRepeatedChars', analysis.checks.noRepeatedChars],
  ];

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#080D1B] dark:text-white">
          {t.password.title}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          {t.password.subtitle}
        </p>
      </header>

      {/* Local-only privacy guarantee */}
      <div className="cyber-glass rounded-2xl p-4 flex items-start gap-3">
        <Lock className="w-5 h-5 text-emerald-600 dark:text-[#39FF88] shrink-0 mt-0.5" />
        <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
          {t.password.privacyBanner}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Strength checker */}
        <section className="lg:col-span-7 cyber-glass rounded-2xl p-6 space-y-5">
          <h2 className="font-display text-lg font-bold text-[#080D1B] dark:text-white">
            {t.password.checkerTitle}
          </h2>

          <div className="space-y-2">
            <label
              htmlFor="pw-checker-input"
              className="block text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              {t.password.inputLabel}
            </label>
            <div className="relative flex items-center">
              <input
                id="pw-checker-input"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t.password.inputPlaceholder}
                autoComplete="new-password"
                spellCheck={false}
                className="w-full pl-4 pr-24 py-3 rounded-xl font-mono text-sm bg-slate-50 dark:bg-[#080D1B] border border-slate-300 dark:border-slate-700 text-[#080D1B] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#2563FF]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-2 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800"
              >
                {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {showPassword ? t.password.hidePassword : t.password.showPassword}
              </button>
            </div>
          </div>

          {/* 5-segment strength meter */}
          <div className="space-y-2">
            <div className="grid grid-cols-5 gap-2" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((seg) => (
                <div
                  key={seg}
                  className={`h-2 rounded-full transition-colors ${
                    password.length > 0 && seg <= analysis.score
                      ? barColors[analysis.score]
                      : 'bg-slate-200 dark:bg-slate-800'
                  }`}
                />
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="font-semibold text-[#080D1B] dark:text-white">
                {password ? t.password.strengthLabels[analysis.label] : '—'}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                {t.password.entropyLabel}: {analysis.entropyBits} bits · {t.password.crackTimeLabel}:{' '}
                {analysis.crackTimeEstimate}
              </span>
            </div>
          </div>

          {/* Criteria list */}
          <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t.password.checksTitle}
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {checkEntries.map(([key, passed]) => (
                <li
                  key={key}
                  className={`flex items-center gap-2 ${
                    password && passed
                      ? 'text-emerald-700 dark:text-[#39FF88]'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {password && passed ? (
                    <Check className="w-4 h-4 shrink-0" />
                  ) : (
                    <X className="w-4 h-4 shrink-0 opacity-60" />
                  )}
                  <span>{t.password.checkLabels[key]}</span>
                </li>
              ))}
            </ul>
          </div>

          {analysis.warnings.length > 0 && (
            <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800">
              <p className="text-xs font-semibold text-amber-700 dark:text-[#FFD43B]">
                {t.password.warningsTitle}
              </p>
              <ul className="space-y-1 text-xs text-amber-800 dark:text-amber-200">
                {analysis.warnings.map((w, i) => (
                  <li key={i}>{w}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800">
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              {t.password.recommendationsTitle}
            </p>
            <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
              {analysis.recommendations.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Secure password generator */}
        <section className="lg:col-span-5 cyber-glass cyber-neon-border rounded-2xl p-6 space-y-5">
          <h2 className="font-display text-lg font-bold text-[#080D1B] dark:text-white">
            {t.password.generatorTitle}
          </h2>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#080D1B] border border-slate-200 dark:border-slate-800 flex items-center gap-3">
            <code className="flex-1 font-mono text-sm break-all text-[#080D1B] dark:text-[#00E5FF]">
              {generated}
            </code>
            <button
              type="button"
              onClick={handleCopy}
              aria-label={copied ? t.common.copied : t.common.copy}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#2563FF] text-white text-xs font-medium hover:bg-blue-600 transition-colors shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? t.common.copied : t.common.copy}
            </button>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="pw-gen-len" className="text-slate-700 dark:text-slate-200">
                {t.password.lengthLabel}
              </label>
              <span className="font-mono font-semibold tabular-nums text-[#080D1B] dark:text-white">
                {genLength}
              </span>
            </div>
            <input
              id="pw-gen-len"
              type="range"
              min={8}
              max={48}
              value={genLength}
              onChange={(e) => setGenLength(Number(e.target.value))}
              className="w-full accent-[#2563FF] dark:accent-[#00E5FF]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm text-slate-700 dark:text-slate-200">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={includeUpper}
                onChange={(e) => setIncludeUpper(e.target.checked)}
                className="accent-[#2563FF] w-4 h-4"
              />
              {t.password.includeUpper}
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={includeLower}
                onChange={(e) => setIncludeLower(e.target.checked)}
                className="accent-[#2563FF] w-4 h-4"
              />
              {t.password.includeLower}
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={includeNumbers}
                onChange={(e) => setIncludeNumbers(e.target.checked)}
                className="accent-[#2563FF] w-4 h-4"
              />
              {t.password.includeNumbers}
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={includeSymbols}
                onChange={(e) => setIncludeSymbols(e.target.checked)}
                className="accent-[#2563FF] w-4 h-4"
              />
              {t.password.includeSymbols}
            </label>
          </div>

          <button
            type="button"
            onClick={handleGenerate}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-[#00E5FF] text-white dark:text-[#080D1B] text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            <RefreshCw className="w-4 h-4" />
            {t.password.generateBtn}
          </button>
        </section>
      </div>

      {/* Education + MFA */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="cyber-glass rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#2563FF] dark:text-[#00E5FF]" />
            <h2 className="font-display text-lg font-bold text-[#080D1B] dark:text-white">
              {t.password.mfaTitle}
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {t.password.mfaBody}
          </p>
        </section>

        <section className="cyber-glass rounded-2xl p-6 space-y-3">
          <h2 className="font-display text-lg font-bold text-[#080D1B] dark:text-white">
            {t.password.educationTitle}
          </h2>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {t.password.educationPoints.map((pt, i) => (
              <li key={i} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-600 dark:text-[#39FF88] shrink-0 mt-0.5" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
