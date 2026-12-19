import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronLeft,
  BookOpen,
  HelpCircle,
} from 'lucide-react';
import type { TranslationDict } from '../i18n/translations';
import type { Language } from '../lib/firestoreValidation';
import { ACADEMY_MODULES, type AcademyModule } from '../data/academyData';
import type { LearningProgressRecord } from '../lib/cyberStore';

interface CyberAcademyViewProps {
  t: TranslationDict;
  language: Language;
  progressMap: Record<string, LearningProgressRecord>;
  onSaveQuizResult: (moduleId: string, scorePercent: number, passed: boolean) => Promise<void>;
}

const ACADEMY_BANNER = '/src/assets/images/cyber_academy_banner_1797691922416.jpg';

export function CyberAcademyView({
  t,
  language,
  progressMap,
  onSaveQuizResult,
}: CyberAcademyViewProps) {
  const [selectedModule, setSelectedModule] = useState<AcademyModule | null>(null);
  const [mode, setMode] = useState<'lesson' | 'quiz'>('lesson');
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [quizResult, setQuizResult] = useState<{ score: number; passed: boolean } | null>(null);

  const completedCount = ACADEMY_MODULES.filter((m) => progressMap[m.id]?.completed).length;
  const overallPercent = Math.round((completedCount / ACADEMY_MODULES.length) * 100);

  const openModule = (mod: AcademyModule, initialMode: 'lesson' | 'quiz' = 'lesson') => {
    setSelectedModule(mod);
    setMode(initialMode);
    setAnswers({});
    setQuizResult(null);
  };

  const handleSubmitQuiz = async () => {
    if (!selectedModule) return;
    const total = selectedModule.quiz.length;
    let correct = 0;
    selectedModule.quiz.forEach((q, idx) => {
      if (answers[idx] === q.correctIndex) correct += 1;
    });
    const scorePercent = Math.round((correct / total) * 100);
    const passed = scorePercent >= 70;
    setQuizResult({ score: scorePercent, passed });
    await onSaveQuizResult(selectedModule.id, scorePercent, passed);
  };

  if (selectedModule) {
    return (
      <div className="space-y-6">
        <button
          type="button"
          onClick={() => setSelectedModule(null)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-[#2563FF] dark:hover:text-[#00E5FF]"
        >
          <ChevronLeft className="w-4 h-4" />
          {t.common.back}
        </button>

        <header className="space-y-2">
          <p className="text-xs font-medium text-[#2563FF] dark:text-[#00E5FF]">
            {selectedModule.badgeTitle[language]}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#080D1B] dark:text-white">
            {selectedModule.title[language]}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">{selectedModule.summary[language]}</p>
        </header>

        {/* Segmented toggle between Lesson & Quiz */}
        <div className="inline-flex p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/80 gap-1">
          <button
            type="button"
            onClick={() => setMode('lesson')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              mode === 'lesson'
                ? 'bg-white dark:bg-[#101A30] text-[#080D1B] dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            {t.academy.reviewLesson}
          </button>
          <button
            type="button"
            onClick={() => setMode('quiz')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              mode === 'quiz'
                ? 'bg-white dark:bg-[#101A30] text-[#080D1B] dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            {t.academy.takeQuiz}
          </button>
        </div>

        {mode === 'lesson' ? (
          <section className="cyber-glass rounded-2xl p-6 space-y-5">
            <ul className="space-y-4">
              {selectedModule.lessons[language].map((paragraph, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed"
                >
                  <span className="font-mono text-xs font-semibold text-[#2563FF] dark:text-[#00E5FF] mt-1 tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{paragraph}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setMode('quiz')}
                className="px-5 py-2.5 rounded-xl bg-[#2563FF] text-white text-sm font-semibold hover:bg-blue-600 transition-colors"
              >
                {t.academy.markComplete}
              </button>
            </div>
          </section>
        ) : (
          <section className="cyber-glass rounded-2xl p-6 space-y-6">
            {selectedModule.quiz.map((q, qIdx) => {
              const selected = answers[qIdx];
              const submitted = quizResult !== null;
              return (
                <div key={qIdx} className="space-y-3 pb-5 border-b border-slate-200 dark:border-slate-800 last:border-0 last:pb-0">
                  <p className="text-sm sm:text-base font-semibold text-[#080D1B] dark:text-white">
                    {qIdx + 1}. {q.question[language]}
                  </p>
                  <div className="space-y-2">
                    {q.options[language].map((opt, optIdx) => {
                      const isPicked = selected === optIdx;
                      const isCorrect = optIdx === q.correctIndex;
                      let stateClass =
                        'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#080D1B]/60 text-[#080D1B] dark:text-slate-200 hover:border-[#2563FF]';
                      if (submitted) {
                        if (isCorrect) {
                          stateClass =
                            'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-[#39FF88]';
                        } else if (isPicked && !isCorrect) {
                          stateClass =
                            'border-red-500 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-300';
                        }
                      } else if (isPicked) {
                        stateClass =
                          'border-[#2563FF] dark:border-[#00E5FF] bg-[#2563FF]/10 dark:bg-[#00E5FF]/10 text-[#080D1B] dark:text-white';
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          disabled={submitted}
                          onClick={() => setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }))}
                          className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-colors ${stateClass}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {submitted && (
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 pt-1 leading-relaxed">
                      <span className="font-semibold text-[#080D1B] dark:text-white">
                        {t.academy.explanationLabel}:{' '}
                      </span>
                      {q.explanation[language]}
                    </p>
                  )}
                </div>
              );
            })}

            {quizResult ? (
              <div className="rounded-xl p-4 bg-slate-50 dark:bg-[#080D1B] border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="font-mono text-lg font-bold tabular-nums text-[#080D1B] dark:text-white">
                    {t.academy.scoreLabel}: {quizResult.score}%
                  </p>
                  <p
                    className={`text-sm font-medium ${
                      quizResult.passed
                        ? 'text-emerald-700 dark:text-[#39FF88]'
                        : 'text-amber-700 dark:text-[#FFD43B]'
                    }`}
                  >
                    {quizResult.passed ? t.academy.quizPassed : t.academy.quizRetry}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAnswers({});
                    setQuizResult(null);
                  }}
                  className="px-4 py-2 rounded-lg bg-[#2563FF] text-white text-sm font-medium hover:bg-blue-600"
                >
                  {t.academy.retakeQuiz}
                </button>
              </div>
            ) : (
              <button
                type="button"
                disabled={Object.keys(answers).length < selectedModule.quiz.length}
                onClick={handleSubmitQuiz}
                className="px-5 py-2.5 rounded-xl bg-[#2563FF] text-white text-sm font-semibold hover:bg-blue-600 disabled:opacity-50 transition-colors"
              >
                {t.academy.submitQuiz}
              </button>
            )}
          </section>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Banner */}
      <section className="relative rounded-2xl overflow-hidden bg-[#080D1B] border border-slate-200 dark:border-slate-800 min-h-[190px] flex items-end">
        <img
          src={ACADEMY_BANNER}
          alt="Geometric cyber learning network"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080D1B] via-[#080D1B]/70 to-transparent" />
        <div className="relative z-10 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 w-full">
          <div className="space-y-2 max-w-2xl">
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {t.academy.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {t.academy.subtitle}
            </p>
          </div>
          <div className="text-left sm:text-right shrink-0">
            <p className="text-xs text-slate-300">{t.academy.progressLabel}</p>
            <p className="font-mono text-2xl font-bold text-[#39FF88] tabular-nums">
              {completedCount}/{ACADEMY_MODULES.length} ({overallPercent}%)
            </p>
          </div>
        </div>
      </section>

      {/* Progress bar */}
      <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#2563FF] via-[#00E5FF] to-[#39FF88] transition-all duration-500 rounded-full"
          style={{ width: `${overallPercent}%` }}
        />
      </div>

      {/* Achievement badges */}
      <section className="cyber-glass rounded-2xl p-6 space-y-4">
        <h2 className="font-display text-lg font-bold text-[#080D1B] dark:text-white">
          {t.academy.badgesTitle}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {ACADEMY_MODULES.map((mod) => {
            const unlocked = Boolean(progressMap[mod.id]?.completed);
            return (
              <div
                key={mod.id}
                className={`p-3 rounded-xl border flex items-center gap-2.5 text-xs ${
                  unlocked
                    ? 'border-emerald-300 dark:border-[#39FF88]/40 bg-emerald-50/70 dark:bg-emerald-950/30 text-[#080D1B] dark:text-white'
                    : 'border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500'
                }`}
              >
                <Award
                  className={`w-4 h-4 shrink-0 ${
                    unlocked ? 'text-emerald-600 dark:text-[#39FF88]' : 'opacity-40'
                  }`}
                />
                <span className="font-medium truncate">{mod.badgeTitle[language]}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Module grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {ACADEMY_MODULES.map((mod, idx) => {
          const prog = progressMap[mod.id];
          const done = Boolean(prog?.completed);
          return (
            <article key={mod.id} className="cyber-glass rounded-2xl p-6 flex flex-col justify-between gap-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono tabular-nums">0{idx + 1}.</span>
                  {done && (
                    <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-[#39FF88] font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {t.academy.completedLabel}
                    </span>
                  )}
                </div>
                <h3 className="font-display text-lg font-bold text-[#080D1B] dark:text-white">
                  {mod.title[language]}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {mod.summary[language]}
                </p>
                {prog && prog.attempts > 0 && (
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums pt-1">
                    {t.academy.bestScoreLabel}: {prog.bestScore}%
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => openModule(mod, 'lesson')}
                  className="flex-1 px-4 py-2 rounded-lg bg-[#2563FF] text-white text-sm font-medium hover:bg-blue-600 transition-colors"
                >
                  {done ? t.academy.reviewLesson : t.academy.startLesson}
                </button>
                <button
                  type="button"
                  onClick={() => openModule(mod, 'quiz')}
                  className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#080D1B] dark:text-slate-200 text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  {t.academy.takeQuiz}
                </button>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
