import { useEffect, useState, useCallback } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { Menu, Sun, Moon, Bell, Globe, AlertTriangle, Info, ShieldCheck, X } from 'lucide-react';
import { auth, signInWithGoogle, signOutUser } from './lib/firebase';
import {
  deleteUserIncident,
  deleteUserScan,
  fetchLearningProgress,
  fetchUserIncidents,
  fetchUserScans,
  loadOrCreateUserProfile,
  saveLearningProgress,
  saveUserIncident,
  saveUserScan,
  updateUserChecklist,
  updateUserPreferences,
  type IncidentDraftRecord,
  type LearningProgressRecord,
  type ScanRecord,
} from './lib/cyberStore';
import type { IncidentType, Language, ThemeMode } from './lib/firestoreValidation';
import { TRANSLATIONS, type NavSection } from './i18n/translations';
import { ACADEMY_MODULES } from './data/academyData';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Sidebar, CyberLogoMark } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { PhishingDetectorView } from './components/PhishingDetectorView';
import { SpamCallView } from './components/SpamCallView';
import { PasswordCenterView } from './components/PasswordCenterView';
import { PrivacyCenterView } from './components/PrivacyCenterView';
import { CyberAcademyView } from './components/CyberAcademyView';
import { AiAssistantView } from './components/AiAssistantView';
import { IncidentAssistantView } from './components/IncidentAssistantView';
import { ScanHistoryView } from './components/ScanHistoryView';
import { SettingsView } from './components/SettingsView';

const LS_KEYS = {
  theme: 'cybershield_theme',
  lang: 'cybershield_lang',
  alerts: 'cybershield_alerts',
  checklist: 'cybershield_checklist',
  scans: 'cybershield_scans',
  incidents: 'cybershield_incidents',
  progress: 'cybershield_progress',
} as const;

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function CyberShieldApp() {
  const [section, setSection] = useState<NavSection>('dashboard');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const [theme, setTheme] = useState<ThemeMode>(() =>
    readStorage<ThemeMode>(LS_KEYS.theme, 'dark') === 'light' ? 'light' : 'dark'
  );
  const [language, setLanguage] = useState<Language>(() => {
    const saved = readStorage<string>(LS_KEYS.lang, 'en');
    return saved === 'te' || saved === 'hi' ? saved : 'en';
  });
  const [alertsEnabled, setAlertsEnabled] = useState<boolean>(() =>
    readStorage<boolean>(LS_KEYS.alerts, true)
  );

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [displayName, setDisplayName] = useState<string>('');
  const [authError, setAuthError] = useState<string | null>(null);

  const [serverStatus, setServerStatus] = useState<{
    geminiConfigured: boolean;
    safeBrowsingConfigured: boolean;
  } | null>(null);

  const [completedChecklist, setCompletedChecklist] = useState<string[]>(() =>
    readStorage<string[]>(LS_KEYS.checklist, [])
  );
  const [scans, setScans] = useState<ScanRecord[]>(() =>
    readStorage<ScanRecord[]>(LS_KEYS.scans, [])
  );
  const [drafts, setDrafts] = useState<IncidentDraftRecord[]>(() =>
    readStorage<IncidentDraftRecord[]>(LS_KEYS.incidents, [])
  );
  const [progressMap, setProgressMap] = useState<Record<string, LearningProgressRecord>>(() =>
    readStorage<Record<string, LearningProgressRecord>>(LS_KEYS.progress, {})
  );

  const t = TRANSLATIONS[language];

  // Apply theme class & document title/lang
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(LS_KEYS.theme, JSON.stringify(theme));
    } catch {
      // ignore storage quota
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = `${t.brandName} — ${t.tagline}`;
    try {
      localStorage.setItem(LS_KEYS.lang, JSON.stringify(language));
    } catch {
      // ignore storage quota
    }
  }, [language, t.brandName, t.tagline]);

  useEffect(() => {
    try {
      localStorage.setItem(LS_KEYS.alerts, JSON.stringify(alertsEnabled));
    } catch {
      // ignore
    }
  }, [alertsEnabled]);

  // Fetch backend capability readiness flags (never exposes secrets)
  useEffect(() => {
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.geminiConfigured === 'boolean') {
          setServerStatus({
            geminiConfigured: data.geminiConfigured,
            safeBrowsingConfigured: Boolean(data.safeBrowsingConfigured),
          });
        }
      })
      .catch(() => {
        // leave null on error
      });
  }, []);

  // Auth readiness & Firestore hydration
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        try {
          const [profile, cloudScans, cloudIncidents, cloudProgress] = await Promise.all([
            loadOrCreateUserProfile(
              currentUser.uid,
              currentUser.displayName || 'User',
              { language, theme, completedChecklist }
            ),
            fetchUserScans(currentUser.uid),
            fetchUserIncidents(currentUser.uid),
            fetchLearningProgress(currentUser.uid),
          ]);
          setDisplayName(profile.displayName || currentUser.displayName || '');
          setLanguage(profile.language);
          setTheme(profile.theme);
          setAlertsEnabled(profile.alertsEnabled);
          setCompletedChecklist(profile.completedChecklist);
          setScans(cloudScans);
          setDrafts(cloudIncidents);
          setProgressMap(cloudProgress);
        } catch (err) {
          console.error('Failed to sync user profile from Firestore:', err);
        }
      } else {
        setDisplayName('');
        setCompletedChecklist(readStorage<string[]>(LS_KEYS.checklist, []));
        setScans(readStorage<ScanRecord[]>(LS_KEYS.scans, []));
        setDrafts(readStorage<IncidentDraftRecord[]>(LS_KEYS.incidents, []));
        setProgressMap(readStorage<Record<string, LearningProgressRecord>>(LS_KEYS.progress, {}));
      }
      setAuthReady(true);
    });
    return unsub;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch {
      setAuthError('Google sign-in was cancelled or blocked by the browser.');
    }
  };

  const handleSignOut = async () => {
    try {
      await signOutUser();
    } catch {
      // ignore
    }
  };

  const handleChangeTheme = useCallback(
    (nextTheme: ThemeMode) => {
      setTheme(nextTheme);
      if (user) {
        void updateUserPreferences(user.uid, {
          displayName: displayName || user.displayName || 'User',
          language,
          theme: nextTheme,
          alertsEnabled,
        });
      }
    },
    [user, displayName, language, alertsEnabled]
  );

  const handleChangeLanguage = useCallback(
    (nextLang: Language) => {
      setLanguage(nextLang);
      if (user) {
        void updateUserPreferences(user.uid, {
          displayName: displayName || user.displayName || 'User',
          language: nextLang,
          theme,
          alertsEnabled,
        });
      }
    },
    [user, displayName, theme, alertsEnabled]
  );

  const handleToggleAlerts = useCallback(
    (enabled: boolean) => {
      setAlertsEnabled(enabled);
      if (user) {
        void updateUserPreferences(user.uid, {
          displayName: displayName || user.displayName || 'User',
          language,
          theme,
          alertsEnabled: enabled,
        });
      }
    },
    [user, displayName, language, theme]
  );

  const handleSaveProfile = async (nextName: string) => {
    const clean = nextName.trim().slice(0, 100);
    setDisplayName(clean);
    if (user) {
      await updateUserPreferences(user.uid, {
        displayName: clean || user.displayName || 'User',
        language,
        theme,
        alertsEnabled,
      });
    }
  };

  const handleToggleChecklist = (itemId: string) => {
    setCompletedChecklist((prev) => {
      const next = prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId];
      if (user) {
        void updateUserChecklist(user.uid, next);
      } else {
        try {
          localStorage.setItem(LS_KEYS.checklist, JSON.stringify(next));
        } catch {
          // ignore
        }
      }
      return next;
    });
  };

  const handleScanSaved = async (
    result: Omit<ScanRecord, 'id' | 'ownerId' | 'createdAtIso' | 'sourceStorage'>
  ): Promise<'cloud' | 'local'> => {
    if (user) {
      try {
        const saved = await saveUserScan(user.uid, result);
        setScans((prev) => [saved, ...prev]);
        return 'cloud';
      } catch {
        // fallback cleanly to local session
      }
    }

    const localRecord: ScanRecord = {
      ...result,
      id: `local_${Date.now()}`,
      ownerId: 'local',
      createdAtIso: new Date().toISOString(),
      sourceStorage: 'local',
    };
    setScans((prev) => {
      const next = [localRecord, ...prev].slice(0, 50);
      try {
        localStorage.setItem(LS_KEYS.scans, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    return 'local';
  };

  const handleDeleteScan = async (scanId: string) => {
    if (user && !scanId.startsWith('local_')) {
      await deleteUserScan(user.uid, scanId);
    }
    setScans((prev) => {
      const next = prev.filter((s) => s.id !== scanId);
      if (!user) {
        try {
          localStorage.setItem(LS_KEYS.scans, JSON.stringify(next));
        } catch {
          // ignore
        }
      }
      return next;
    });
  };

  const handleClearLocalScans = () => {
    setScans([]);
    try {
      localStorage.removeItem(LS_KEYS.scans);
    } catch {
      // ignore
    }
  };

  const handleSaveDraft = async (payload: {
    incidentType: IncidentType;
    description: string;
    incidentDate: string;
    details: string;
    evidenceFileName: string;
  }) => {
    if (user) {
      const saved = await saveUserIncident(user.uid, payload);
      setDrafts((prev) => [saved, ...prev]);
      return;
    }

    const localDraft: IncidentDraftRecord = {
      ...payload,
      id: `local_inc_${Date.now()}`,
      ownerId: 'local',
      status: 'draft',
      createdAtIso: new Date().toISOString(),
    };
    setDrafts((prev) => {
      const next = [localDraft, ...prev].slice(0, 30);
      try {
        localStorage.setItem(LS_KEYS.incidents, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleDeleteDraft = async (id: string) => {
    if (user && !id.startsWith('local_')) {
      await deleteUserIncident(user.uid, id);
    }
    setDrafts((prev) => {
      const next = prev.filter((d) => d.id !== id);
      if (!user) {
        try {
          localStorage.setItem(LS_KEYS.incidents, JSON.stringify(next));
        } catch {
          // ignore
        }
      }
      return next;
    });
  };

  const handleSaveQuizResult = async (moduleId: string, scorePercent: number, passed: boolean) => {
    const existing = progressMap[moduleId];
    const nextRec: LearningProgressRecord = {
      moduleId,
      completed: Boolean(existing?.completed || passed),
      quizScore: scorePercent,
      bestScore: Math.max(existing?.bestScore ?? 0, scorePercent),
      attempts: (existing?.attempts ?? 0) + 1,
    };

    if (user) {
      await saveLearningProgress(user.uid, nextRec, Boolean(existing));
    }

    setProgressMap((prev) => {
      const next = { ...prev, [moduleId]: nextRec };
      if (!user) {
        try {
          localStorage.setItem(LS_KEYS.progress, JSON.stringify(next));
        } catch {
          // ignore
        }
      }
      return next;
    });
  };

  const handleResetLocal = () => {
    if (!user) {
      setScans([]);
      setDrafts([]);
      setCompletedChecklist([]);
      setProgressMap({});
    }
    try {
      localStorage.removeItem(LS_KEYS.scans);
      localStorage.removeItem(LS_KEYS.incidents);
      localStorage.removeItem(LS_KEYS.checklist);
      localStorage.removeItem(LS_KEYS.progress);
    } catch {
      // ignore
    }
  };

  const completedModulesCount = ACADEMY_MODULES.filter((m) => progressMap[m.id]?.completed).length;

  const notices: Array<{ id: string; text: string; tone: 'warn' | 'info' | 'ok' }> = [];
  if (serverStatus && !serverStatus.safeBrowsingConfigured) {
    notices.push({ id: 'sb', text: t.dashboard.alertThreatIntelOff, tone: 'info' });
  }
  if (serverStatus && !serverStatus.geminiConfigured) {
    notices.push({ id: 'ai', text: t.dashboard.alertAiOff, tone: 'warn' });
  }
  if (!user) {
    notices.push({ id: 'auth', text: t.dashboard.alertVerifyAccount, tone: 'info' });
  }

  return (
    <div className="min-h-screen flex bg-[#F3F6FB] dark:bg-[#080D1B] text-[#080D1B] dark:text-slate-100 cyber-grid-backdrop">
      <Sidebar
        active={section}
        onSelect={setSection}
        t={t}
        isOpenMobile={mobileNavOpen}
        onCloseMobile={() => setMobileNavOpen(false)}
        user={user}
        onSignIn={handleSignIn}
        onSignOut={handleSignOut}
      />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-30 h-16 px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4 bg-white/90 dark:bg-[#080D1B]/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/80">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="lg:hidden flex items-center gap-2 shrink-0">
              <CyberLogoMark className="w-6 h-6" />
              <span className="font-display font-bold text-sm text-[#080D1B] dark:text-white whitespace-nowrap">
                {t.brandName}
              </span>
            </div>
            <span className="hidden lg:inline-block text-sm font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap truncate">
              {t.brandName} / <span className="text-[#080D1B] dark:text-white font-semibold">{t.nav[section]}</span>
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Language switcher */}
            <div className="flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-slate-500 dark:text-slate-400 hidden sm:block" aria-hidden="true" />
              <label htmlFor="header-lang" className="sr-only">
                {t.common.language}
              </label>
              <select
                id="header-lang"
                value={language}
                onChange={(e) => handleChangeLanguage(e.target.value as Language)}
                className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-[#101A30] border border-slate-200 dark:border-slate-700 text-[#080D1B] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#2563FF]"
              >
                <option value="en">English</option>
                <option value="te">తెలుగు</option>
                <option value="hi">हिन्दी</option>
              </select>
            </div>

            {/* Theme toggle */}
            <button
              type="button"
              onClick={() => handleChangeTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label={theme === 'dark' ? t.common.lightMode : t.common.darkMode}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-[#101A30] border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Notifications popover */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((v) => !v)}
                aria-label={t.common.notifications}
                aria-expanded={notifOpen}
                className="p-2 rounded-lg text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-[#101A30] border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
              >
                <Bell className="w-4 h-4" />
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 max-w-[90vw] rounded-2xl bg-white dark:bg-[#101A30] border border-slate-200 dark:border-slate-700 shadow-2xl p-4 space-y-3 z-40">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-[#080D1B] dark:text-white">
                      {t.common.notifications}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setNotifOpen(false)}
                      aria-label={t.common.close}
                      className="p-1 text-slate-500 hover:text-[#080D1B] dark:hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  {notices.length === 0 ? (
                    <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-[#39FF88]" />
                      {t.common.noNotifications}
                    </p>
                  ) : (
                    <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
                      {notices.map((n) => (
                        <li key={n.id} className="flex items-start gap-2 leading-relaxed">
                          {n.tone === 'warn' ? (
                            <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-[#FFD43B] shrink-0 mt-0.5" />
                          ) : (
                            <Info className="w-4 h-4 text-[#2563FF] dark:text-[#00E5FF] shrink-0 mt-0.5" />
                          )}
                          <span>{n.text}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </div>
        </header>

        {authError && (
          <div role="alert" className="mx-4 sm:mx-6 lg:mx-8 mt-4 p-3 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300 flex items-center justify-between gap-3">
            <span>{authError}</span>
            <button
              type="button"
              onClick={() => setAuthError(null)}
              aria-label={t.common.close}
              className="p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Active module content */}
        <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {section === 'dashboard' && (
            <DashboardView
              t={t}
              language={language}
              displayName={displayName || user?.displayName || null}
              onNavigate={setSection}
              scans={scans}
              completedChecklist={completedChecklist}
              onToggleChecklist={handleToggleChecklist}
              completedModulesCount={completedModulesCount}
              totalModulesCount={ACADEMY_MODULES.length}
              alertsEnabled={alertsEnabled}
              serverStatus={serverStatus}
              isSignedIn={Boolean(user)}
            />
          )}

          {section === 'phishing' && (
            <PhishingDetectorView t={t} onScanSaved={handleScanSaved} />
          )}

          {section === 'spam' && (
            <SpamCallView
              t={t}
              userUid={user?.uid || null}
              onSignIn={handleSignIn}
            />
          )}

          {section === 'password' && <PasswordCenterView t={t} />}

          {section === 'privacy' && (
            <PrivacyCenterView
              t={t}
              language={language}
              completedChecklist={completedChecklist}
              onToggleChecklist={handleToggleChecklist}
            />
          )}

          {section === 'academy' && (
            <CyberAcademyView
              t={t}
              language={language}
              progressMap={progressMap}
              onSaveQuizResult={handleSaveQuizResult}
            />
          )}

          {section === 'assistant' && (
            <AiAssistantView
              t={t}
              language={language}
              geminiConfigured={serverStatus ? serverStatus.geminiConfigured : null}
            />
          )}

          {section === 'incident' && (
            <IncidentAssistantView
              t={t}
              language={language}
              drafts={drafts}
              onSaveDraft={handleSaveDraft}
              onDeleteDraft={handleDeleteDraft}
              isSignedIn={Boolean(user)}
            />
          )}

          {section === 'history' && (
            <ScanHistoryView
              t={t}
              scans={scans}
              onDeleteScan={handleDeleteScan}
              onClearLocal={handleClearLocalScans}
              onNavigate={setSection}
              isSignedIn={Boolean(user)}
            />
          )}

          {section === 'settings' && (
            <SettingsView
              t={t}
              language={language}
              onChangeLanguage={handleChangeLanguage}
              theme={theme}
              onChangeTheme={handleChangeTheme}
              alertsEnabled={alertsEnabled}
              onToggleAlerts={handleToggleAlerts}
              displayName={displayName || user?.displayName || ''}
              onSaveProfile={handleSaveProfile}
              serverStatus={serverStatus}
              user={user}
              onSignIn={handleSignIn}
              onSignOut={handleSignOut}
              onResetLocal={handleResetLocal}
            />
          )}
        </main>

        <footer className="px-4 sm:px-6 lg:px-8 py-5 border-t border-slate-200 dark:border-slate-800/70 text-xs text-slate-500 dark:text-slate-400 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span>{t.brandName} · {t.tagline}</span>
          <span>
            {t.incident.helplineTitle}: <strong className="font-mono tabular-nums text-[#080D1B] dark:text-slate-200">1930</strong> ·{' '}
            <a
              href="https://cybercrime.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[#2563FF] dark:hover:text-[#00E5FF]"
            >
              cybercrime.gov.in
            </a>
          </span>
        </footer>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <CyberShieldApp />
    </ErrorBoundary>
  );
}
