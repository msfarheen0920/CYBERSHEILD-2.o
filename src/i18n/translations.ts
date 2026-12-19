import type { Language } from '../lib/firestoreValidation';

export type NavSection =
  | 'dashboard'
  | 'phishing'
  | 'spam'
  | 'password'
  | 'privacy'
  | 'academy'
  | 'assistant'
  | 'incident'
  | 'history'
  | 'settings';

export interface TranslationDict {
  brandName: string;
  tagline: string;
  nav: Record<NavSection, string>;
  common: {
    signIn: string;
    signOut: string;
    signedInAs: string;
    guestMode: string;
    save: string;
    cancel: string;
    reset: string;
    delete: string;
    copy: string;
    copied: string;
    loading: string;
    clear: string;
    search: string;
    all: string;
    submit: string;
    back: string;
    openTool: string;
    darkMode: string;
    lightMode: string;
    language: string;
    notifications: string;
    noNotifications: string;
    localSessionNotice: string;
    cloudSynced: string;
    close: string;
  };
  dashboard: {
    welcome: string;
    greetingUser: string;
    greetingGuest: string;
    heroSubtitle: string;
    scanQuickCta: string;
    askAiCta: string;
    readinessTitle: string;
    readinessNoData: string;
    readinessDesc: string;
    checklistLabel: string;
    academyLabel: string;
    scansLabel: string;
    quickAccessTitle: string;
    dailyTipTitle: string;
    checklistTitle: string;
    recentScansTitle: string;
    recentScansEmpty: string;
    recentActivityTitle: string;
    recentActivityEmpty: string;
    viewAllHistory: string;
    alertsTitle: string;
    alertThreatIntelOff: string;
    alertAiOff: string;
    alertVerifyAccount: string;
    alertAllReady: string;
  };
  phishing: {
    title: string;
    subtitle: string;
    inputLabel: string;
    inputPlaceholder: string;
    analyzeBtn: string;
    analyzingBtn: string;
    demoNote: string;
    examplesLabel: string;
    riskSafe: string;
    riskSuspicious: string;
    riskDangerous: string;
    sourceHeuristic: string;
    sourceThreatIntel: string;
    sourceHybrid: string;
    submittedUrl: string;
    analysisTitle: string;
    reasonsTitle: string;
    indicatorsTitle: string;
    recommendationsTitle: string;
    noIndicators: string;
    scannedAtLabel: string;
    httpsLabel: string;
    httpLabel: string;
    shortenerWarning: string;
    httpsDisclaimer: string;
    tlsLabel: string;
    tlsValid: string;
    tlsInvalid: string;
    tlsNotChecked: string;
    openWarning: string;
    clearResult: string;
    savedCloud: string;
    savedLocal: string;
  };
  spam: {
    title: string;
    subtitle: string;
    limitationTitle: string;
    limitationBody: string;
    lookupTitle: string;
    countryCodeLabel: string;
    phoneLabel: string;
    phonePlaceholder: string;
    lookupBtn: string;
    lookingUp: string;
    noReports: string;
    suspiciousReports: string;
    highRiskReports: string;
    reportsCountLabel: string;
    reportTitle: string;
    reportSubtitle: string;
    categoryLabel: string;
    summaryLabel: string;
    summaryPlaceholder: string;
    submitReportBtn: string;
    submittingReport: string;
    signInRequiredToReport: string;
    reportSuccess: string;
    tipsTitle: string;
    categories: Record<string, string>;
    tips: string[];
  };
  password: {
    title: string;
    subtitle: string;
    privacyBanner: string;
    checkerTitle: string;
    inputLabel: string;
    inputPlaceholder: string;
    showPassword: string;
    hidePassword: string;
    strengthLabels: Record<string, string>;
    entropyLabel: string;
    crackTimeLabel: string;
    checksTitle: string;
    checkLabels: {
      minLength12: string;
      hasLowercase: string;
      hasUppercase: string;
      hasNumber: string;
      hasSymbol: string;
      noCommonPattern: string;
      noRepeatedChars: string;
    };
    warningsTitle: string;
    recommendationsTitle: string;
    generatorTitle: string;
    lengthLabel: string;
    includeUpper: string;
    includeLower: string;
    includeNumbers: string;
    includeSymbols: string;
    generateBtn: string;
    mfaTitle: string;
    mfaBody: string;
    educationTitle: string;
    educationPoints: string[];
  };
  privacy: {
    title: string;
    subtitle: string;
    checklistTitle: string;
    checklistSubtitle: string;
    topicsTitle: string;
  };
  academy: {
    title: string;
    subtitle: string;
    progressLabel: string;
    completedLabel: string;
    badgesTitle: string;
    startLesson: string;
    reviewLesson: string;
    takeQuiz: string;
    submitQuiz: string;
    nextQuestion: string;
    retakeQuiz: string;
    quizPassed: string;
    quizRetry: string;
    scoreLabel: string;
    bestScoreLabel: string;
    explanationLabel: string;
    markComplete: string;
  };
  assistant: {
    title: string;
    subtitle: string;
    disclaimer: string;
    notConfiguredTitle: string;
    notConfiguredBody: string;
    inputPlaceholder: string;
    sendBtn: string;
    resetChat: string;
    suggestedTitle: string;
    suggestedQuestions: string[];
    thinking: string;
    emptyGreeting: string;
  };
  incident: {
    title: string;
    subtitle: string;
    officialNoticeTitle: string;
    officialNoticeBody: string;
    privacyWarning: string;
    selectTypeLabel: string;
    descriptionLabel: string;
    descriptionPlaceholder: string;
    dateLabel: string;
    detailsLabel: string;
    detailsPlaceholder: string;
    evidenceLabel: string;
    evidenceHint: string;
    generatePlanBtn: string;
    saveDraftBtn: string;
    savedDraftsTitle: string;
    noDrafts: string;
    immediateStepsTitle: string;
    accountProtectionTitle: string;
    nextStepsTitle: string;
    helplineTitle: string;
    helplineDesc: string;
    portalLabel: string;
    types: Record<string, string>;
  };
  history: {
    title: string;
    subtitle: string;
    filterLabel: string;
    emptyTitle: string;
    emptyBody: string;
    goToScanner: string;
    sourceLabel: string;
    urlLabel: string;
    riskLabel: string;
    dateLabel: string;
    actionsLabel: string;
    clearAllBtn: string;
  };
  settings: {
    title: string;
    subtitle: string;
    appearanceTitle: string;
    appearanceDesc: string;
    languageTitle: string;
    languageDesc: string;
    alertsTitle: string;
    alertsDesc: string;
    profileTitle: string;
    displayNameLabel: string;
    saveProfileBtn: string;
    profileSaved: string;
    accountTitle: string;
    authHint: string;
    integrationsTitle: string;
    geminiStatusLabel: string;
    safeBrowsingStatusLabel: string;
    configured: string;
    notConfigured: string;
    resetLocalBtn: string;
    resetConfirm: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDict> = {
  en: {
    brandName: 'Cyber Shield',
    tagline: 'Your Digital Safety Companion',
    nav: {
      dashboard: 'Home Dashboard',
      phishing: 'Phishing Detector',
      spam: 'Spam Call Awareness',
      password: 'Password Center',
      privacy: 'Privacy Center',
      academy: 'Cyber Academy',
      assistant: 'AI Assistant',
      incident: 'Incident Assistant',
      history: 'Scan History',
      settings: 'Settings',
    },
    common: {
      signIn: 'Sign in with Google',
      signOut: 'Sign out',
      signedInAs: 'Signed in as',
      guestMode: 'Guest session',
      save: 'Save',
      cancel: 'Cancel',
      reset: 'Reset',
      delete: 'Delete',
      copy: 'Copy',
      copied: 'Copied',
      loading: 'Loading...',
      clear: 'Clear',
      search: 'Search',
      all: 'All',
      submit: 'Submit',
      back: 'Back',
      openTool: 'Open tool',
      darkMode: 'Dark mode',
      lightMode: 'Light mode',
      language: 'Language',
      notifications: 'Security alerts',
      noNotifications: 'No active notices right now.',
      localSessionNotice: 'Saved in this browser session. Sign in with Google to sync across devices.',
      cloudSynced: 'Synced to your account',
      close: 'Close',
    },
    dashboard: {
      welcome: 'Welcome to Cyber Shield – Your Digital Safety Companion.',
      greetingUser: 'Hello, {name}. Review your safety progress and run a quick check below.',
      greetingGuest: 'Check suspicious links, evaluate passwords privately, and learn practical digital safety.',
      heroSubtitle: 'Your calm command center for phishing checks, scam call awareness, strong password hygiene, and guided fraud response.',
      scanQuickCta: 'Scan a Suspicious Link',
      askAiCta: 'Ask AI Assistant',
      readinessTitle: 'Safety readiness',
      readinessNoData: 'Not started yet',
      readinessDesc: 'Calculated strictly from the checklist items, Cyber Academy modules, and link scans you actually complete.',
      checklistLabel: 'Checklist',
      academyLabel: 'Academy',
      scansLabel: 'URL scans',
      quickAccessTitle: 'Protection tools',
      dailyTipTitle: 'Daily cybersecurity tip',
      checklistTitle: 'Security awareness checklist',
      recentScansTitle: 'Recent URL scans',
      recentScansEmpty: 'No links scanned yet. Use the Phishing Detector to inspect a suspicious URL.',
      recentActivityTitle: 'Recent activity',
      recentActivityEmpty: 'Your completed scans, quiz scores, and incident guides will appear here.',
      viewAllHistory: 'View all history',
      alertsTitle: 'Notices and alerts',
      alertThreatIntelOff: 'Google Safe Browsing key is not configured. URL scans currently use transparent heuristic analysis.',
      alertAiOff: 'Gemini AI key is not configured yet. Configure GEMINI_API_KEY in Settings > Secrets to enable the AI Assistant.',
      alertVerifyAccount: 'Sign in with Google to save scan history, academy badges, and incident drafts securely.',
      alertAllReady: 'All configured backend services are ready.',
    },
    phishing: {
      title: 'Phishing & Scam Link Detector',
      subtitle: 'Inspect website addresses for lookalike domains, shortened links, suspicious keywords, and encryption status without opening the page.',
      inputLabel: 'Website URL to analyze',
      inputPlaceholder: 'https://example.com/login',
      analyzeBtn: 'Analyze URL',
      analyzingBtn: 'Analyzing...',
      demoNote: 'Never click unexpected links. Cyber Shield inspects URL structure safely without rendering external websites.',
      examplesLabel: 'Try sample patterns:',
      riskSafe: 'SAFE',
      riskSuspicious: 'SUSPICIOUS',
      riskDangerous: 'DANGEROUS',
      sourceHeuristic: 'Heuristic Analysis',
      sourceThreatIntel: 'Google Safe Browsing',
      sourceHybrid: 'Threat Intel + Heuristics',
      submittedUrl: 'Submitted URL',
      analysisTitle: 'Security analysis',
      reasonsTitle: 'Why it received this assessment',
      indicatorsTitle: 'Detected warning indicators',
      recommendationsTitle: 'Safety recommendations',
      noIndicators: 'No suspicious structural indicators triggered.',
      scannedAtLabel: 'Scan date & time',
      httpsLabel: 'HTTPS encrypted',
      httpLabel: 'Unencrypted HTTP',
      shortenerWarning: 'Shortened link detected — destination was not automatically opened for your safety.',
      httpsDisclaimer: 'Important: HTTPS encrypts data in transit but does not guarantee a website is genuine. Phishing sites also use HTTPS.',
      tlsLabel: 'Certificate status',
      tlsValid: 'Valid TLS certificate',
      tlsInvalid: 'Invalid or untrusted certificate',
      tlsNotChecked: 'Not checked (skipped for safety or unreachable)',
      openWarning: 'Potentially risky links are displayed as plain text and never opened automatically.',
      clearResult: 'Clear result',
      savedCloud: 'Saved to your account scan history.',
      savedLocal: 'Saved in local session history (sign in to persist in cloud).',
    },
    spam: {
      title: 'Spam & Fraud Call Awareness',
      subtitle: 'Search community-reported phone numbers and contribute reports to help warn others about scam callers.',
      limitationTitle: 'Important platform limitation',
      limitationBody: 'A web browser cannot automatically detect incoming phone calls or show live caller ID. Real-time incoming-call blocking requires a mobile app with OS-level call screening permissions or carrier integrations. Cyber Shield never fabricates caller identities or reports.',
      lookupTitle: 'Check a phone number',
      countryCodeLabel: 'Country code',
      phoneLabel: 'Phone number',
      phonePlaceholder: '98765 43210',
      lookupBtn: 'Search reports',
      lookingUp: 'Searching...',
      noReports: 'No known reports found',
      suspiciousReports: 'Community-reported suspicious number',
      highRiskReports: 'High-risk reported number',
      reportsCountLabel: 'Community reports',
      reportTitle: 'Report a suspicious number',
      reportSubtitle: 'Do not include your own phone number, OTPs, account numbers, or personal details in the summary.',
      categoryLabel: 'Scam category',
      summaryLabel: 'Brief description',
      summaryPlaceholder: 'Example: Caller claimed to be from a bank asking to update KYC urgently.',
      submitReportBtn: 'Submit report',
      submittingReport: 'Submitting...',
      signInRequiredToReport: 'Sign in with Google to submit a community spam report.',
      reportSuccess: 'Thank you. Your community report has been saved without storing your personal contact details.',
      tipsTitle: 'Fraud call prevention tips',
      categories: {
        bank_impersonation: 'Bank impersonation',
        otp_scam: 'OTP / verification scam',
        kyc_fraud: 'KYC update fraud',
        tech_support: 'Fake tech support',
        loan_scam: 'Instant loan scam',
        lottery_fraud: 'Lottery / prize fraud',
        job_scam: 'Fake job offer',
        robocall: 'Automated robocall',
        other: 'Other suspicious call',
      },
      tips: [
        'Banks, police, and government agencies never ask for your OTP, ATM PIN, or UPI PIN over a phone call.',
        'If a caller creates urgency about a frozen account or parcel, hang up and call back using the official number on your card or statement.',
        'Never install remote screen-sharing apps (such as AnyDesk or TeamViewer) on the instruction of an unknown caller.',
        'Enable built-in spam protection in your phone app and report fraud calls immediately.',
      ],
    },
    password: {
      title: 'Password Safety Center',
      subtitle: 'Check password strength locally in your browser and generate cryptographically secure passwords.',
      privacyBanner: '100% local in your browser: passwords you type or generate are never stored, logged, or sent to any server or AI service.',
      checkerTitle: 'Password strength checker',
      inputLabel: 'Test a password',
      inputPlaceholder: 'Type a sample password to test...',
      showPassword: 'Show',
      hidePassword: 'Hide',
      strengthLabels: {
        'Very Weak': 'Very Weak',
        Weak: 'Weak',
        Moderate: 'Moderate',
        Strong: 'Strong',
        'Very Strong': 'Very Strong',
      },
      entropyLabel: 'Estimated entropy',
      crackTimeLabel: 'Offline crack estimate',
      checksTitle: 'Security criteria',
      checkLabels: {
        minLength12: 'At least 12 characters',
        hasLowercase: 'Lowercase letters (a–z)',
        hasUppercase: 'Uppercase letters (A–Z)',
        hasNumber: 'Numbers (0–9)',
        hasSymbol: 'Symbols (!@#$…)',
        noCommonPattern: 'No common word or sequence',
        noRepeatedChars: 'No triple repeated characters',
      },
      warningsTitle: 'Warnings',
      recommendationsTitle: 'Recommendations',
      generatorTitle: 'Secure password generator',
      lengthLabel: 'Length',
      includeUpper: 'Uppercase',
      includeLower: 'Lowercase',
      includeNumbers: 'Numbers',
      includeSymbols: 'Symbols',
      generateBtn: 'Generate new password',
      mfaTitle: 'Always pair strong passwords with MFA',
      mfaBody: 'Even a strong password can be exposed in a phishing attack or data breach. Turn on Multi-Factor Authentication (authenticator app or passkey) on email, banking, and social accounts.',
      educationTitle: 'Strong password habits',
      educationPoints: [
        'Use a unique password for every important account — never reuse your email or banking password.',
        'Consider a 4-word random passphrase: easy to remember and hard for computers to guess.',
        'Use a trusted password manager so you only need to memorize one strong master password.',
        'Avoid birthdays, phone numbers, vehicle plates, and simple substitutions like "P@ssw0rd".',
      ],
    },
    privacy: {
      title: 'Digital Privacy Center',
      subtitle: 'Practical guidance for protecting your personal data, social accounts, browser permissions, and online identity.',
      checklistTitle: 'Privacy checkup checklist',
      checklistSubtitle: 'Track the steps you have actually completed on your devices.',
      topicsTitle: 'Essential privacy guides',
    },
    academy: {
      title: 'Cyber Academy',
      subtitle: 'Beginner-friendly lessons, interactive quizzes, and achievement badges across 9 core digital safety topics.',
      progressLabel: 'Academy progress',
      completedLabel: 'Completed',
      badgesTitle: 'Achievement badges',
      startLesson: 'Start lesson',
      reviewLesson: 'Review lesson',
      takeQuiz: 'Take quiz',
      submitQuiz: 'Submit answers',
      nextQuestion: 'Next question',
      retakeQuiz: 'Retake quiz',
      quizPassed: 'Module completed! Badge progress updated.',
      quizRetry: 'Good try — review the explanations and retake to pass (70%+).',
      scoreLabel: 'Score',
      bestScoreLabel: 'Best score',
      explanationLabel: 'Explanation',
      markComplete: 'Lesson read — start quiz',
    },
    assistant: {
      title: 'Cyber Shield AI Assistant',
      subtitle: 'Ask plain-language questions about suspicious messages, scams, phishing attempts, and online safety.',
      disclaimer: 'AI guidance is educational only. Never paste passwords, OTPs, PINs, or bank card numbers into chat.',
      notConfiguredTitle: 'AI service not configured',
      notConfiguredBody: 'To enable live AI responses, configure GEMINI_API_KEY in Settings > Secrets and restart the server. Cyber Shield never simulates fake AI answers.',
      inputPlaceholder: 'Ask about a suspicious message, scam, or security step...',
      sendBtn: 'Send',
      resetChat: 'Reset chat',
      suggestedTitle: 'Suggested questions',
      suggestedQuestions: [
        'How do I spot a fake bank KYC SMS or WhatsApp message?',
        'What should I do immediately if I accidentally clicked a phishing link?',
        'Explain multi-factor authentication in simple words.',
        'Someone called asking for a UPI PIN to receive a refund — is that safe?',
      ],
      thinking: 'Thinking...',
      emptyGreeting: 'Ask any cybersecurity question in English, Telugu, or Hindi. For suspicious messages, paste only the message text with personal details removed.',
    },
    incident: {
      title: 'Cyber Incident Assistant',
      subtitle: 'Get immediate, step-by-step safety guidance after a suspected scam, phishing attempt, or hacked account.',
      officialNoticeTitle: 'Guidance only — not an official filing',
      officialNoticeBody: 'Submitting this form generates an action plan and optional private draft for your records. It does not file a police complaint or notify your bank. Use the official portals listed below for formal reporting.',
      privacyWarning: 'Do NOT enter passwords, OTPs, ATM/UPI PINs, CVVs, or full bank account numbers.',
      selectTypeLabel: 'What happened?',
      descriptionLabel: 'Brief description',
      descriptionPlaceholder: 'Describe what happened in your own words (remove any sensitive numbers or passwords)...',
      dateLabel: 'Date of incident',
      detailsLabel: 'Additional safe details (optional)',
      detailsPlaceholder: 'Platform name, suspicious domain text, or whether money was transferred.',
      evidenceLabel: 'Optional evidence file name (local reference)',
      evidenceHint: 'We record only the file name locally in your draft (e.g. screenshot_note.png). Files are never uploaded.',
      generatePlanBtn: 'Generate safety plan',
      saveDraftBtn: 'Save private draft',
      savedDraftsTitle: 'Saved incident drafts',
      noDrafts: 'No saved drafts yet.',
      immediateStepsTitle: 'Immediate actions',
      accountProtectionTitle: 'Account protection steps',
      nextStepsTitle: 'What to do next',
      helplineTitle: 'National Cyber Crime Reporting (India)',
      helplineDesc: 'For online financial cyber fraud, call immediately to improve the chance of freezing stolen funds.',
      portalLabel: 'Official portal',
      types: {
        phishing_website: 'Phishing website',
        financial_fraud: 'Online financial fraud',
        suspicious_call: 'Suspicious phone call',
        social_media_fraud: 'Social media fraud',
        identity_theft: 'Identity theft',
        account_hacking: 'Account hacking',
        suspicious_message: 'Suspicious email or message',
        other: 'Other cyber incident',
      },
    },
    history: {
      title: 'Scan History',
      subtitle: 'Review your previous URL analyses and remove entries anytime.',
      filterLabel: 'Filter by risk level',
      emptyTitle: 'No scans recorded yet',
      emptyBody: 'Analyze a website link in the Phishing Detector to build your history.',
      goToScanner: 'Open Phishing Detector',
      sourceLabel: 'Source',
      urlLabel: 'URL',
      riskLabel: 'Risk',
      dateLabel: 'Scanned',
      actionsLabel: 'Actions',
      clearAllBtn: 'Clear local history',
    },
    settings: {
      title: 'Settings & Preferences',
      subtitle: 'Customize language, theme, alert visibility, and account sync.',
      appearanceTitle: 'Appearance',
      appearanceDesc: 'Switch between Cyber Neon dark mode and high-contrast light mode.',
      languageTitle: 'Language',
      languageDesc: 'Selecting Telugu or Hindi displays the platform as Cyber Kavach across all modules.',
      alertsTitle: 'Security alerts',
      alertsDesc: 'Show capability and account reminders inside the dashboard header and overview.',
      profileTitle: 'Profile preferences',
      displayNameLabel: 'Display name',
      saveProfileBtn: 'Save preferences',
      profileSaved: 'Preferences saved.',
      accountTitle: 'Account & sync',
      authHint: 'Google Sign-In keeps your scan history, academy progress, and incident drafts private to your account.',
      integrationsTitle: 'Backend integration status',
      geminiStatusLabel: 'Gemini AI Assistant',
      safeBrowsingStatusLabel: 'Google Safe Browsing v4',
      configured: 'Configured',
      notConfigured: 'Not configured',
      resetLocalBtn: 'Clear local session data',
      resetConfirm: 'Local session scans and checklist cache cleared.',
    },
  },
  te: {
    brandName: 'Cyber Kavach',
    tagline: 'మీ డిజిటల్ భద్రతా సహచరుడు',
    nav: {
      dashboard: 'హోమ్ డ్యాష్‌బోర్డ్',
      phishing: 'ఫిషింగ్ డిటెక్టర్',
      spam: 'స్పామ్ కాల్ అవగాహన',
      password: 'పాస్‌వర్డ్ సెంటర్',
      privacy: 'ప్రైవసీ సెంటర్',
      academy: 'సైబర్ అకాడమీ',
      assistant: 'AI అసిస్టెంట్',
      incident: 'ఇన్సిడెంట్ అసిస్టెంట్',
      history: 'స్కాన్ హిస్టరీ',
      settings: 'సెట్టింగ్స్',
    },
    common: {
      signIn: 'Google తో సైన్ ఇన్ చేయండి',
      signOut: 'సైన్ అవుట్',
      signedInAs: 'సైన్ ఇన్ అయిన ఖాతా',
      guestMode: 'అతిథి సెషన్',
      save: 'సేవ్ చేయండి',
      cancel: 'రద్దు చేయండి',
      reset: 'రీసెట్',
      delete: 'తొలగించండి',
      copy: 'కాపీ చేయండి',
      copied: 'కాపీ అయింది',
      loading: 'లోడ్ అవుతోంది...',
      clear: 'క్లియర్',
      search: 'వెతకండి',
      all: 'అన్నీ',
      submit: 'సమర్పించండి',
      back: 'వెనుకకు',
      openTool: 'ఓపెన్ చేయండి',
      darkMode: 'డార్క్ మోడ్',
      lightMode: 'లైట్ మోడ్',
      language: 'భాష',
      notifications: 'భద్రతా హెచ్చరికలు',
      noNotifications: 'ప్రస్తుతం కొత్త హెచ్చరికలు లేవు.',
      localSessionNotice: 'ఈ బ్రౌజర్ సెషన్‌లో మాత్రమే సేవ్ అవుతోంది. పరికరాల మధ్య సింక్ చేయడానికి Google తో సైన్ ఇన్ చేయండి.',
      cloudSynced: 'మీ ఖాతాతో సింక్ అయింది',
      close: 'మూసివేయండి',
    },
    dashboard: {
      welcome: 'సైబర్ కవచ్‌కు స్వాగతం – మీ డిజిటల్ భద్రతా సహచరుడు.',
      greetingUser: 'నమస్కారం, {name}. మీ భద్రతా పురోగతిని ఇక్కడ పరిశీలించండి.',
      greetingGuest: 'అనుమానాస్పద లింక్‌లను తనిఖీ చేయండి, పాస్‌వర్డ్ భద్రతను పరీక్షించండి మరియు సైబర్ మోసాల నుండి రక్షించుకోండి.',
      heroSubtitle: 'ఫిషింగ్ లింక్ తనిఖీలు, స్పామ్ కాల్ అవగాహన, బలమైన పాస్‌వర్డ్‌లు మరియు సైబర్ ఘటనల మార్గదర్శకత్వం కోసం ఒకే వేదిక.',
      scanQuickCta: 'లింక్ స్కాన్ చేయండి',
      askAiCta: 'AI అసిస్టెంట్‌ను అడగండి',
      readinessTitle: 'భద్రతా సిద్ధత',
      readinessNoData: 'ఇంకా ప్రారంభించలేదు',
      readinessDesc: 'మీరు పూర్తి చేసిన చెక్‌లిస్ట్ అంశాలు, అకాడమీ పాఠాలు మరియు URL స్కాన్‌ల ఆధారంగా మాత్రమే లెక్కించబడుతుంది.',
      checklistLabel: 'చెక్‌లిస్ట్',
      academyLabel: 'అకాడమీ',
      scansLabel: 'URL స్కాన్లు',
      quickAccessTitle: 'రక్షణ సాధనాలు',
      dailyTipTitle: 'నేటి సైబర్ భద్రతా చిట్కా',
      checklistTitle: 'భద్రతా అవగాహన చెక్‌లిస్ట్',
      recentScansTitle: 'ఇటీవలి URL స్కాన్లు',
      recentScansEmpty: 'ఇంకా లింక్‌లు స్కాన్ చేయలేదు. అనుమానాస్పద URLను తనిఖీ చేయండి.',
      recentActivityTitle: 'ఇటీవలి కార్యకలాపాలు',
      recentActivityEmpty: 'మీ స్కాన్లు, క్విజ్ స్కోర్లు మరియు ఘటన మార్గదర్శకాలు ఇక్కడ కనిపిస్తాయి.',
      viewAllHistory: 'మొత్తం చరిత్ర చూడండి',
      alertsTitle: 'సూచనలు & హెచ్చరికలు',
      alertThreatIntelOff: 'Google Safe Browsing కీ సెట్ చేయబడలేదు. ప్రస్తుతం హ్యూరిస్టిక్ విశ్లేషణ మాత్రమే ఉపయోగించబడుతోంది.',
      alertAiOff: 'Gemini AI కీ ఇంకా సెట్ చేయబడలేదు. AI అసిస్టెంట్ కోసం Settings > Secrets లో GEMINI_API_KEY జోడించండి.',
      alertVerifyAccount: 'స్కాన్ హిస్టరీ మరియు బ్యాడ్జ్‌లను భద్రపరచడానికి Google తో సైన్ ఇన్ చేయండి.',
      alertAllReady: 'కాన్ఫిగర్ చేసిన అన్ని సేవలు సిద్ధంగా ఉన్నాయి.',
    },
    phishing: {
      title: 'ఫిషింగ్ & స్కామ్ లింక్ డిటెక్టర్',
      subtitle: 'పేజీని ఓపెన్ చేయకుండానే నకిలీ డొమైన్‌లు, షార్టెన్ చేసిన లింక్‌లు మరియు అనుమానాస్పద సూచికలను విశ్లేషించండి.',
      inputLabel: 'తనిఖీ చేయాల్సిన వెబ్‌సైట్ URL',
      inputPlaceholder: 'https://example.com/login',
      analyzeBtn: 'URL విశ్లేషించండి',
      analyzingBtn: 'విశ్లేషిస్తోంది...',
      demoNote: 'తెలియని లింక్‌లను క్లిక్ చేయకండి. Cyber Kavach వెబ్‌సైట్‌ను తెరవకుండానే దాని నిర్మాణాన్ని సురక్షితంగా పరిశీలిస్తుంది.',
      examplesLabel: 'ఉదాహరణలను ప్రయత్నించండి:',
      riskSafe: 'సురక్షితం',
      riskSuspicious: 'అనుమానాస్పదం',
      riskDangerous: 'ప్రమాదకరం',
      sourceHeuristic: 'హ్యూరిస్టిక్ విశ్లేషణ',
      sourceThreatIntel: 'Google Safe Browsing',
      sourceHybrid: 'థ్రెట్ ఇంటెల్ + హ్యూరిస్టిక్స్',
      submittedUrl: 'సమర్పించిన URL',
      analysisTitle: 'భద్రతా విశ్లేషణ',
      reasonsTitle: 'ఈ అంచనాకు కారణాలు',
      indicatorsTitle: 'గుర్తించిన హెచ్చరిక సూచికలు',
      recommendationsTitle: 'భద్రతా సూచనలు',
      noIndicators: 'ప్రధాన అనుమానాస్పద నమూనాలు కనిపించలేదు.',
      scannedAtLabel: 'స్కాన్ తేదీ & సమయం',
      httpsLabel: 'HTTPS ఎన్‌క్రిప్ట్ చేయబడింది',
      httpLabel: 'ఎన్‌క్రిప్ట్ కాని HTTP',
      shortenerWarning: 'షార్ట్‌లింక్ గుర్తించబడింది — భద్రత కోసం అసలు పేజీని ఆటోమేటిక్‌గా ఓపెన్ చేయలేదు.',
      httpsDisclaimer: 'గమనిక: HTTPS కేవలం కనెక్షన్ ఎన్‌క్రిప్ట్ చేస్తుంది మాత్రమే; సైట్ నమ్మదగిందని హామీ ఇవ్వదు.',
      tlsLabel: 'సర్టిఫికెట్ స్థితి',
      tlsValid: 'చెల్లుబాటు అయ్యే TLS సర్టిఫికెట్',
      tlsInvalid: 'చెల్లని సర్టిఫికెట్',
      tlsNotChecked: 'తనిఖీ చేయబడలేదు',
      openWarning: 'ప్రమాదకర లింక్‌లు ఆటోమేటిక్‌గా ఓపెన్ చేయబడవు.',
      clearResult: 'ఫలితం క్లియర్ చేయండి',
      savedCloud: 'మీ ఖాతా స్కాన్ హిస్టరీలో సేవ్ చేయబడింది.',
      savedLocal: 'స్థానిక సెషన్‌లో సేవ్ అయింది.',
    },
    spam: {
      title: 'స్పామ్ & ఫ్రాడ్ కాల్ అవగాహన',
      subtitle: 'కమ్యూనిటీ నివేదించిన అనుమానాస్పద నంబర్లను వెతకండి మరియు ఇతరులను అప్రమత్తం చేయండి.',
      limitationTitle: 'ముఖ్యమైన పరిమితి గమనిక',
      limitationBody: 'సాధారణ వెబ్‌సైట్ వచ్చే ఫోన్ కాల్స్‌ను ఆటోమేటిక్‌గా గుర్తించలేదు లేదా లైవ్ కాలర్ ఐడిని చూపలేదు. దాని కోసం మొబైల్ యాప్ మరియు పరికర అనుమతులు అవసరం. Cyber Kavach ఎప్పుడూ నకిలీ రిపోర్టులను సృష్టించదు.',
      lookupTitle: 'ఫోన్ నంబర్ తనిఖీ చేయండి',
      countryCodeLabel: 'దేశ కోడ్',
      phoneLabel: 'ఫోన్ నంబర్',
      phonePlaceholder: '98765 43210',
      lookupBtn: 'రిపోర్టులు వెతకండి',
      lookingUp: 'వెతుకుతోంది...',
      noReports: 'తెలిసిన రిపోర్టులు లేవు',
      suspiciousReports: 'కమ్యూనిటీ నివేదించిన అనుమానాస్పద నంబర్',
      highRiskReports: 'అధిక ప్రమాద రిపోర్టు నంబర్',
      reportsCountLabel: 'కమ్యూనిటీ రిపోర్టులు',
      reportTitle: 'అనుమానాస్పద నంబర్‌ను నివేదించండి',
      reportSubtitle: 'వివరాలలో మీ స్వంత ఫోన్ నంబర్, OTP లేదా బ్యాంక్ వివరాలను రాయవద్దు.',
      categoryLabel: 'మోసం రకం',
      summaryLabel: 'సంక్షిప్త వివరణ',
      summaryPlaceholder: 'ఉదాహరణ: బ్యాంక్ అధికారిగా చెప్పి KYC అప్‌డేట్ చేయాలని అడిగారు.',
      submitReportBtn: 'రిపోర్ట్ సమర్పించండి',
      submittingReport: 'పంపిస్తోంది...',
      signInRequiredToReport: 'కమ్యూనిటీ రిపోర్ట్ సమర్పించడానికి Google తో సైన్ ఇన్ చేయండి.',
      reportSuccess: 'ధన్యవాదాలు. మీ రిపోర్ట్ వ్యక్తిగత సమాచారం లేకుండా సేవ్ అయింది.',
      tipsTitle: 'ఫ్రాడ్ కాల్ రక్షణ చిట్కాలు',
      categories: {
        bank_impersonation: 'బ్యాంక్ పేరుతో మోసం',
        otp_scam: 'OTP / ధృవీకరణ మోసం',
        kyc_fraud: 'KYC అప్‌డేట్ మోసం',
        tech_support: 'నకిలీ టెక్ సపోర్ట్',
        loan_scam: 'తక్షణ రుణ మోసం',
        lottery_fraud: 'లాటరీ / బహుమతి మోసం',
        job_scam: 'నకిలీ ఉద్యోగ ఆఫర్',
        robocall: 'ఆటోమేటెడ్ రోబోకాల్',
        other: 'ఇతర అనుమానాస్పద కాల్',
      },
      tips: [
        'బ్యాంకులు, పోలీసులు లేదా ప్రభుత్వ సంస్థలు ఫోన్‌లో OTP, ATM PIN లేదా UPI PIN ఎప్పుడూ అడగవు.',
        'ఖాతా బ్లాక్ అవుతుందని భయపెడితే కాల్ కట్ చేసి అధికారిక నంబర్‌కు మీరే కాల్ చేయండి.',
        'తెలియని కాలర్లు చెప్పినట్లు స్క్రీన్-షేరింగ్ యాప్స్ (AnyDesk/TeamViewer) ఇన్‌స్టాల్ చేయవద్దు.',
        'మీ ఫోన్‌లో బిల్ట్-ఇన్ స్పామ్ ప్రొటెక్షన్ ఆన్ చేసి అనుమానాస్పద కాల్స్‌ను నివేదించండి.',
      ],
    },
    password: {
      title: 'పాస్‌వర్డ్ సేఫ్టీ సెంటర్',
      subtitle: 'మీ బ్రౌజర్‌లోనే సురక్షితంగా పాస్‌వర్డ్ బలాన్ని పరీక్షించండి మరియు బలమైన పాస్‌వర్డ్‌లను రూపొందించండి.',
      privacyBanner: '100% స్థానిక గోప్యత: మీరు టైప్ చేసిన పాస్‌వర్డ్‌లు ఎక్కడా సేవ్ చేయబడవు మరియు ఏ సర్వర్‌కు పంపబడవు.',
      checkerTitle: 'పాస్‌వర్డ్ బలం తనిఖీ',
      inputLabel: 'పాస్‌వర్డ్‌ను పరీక్షించండి',
      inputPlaceholder: 'నమూనా పాస్‌వర్డ్ టైప్ చేయండి...',
      showPassword: 'చూపించు',
      hidePassword: 'దాచు',
      strengthLabels: {
        'Very Weak': 'చాలా బలహీనం',
        Weak: 'బలహీనం',
        Moderate: 'మధ్యస్థం',
        Strong: 'బలమైనది',
        'Very Strong': 'చాలా బలమైనది',
      },
      entropyLabel: 'ఎంట్రోపీ అంచనా',
      crackTimeLabel: 'అంచనా సమయం',
      checksTitle: 'భద్రతా ప్రమాణాలు',
      checkLabels: {
        minLength12: 'కనీసం 12 అక్షరాలు',
        hasLowercase: 'చిన్న అక్షరాలు (a–z)',
        hasUppercase: 'పెద్ద అక్షరాలు (A–Z)',
        hasNumber: 'అంకెలు (0–9)',
        hasSymbol: 'చిహ్నాలు (!@#$…)',
        noCommonPattern: 'సాధారణ పదాలు/వరుసలు లేవు',
        noRepeatedChars: 'వరుసగా ఒకే అక్షరం లేదు',
      },
      warningsTitle: 'హెచ్చరికలు',
      recommendationsTitle: 'సూచనలు',
      generatorTitle: 'సురక్షిత పాస్‌వర్డ్ జనరేటర్',
      lengthLabel: 'పొడవు',
      includeUpper: 'పెద్ద అక్షరాలు',
      includeLower: 'చిన్న అక్షరాలు',
      includeNumbers: 'అంకెలు',
      includeSymbols: 'చిహ్నాలు',
      generateBtn: 'కొత్త పాస్‌వర్డ్ సృష్టించండి',
      mfaTitle: 'ఎప్పుడూ MFA తో కలిపి ఉపయోగించండి',
      mfaBody: 'బలమైన పాస్‌వర్డ్ ఉన్నా, ఈమెయిల్ మరియు బ్యాంకింగ్ ఖాతాలకు Multi-Factor Authentication (MFA) తప్పనిసరిగా ఆన్ చేయండి.',
      educationTitle: 'మంచి పాస్‌వర్డ్ అలవాట్లు',
      educationPoints: [
        'ప్రతి ముఖ్యమైన ఖాతాకు వేర్వేరు పాస్‌వర్డ్ ఉపయోగించండి.',
        'గుర్తుపెట్టుకోవడానికి సులభంగా ఉండే 4 యాదృచ్ఛిక పదాల పాస్‌ఫ్రేజ్ వాడండి.',
        'నమ్మకమైన పాస్‌వర్డ్ మేనేజర్ ఉపయోగించండి.',
        'పుట్టిన తేదీలు, ఫోన్ నంబర్లు మరియు "123456" వంటి సులభ పాస్‌వర్డ్‌లను నివారించండి.',
      ],
    },
    privacy: {
      title: 'డిజిటల్ ప్రైవసీ సెంటర్',
      subtitle: 'వ్యక్తిగత డేటా, సోషల్ మీడియా ఖాతాలు మరియు బ్రౌజర్ అనుమతులను రక్షించుకునే సులభ మార్గాలు.',
      checklistTitle: 'ప్రైవసీ తనిఖీ చెక్‌లిస్ట్',
      checklistSubtitle: 'మీ పరికరాలలో పూర్తి చేసిన దశలను మార్క్ చేయండి.',
      topicsTitle: 'ముఖ్యమైన ప్రైవసీ మార్గదర్శకాలు',
    },
    academy: {
      title: 'సైబర్ అకాడమీ',
      subtitle: '9 ముఖ్యమైన సైబర్ భద్రతా అంశాలపై సరళమైన పాఠాలు, క్విజ్‌లు మరియు బ్యాడ్జ్‌లు.',
      progressLabel: 'అకాడమీ పురోగతి',
      completedLabel: 'పూర్తయినవి',
      badgesTitle: 'బ్యాడ్జ్‌లు',
      startLesson: 'పాఠం ప్రారంభించండి',
      reviewLesson: 'మళ్ళీ చూడండి',
      takeQuiz: 'క్విజ్ రాయండి',
      submitQuiz: 'సమాధానాలు సమర్పించండి',
      nextQuestion: 'తదుపరి ప్రశ్న',
      retakeQuiz: 'మళ్ళీ ప్రయత్నించండి',
      quizPassed: 'మాడ్యూల్ పూర్తయింది! బ్యాడ్జ్ అప్‌డేట్ అయింది.',
      quizRetry: 'మళ్ళీ ప్రయత్నించండి — ఉత్తీర్ణతకు 70% లేదా అంతకంటే ఎక్కువ కావాలి.',
      scoreLabel: 'స్కోర్',
      bestScoreLabel: 'ఉత్తమ స్కోర్',
      explanationLabel: 'వివరణ',
      markComplete: 'పాఠం చదివాను — క్విజ్ ప్రారంభించండి',
    },
    assistant: {
      title: 'Cyber Kavach AI అసిస్టెంట్',
      subtitle: 'అనుమానాస్పద సందేశాలు, స్కామ్‌లు మరియు ఆన్‌లైన్ భద్రతపై సరళమైన తెలుగులో ప్రశ్నలు అడగండి.',
      disclaimer: 'ఇది సాధారణ భద్రతా మార్గదర్శకత్వం మాత్రమే. పాస్‌వర్డ్‌లు, OTPలు లేదా PINలు చాట్‌లో షేర్ చేయవద్దు.',
      notConfiguredTitle: 'AI సేవ కాన్ఫిగర్ చేయబడలేదు',
      notConfiguredBody: 'లైవ్ AI సమాధానాల కోసం Settings > Secrets లో GEMINI_API_KEY సెట్ చేయండి. Cyber Kavach నకిలీ AI సమాధానాలు చూపదు.',
      inputPlaceholder: 'అనుమానాస్పద మెసేజ్ లేదా భద్రతా ప్రశ్న అడగండి...',
      sendBtn: 'పంపండి',
      resetChat: 'చాట్ రీసెట్',
      suggestedTitle: 'సూచించిన ప్రశ్నలు',
      suggestedQuestions: [
        'నకిలీ బ్యాంక్ KYC SMS లేదా WhatsApp మెసేజ్‌ను ఎలా గుర్తించాలి?',
        'ఫిషింగ్ లింక్‌పై పొరపాటున క్లిక్ చేస్తే వెంటనే ఏం చేయాలి?',
        'మల్టీ-ఫ్యాక్టర్ అథెంటికేషన్ (MFA) అంటే ఏమిటి?',
        'రీఫండ్ కోసం UPI PIN అడిగే కాల్ నిజమైనదా?',
      ],
      thinking: 'ఆలోచిస్తోంది...',
      emptyGreeting: 'తెలుగు, హిందీ లేదా ఇంగ్లీష్‌లో ఏ సైబర్ భద్రతా ప్రశ్ననైనా అడగండి.',
    },
    incident: {
      title: 'సైబర్ ఇన్సిడెంట్ అసిస్టెంట్',
      subtitle: 'ఆన్‌లైన్ మోసం, ఫిషింగ్ లేదా ఖాతా హ్యాక్ జరిగినప్పుడు తక్షణ భద్రతా చర్యలు.',
      officialNoticeTitle: 'మార్గదర్శకత్వం మాత్రమే — అధికారిక ఫిర్యాదు కాదు',
      officialNoticeBody: 'ఈ ఫారమ్ తక్షణ భద్రతా ప్రణాళికను మాత్రమే రూపొందిస్తుంది. అధికారిక ఫిర్యాదు కోసం దిగువ ఉన్న ప్రభుత్వ పోర్టల్ లేదా 1930 హెల్ప్‌లైన్‌ను ఉపయోగించండి.',
      privacyWarning: 'పాస్‌వర్డ్‌లు, OTPలు, ATM/UPI PINలు లేదా CVVలు ఎంటర్ చేయవద్దు.',
      selectTypeLabel: 'ఏమి జరిగింది?',
      descriptionLabel: 'సంక్షిప్త వివరణ',
      descriptionPlaceholder: 'ఏమి జరిగిందో మీ మాటల్లో రాయండి...',
      dateLabel: 'ఘటన తేదీ',
      detailsLabel: 'అదనపు సురక్షిత వివరాలు (ఐచ్ఛికం)',
      detailsPlaceholder: 'యాప్ పేరు లేదా అనుమానాస్పద వెబ్‌సైట్ పేరు.',
      evidenceLabel: 'ఆధార ఫైల్ పేరు (స్థానిక రిఫరెన్స్)',
      evidenceHint: 'ఫైల్ పేరు మాత్రమే రిఫరెన్స్ కోసం సేవ్ అవుతుంది; ఫైల్ అప్‌లోడ్ కాదు.',
      generatePlanBtn: 'భద్రతా ప్రణాళిక రూపొందించండి',
      saveDraftBtn: 'ప్రైవేట్ డ్రాఫ్ట్ సేవ్ చేయండి',
      savedDraftsTitle: 'సేవ్ చేసిన డ్రాఫ్ట్‌లు',
      noDrafts: 'డ్రాఫ్ట్‌లు ఇంకా లేవు.',
      immediateStepsTitle: 'తక్షణ చర్యలు',
      accountProtectionTitle: 'ఖాతా రక్షణ చర్యలు',
      nextStepsTitle: 'తర్వాత ఏం చేయాలి',
      helplineTitle: 'జాతీయ సైబర్ క్రైమ్ రిపోర్టింగ్ (భారతదేశం)',
      helplineDesc: 'ఆర్థిక సైబర్ మోసం జరిగితే వెంటనే 1930 కు కాల్ చేయండి.',
      portalLabel: 'అధికారిక పోర్టల్',
      types: {
        phishing_website: 'ఫిషింగ్ వెబ్‌సైట్',
        financial_fraud: 'ఆన్‌లైన్ ఆర్థిక మోసం',
        suspicious_call: 'అనుమానాస్పద ఫోన్ కాల్',
        social_media_fraud: 'సోషల్ మీడియా మోసం',
        identity_theft: 'గుర్తింపు చోరీ',
        account_hacking: 'ఖాతా హ్యాకింగ్',
        suspicious_message: 'అనుమానాస్పద ఇమెయిల్ / మెసేజ్',
        other: 'ఇతర సైబర్ ఘటన',
      },
    },
    history: {
      title: 'స్కాన్ హిస్టరీ',
      subtitle: 'మీ మునుపటి URL విశ్లేషణలను ఇక్కడ చూడవచ్చు.',
      filterLabel: 'ప్రమాద స్థాయి వారీగా ఫిల్టర్',
      emptyTitle: 'స్కాన్లు ఇంకా లేవు',
      emptyBody: 'ఫిషింగ్ డిటెక్టర్‌లో ఒక లింక్‌ను తనిఖీ చేసి ప్రారంభించండి.',
      goToScanner: 'ఫిషింగ్ డిటెక్టర్ ఓపెన్ చేయండి',
      sourceLabel: 'మూలం',
      urlLabel: 'URL',
      riskLabel: 'ప్రమాదం',
      dateLabel: 'స్కాన్ సమయం',
      actionsLabel: 'చర్యలు',
      clearAllBtn: 'స్థానిక హిస్టరీ క్లియర్',
    },
    settings: {
      title: 'సెట్టింగ్స్ & ప్రాధాన్యతలు',
      subtitle: 'భాష, థీమ్, అలర్ట్‌లు మరియు ఖాతా సింక్‌ను మార్చుకోండి.',
      appearanceTitle: 'థీమ్',
      appearanceDesc: 'డార్క్ మోడ్ మరియు లైట్ మోడ్ మధ్య మారండి.',
      languageTitle: 'భాష',
      languageDesc: 'తెలుగు లేదా హిందీ ఎంచుకుంటే పేరు Cyber Kavach గా కనిపిస్తుంది.',
      alertsTitle: 'భద్రతా అలర్ట్‌లు',
      alertsDesc: 'డ్యాష్‌బోర్డ్‌లో హెచ్చరికలను చూపించండి.',
      profileTitle: 'ప్రొఫైల్ ప్రాధాన్యతలు',
      displayNameLabel: 'ప్రదర్శన పేరు',
      saveProfileBtn: 'ప్రాధాన్యతలు సేవ్ చేయండి',
      profileSaved: 'సేవ్ చేయబడింది.',
      accountTitle: 'ఖాతా & సింక్',
      authHint: 'Google సైన్-ఇన్ మీ డేటాను సురక్షితంగా సింక్ చేస్తుంది.',
      integrationsTitle: 'బ్యాకెండ్ సేవల స్థితి',
      geminiStatusLabel: 'Gemini AI అసిస్టెంట్',
      safeBrowsingStatusLabel: 'Google Safe Browsing v4',
      configured: 'కాన్ఫిగర్ చేయబడింది',
      notConfigured: 'కాన్ఫిగర్ కాలేదు',
      resetLocalBtn: 'స్థానిక సెషన్ డేటా క్లియర్',
      resetConfirm: 'స్థానిక సెషన్ డేటా క్లియర్ అయింది.',
    },
  },
  hi: {
    brandName: 'Cyber Kavach',
    tagline: 'आपका डिजिटल सुरक्षा साथी',
    nav: {
      dashboard: 'होम डैशबोर्ड',
      phishing: 'फ़िशिंग डिटेक्टर',
      spam: 'स्पैम कॉल जागरूकता',
      password: 'पासवर्ड सेंटर',
      privacy: 'प्राइवेसी सेंटर',
      academy: 'साइबर अकादमी',
      assistant: 'AI असिस्टेंट',
      incident: 'इंसिडेंट असिस्टेंट',
      history: 'स्कैन इतिहास',
      settings: 'सेटिंग्स',
    },
    common: {
      signIn: 'Google से साइन इन करें',
      signOut: 'साइन आउट',
      signedInAs: 'साइन इन खाता',
      guestMode: 'गेस्ट सत्र',
      save: 'सहेजें',
      cancel: 'रद्द करें',
      reset: 'रीसेट',
      delete: 'हटाएँ',
      copy: 'कॉपी करें',
      copied: 'कॉपी हो गया',
      loading: 'लोड हो रहा है...',
      clear: 'साफ़ करें',
      search: 'खोजें',
      all: 'सभी',
      submit: 'जमा करें',
      back: 'वापस',
      openTool: 'खोलें',
      darkMode: 'डार्क मोड',
      lightMode: 'लाइट मोड',
      language: 'भाषा',
      notifications: 'सुरक्षा अलर्ट',
      noNotifications: 'अभी कोई नई सूचना नहीं है।',
      localSessionNotice: 'यह केवल इस ब्राउज़र सत्र में सहेजा गया है। सभी डिवाइस पर सिंक करने के लिए Google से साइन इन करें।',
      cloudSynced: 'आपके खाते से सिंक',
      close: 'बंद करें',
    },
    dashboard: {
      welcome: 'साइबर कवच में आपका स्वागत है – आपका डिजिटल सुरक्षा साथी।',
      greetingUser: 'नमस्ते, {name}। अपनी सुरक्षा प्रगति देखें और त्वरित जाँच करें।',
      greetingGuest: 'संदिग्ध लिंक जाँचें, पासवर्ड सुरक्षित रूप से परखें और ऑनलाइन धोखाधड़ी से बचें।',
      heroSubtitle: 'फ़िशिंग जाँच, स्पैम कॉल जागरूकता, मज़बूत पासवर्ड और साइबर सहायता के लिए आपका सरल सुरक्षा केंद्र।',
      scanQuickCta: 'लिंक स्कैन करें',
      askAiCta: 'AI असिस्टेंट से पूछें',
      readinessTitle: 'सुरक्षा तैयारी',
      readinessNoData: 'अभी शुरू नहीं हुआ',
      readinessDesc: 'केवल आपके पूरे किए गए चेकलिस्ट आइटम, अकादमी पाठ और URL स्कैन के आधार पर गणना की जाती है।',
      checklistLabel: 'चेकलिस्ट',
      academyLabel: 'अकादमी',
      scansLabel: 'URL स्कैन',
      quickAccessTitle: 'सुरक्षा टूल',
      dailyTipTitle: 'आज का साइबर सुरक्षा सुझाव',
      checklistTitle: 'सुरक्षा जागरूकता चेकलिस्ट',
      recentScansTitle: 'हाल के URL स्कैन',
      recentScansEmpty: 'अभी कोई लिंक स्कैन नहीं किया गया। संदिग्ध URL की जाँच करें।',
      recentActivityTitle: 'हाल की गतिविधि',
      recentActivityEmpty: 'आपके स्कैन, क्विज़ स्कोर और रिपोर्ट गाइड यहाँ दिखाई देंगे।',
      viewAllHistory: 'पूरा इतिहास देखें',
      alertsTitle: 'सूचनाएँ और अलर्ट',
      alertThreatIntelOff: 'Google Safe Browsing कुंजी कॉन्फ़िगर नहीं है। अभी ह्यूरिस्टिक विश्लेषण चल रहा है।',
      alertAiOff: 'Gemini AI कुंजी कॉन्फ़िगर नहीं है। AI असिस्टेंट चालू करने के लिए Settings > Secrets में GEMINI_API_KEY जोड़ें।',
      alertVerifyAccount: 'स्कैन इतिहास और बैज सहेजने के लिए Google से साइन इन करें।',
      alertAllReady: 'सभी कॉन्फ़िगर की गई सेवाएँ तैयार हैं।',
    },
    phishing: {
      title: 'फ़िशिंग और स्कैम लिंक डिटेक्टर',
      subtitle: 'वेबसाइट खोले बिना नकली डोमेन, छोटे लिंक, संदिग्ध शब्दों और एन्क्रिप्शन स्थिति की जाँच करें।',
      inputLabel: 'जाँचने के लिए वेबसाइट URL',
      inputPlaceholder: 'https://example.com/login',
      analyzeBtn: 'URL जाँचें',
      analyzingBtn: 'जाँच हो रही है...',
      demoNote: 'अनजान लिंक पर क्लिक न करें। Cyber Kavach पेज खोले बिना उसके पैटर्न की सुरक्षित जाँच करता है।',
      examplesLabel: 'नमूना पैटर्न आज़माएँ:',
      riskSafe: 'सुरक्षित',
      riskSuspicious: 'संदिग्ध',
      riskDangerous: 'खतरनाक',
      sourceHeuristic: 'ह्यूरिस्टिक विश्लेषण',
      sourceThreatIntel: 'Google Safe Browsing',
      sourceHybrid: 'थ्रेट इंटेल + ह्यूरिस्टिक्स',
      submittedUrl: 'दर्ज किया गया URL',
      analysisTitle: 'सुरक्षा विश्लेषण',
      reasonsTitle: 'इस आकलन के कारण',
      indicatorsTitle: 'पाए गए चेतावनी संकेत',
      recommendationsTitle: 'सुरक्षा सुझाव',
      noIndicators: 'कोई संदिग्ध संरचनात्मक संकेत नहीं मिला।',
      scannedAtLabel: 'स्कैन तिथि और समय',
      httpsLabel: 'HTTPS एन्क्रिप्टेड',
      httpLabel: 'बिना एन्क्रिप्शन HTTP',
      shortenerWarning: 'छोटा लिंक मिला — सुरक्षा के लिए इसे अपने-आप खोला नहीं गया।',
      httpsDisclaimer: 'महत्वपूर्ण: HTTPS केवल ट्रैफ़िक एन्क्रिप्ट करता है, यह वेबसाइट के सुरक्षित होने की गारंटी नहीं है।',
      tlsLabel: 'सर्टिफिकेट स्थिति',
      tlsValid: 'मान्य TLS सर्टिफिकेट',
      tlsInvalid: 'अमान्य या अविश्वसनीय सर्टिफिकेट',
      tlsNotChecked: 'जाँचा नहीं गया',
      openWarning: 'संदिग्ध लिंक अपने-आप नहीं खोले जाते।',
      clearResult: 'परिणाम साफ़ करें',
      savedCloud: 'आपके खाते के स्कैन इतिहास में सहेजा गया।',
      savedLocal: 'स्थानीय सत्र में सहेजा गया।',
    },
    spam: {
      title: 'स्पैम और फ़्रॉड कॉल जागरूकता',
      subtitle: 'समुदाय द्वारा रिपोर्ट किए गए संदिग्ध नंबर खोजें और दूसरों को सतर्क करने के लिए रिपोर्ट करें।',
      limitationTitle: 'महत्वपूर्ण तकनीकी सीमा',
      limitationBody: 'एक सामान्य वेबसाइट आने वाली कॉल की पहचान या लाइव कॉलर आईडी नहीं दिखा सकती। इसके लिए मोबाइल ऐप और डिवाइस अनुमतियाँ आवश्यक होती हैं। Cyber Kavach कभी नकली रिपोर्ट नहीं दिखाता।',
      lookupTitle: 'फ़ोन नंबर जाँचें',
      countryCodeLabel: 'देश कोड',
      phoneLabel: 'फ़ोन नंबर',
      phonePlaceholder: '98765 43210',
      lookupBtn: 'रिपोर्ट खोजें',
      lookingUp: 'खोज रहा है...',
      noReports: 'कोई ज्ञात रिपोर्ट नहीं मिली',
      suspiciousReports: 'समुदाय द्वारा रिपोर्ट किया गया संदिग्ध नंबर',
      highRiskReports: 'उच्च-जोखिम रिपोर्ट नंबर',
      reportsCountLabel: 'समुदाय रिपोर्ट',
      reportTitle: 'संदिग्ध नंबर रिपोर्ट करें',
      reportSubtitle: 'विवरण में अपना फ़ोन नंबर, OTP या बैंकिंग जानकारी बिल्कुल न लिखें।',
      categoryLabel: 'धोखाधड़ी का प्रकार',
      summaryLabel: 'संक्षिप्त विवरण',
      summaryPlaceholder: 'उदाहरण: कॉलर ने बैंक अधिकारी बनकर KYC अपडेट के नाम पर जानकारी माँगी।',
      submitReportBtn: 'रिपोर्ट भेजें',
      submittingReport: 'भेजा जा रहा है...',
      signInRequiredToReport: 'रिपोर्ट दर्ज करने के लिए Google से साइन इन करें।',
      reportSuccess: 'धन्यवाद। आपकी रिपोर्ट बिना व्यक्तिगत जानकारी सहेजे दर्ज हो गई।',
      tipsTitle: 'फ़्रॉड कॉल से बचाव के उपाय',
      categories: {
        bank_impersonation: 'बैंक अधिकारी बनकर धोखाधड़ी',
        otp_scam: 'OTP / वेरिफिकेशन स्कैम',
        kyc_fraud: 'KYC अपडेट फ़्रॉड',
        tech_support: 'नकली टेक सपोर्ट',
        loan_scam: 'तुरंत लोन स्कैम',
        lottery_fraud: 'लॉटरी / इनाम धोखाधड़ी',
        job_scam: 'नकली नौकरी ऑफ़र',
        robocall: 'ऑटोमेटेड रोबोकॉल',
        other: 'अन्य संदिग्ध कॉल',
      },
      tips: [
        'बैंक, पुलिस या सरकारी संस्थाएँ कभी फ़ोन पर OTP, ATM PIN या UPI PIN नहीं माँगतीं।',
        'यदि कोई खाता बंद होने का डर दिखाए तो कॉल काटकर आधिकारिक नंबर पर स्वयं कॉल करें।',
        'किसी अनजान व्यक्ति के कहने पर स्क्रीन-शेयरिंग ऐप (AnyDesk/TeamViewer) इंस्टॉल न करें।',
        'अपने फ़ोन ऐप में स्पैम सुरक्षा चालू रखें और धोखाधड़ी कॉल तुरंत रिपोर्ट करें।',
      ],
    },
    password: {
      title: 'पासवर्ड सुरक्षा केंद्र',
      subtitle: 'अपने ब्राउज़र में सुरक्षित रूप से पासवर्ड मज़बूती जाँचें और सुरक्षित पासवर्ड बनाएँ।',
      privacyBanner: '100% ब्राउज़र में स्थानीय: आपके पासवर्ड कभी सहेजे नहीं जाते और न ही किसी सर्वर या AI को भेजे जाते हैं।',
      checkerTitle: 'पासवर्ड मज़बूती जाँच',
      inputLabel: 'पासवर्ड परखें',
      inputPlaceholder: 'एक नमूना पासवर्ड टाइप करें...',
      showPassword: 'दिखाएँ',
      hidePassword: 'छिपाएँ',
      strengthLabels: {
        'Very Weak': 'बहुत कमज़ोर',
        Weak: 'कमज़ोर',
        Moderate: 'मध्यम',
        Strong: 'मज़बूत',
        'Very Strong': 'बहुत मज़बूत',
      },
      entropyLabel: 'अनुमानित एन्ट्रॉपी',
      crackTimeLabel: 'अनुमानित समय',
      checksTitle: 'सुरक्षा मानदंड',
      checkLabels: {
        minLength12: 'कम से कम 12 अक्षर',
        hasLowercase: 'छोटे अक्षर (a–z)',
        hasUppercase: 'बड़े अक्षर (A–Z)',
        hasNumber: 'अंक (0–9)',
        hasSymbol: 'प्रतीक (!@#$…)',
        noCommonPattern: 'कोई सामान्य शब्द या क्रम नहीं',
        noRepeatedChars: 'लगातार तीन समान अक्षर नहीं',
      },
      warningsTitle: 'चेतावनियाँ',
      recommendationsTitle: 'सुझाव',
      generatorTitle: 'सुरक्षित पासवर्ड जनरेटर',
      lengthLabel: 'लंबाई',
      includeUpper: 'बड़े अक्षर',
      includeLower: 'छोटे अक्षर',
      includeNumbers: 'अंक',
      includeSymbols: 'प्रतीक',
      generateBtn: 'नया पासवर्ड बनाएँ',
      mfaTitle: 'मज़बूत पासवर्ड के साथ MFA हमेशा चालू रखें',
      mfaBody: 'ईमेल, बैंकिंग और सोशल खातों पर Multi-Factor Authentication (MFA) आपको अतिरिक्त सुरक्षा परत देता है।',
      educationTitle: 'अच्छे पासवर्ड की आदतें',
      educationPoints: [
        'हर महत्वपूर्ण खाते के लिए अलग पासवर्ड उपयोग करें।',
        '4 यादृच्छिक शब्दों वाला पासफ़्रेज़ याद रखने में आसान और सुरक्षित होता है।',
        'एक विश्वसनीय पासवर्ड मैनेजर का उपयोग करें।',
        'जन्मतिथि, फ़ोन नंबर और "123456" जैसे आसान पासवर्ड से बचें।',
      ],
    },
    privacy: {
      title: 'डिजिटल प्राइवेसी सेंटर',
      subtitle: 'अपनी व्यक्तिगत जानकारी, सोशल मीडिया खातों और ब्राउज़र अनुमतियों की सुरक्षा करना सीखें।',
      checklistTitle: 'प्राइवेसी चेकलिस्ट',
      checklistSubtitle: 'अपने डिवाइस पर पूरी की गई सुरक्षा जाँच चिह्नित करें।',
      topicsTitle: 'प्रमुख प्राइवेसी गाइड',
    },
    academy: {
      title: 'साइबर अकादमी',
      subtitle: '9 मुख्य डिजिटल सुरक्षा विषयों पर आसान पाठ, क्विज़ और उपलब्धियाँ।',
      progressLabel: 'अकादमी प्रगति',
      completedLabel: 'पूर्ण',
      badgesTitle: 'बैज',
      startLesson: 'पाठ शुरू करें',
      reviewLesson: 'दोबारा देखें',
      takeQuiz: 'क्विज़ दें',
      submitQuiz: 'उत्तर जमा करें',
      nextQuestion: 'अगला प्रश्न',
      retakeQuiz: 'फिर से प्रयास करें',
      quizPassed: 'मॉड्यूल पूरा हुआ! बैज अपडेट किया गया।',
      quizRetry: 'फिर कोशिश करें — पास होने के लिए 70% या अधिक आवश्यक हैं।',
      scoreLabel: 'स्कोर',
      bestScoreLabel: 'सर्वश्रेष्ठ स्कोर',
      explanationLabel: 'व्याख्या',
      markComplete: 'पाठ पूरा पढ़ा — क्विज़ शुरू करें',
    },
    assistant: {
      title: 'Cyber Kavach AI असिस्टेंट',
      subtitle: 'संदिग्ध संदेशों, स्कैम और ऑनलाइन सुरक्षा से जुड़े प्रश्न सरल हिंदी में पूछें।',
      disclaimer: 'यह केवल शैक्षिक सुरक्षा मार्गदर्शन है। चैट में पासवर्ड, OTP, PIN या कार्ड नंबर कभी न लिखें।',
      notConfiguredTitle: 'AI सेवा कॉन्फ़िगर नहीं है',
      notConfiguredBody: 'लाइव AI उत्तरों के लिए Settings > Secrets में GEMINI_API_KEY सेट करें। Cyber Kavach नकली उत्तर नहीं बनाता।',
      inputPlaceholder: 'संदिग्ध संदेश या सुरक्षा प्रश्न लिखें...',
      sendBtn: 'भेजें',
      resetChat: 'चैट रीसेट',
      suggestedTitle: 'सुझाए गए प्रश्न',
      suggestedQuestions: [
        'नकली बैंक KYC SMS या WhatsApp संदेश कैसे पहचानें?',
        'गलती से फ़िशिंग लिंक पर क्लिक हो जाए तो तुरंत क्या करें?',
        'मल्टी-फ़ैक्टर ऑथेंटिकेशन (MFA) आसान शब्दों में समझाएँ।',
        'क्या रिफ़ंड पाने के लिए UPI PIN डालना सुरक्षित है?',
      ],
      thinking: 'सोच रहा हूँ...',
      emptyGreeting: 'हिंदी, तेलुगु या अंग्रेज़ी में कोई भी साइबर सुरक्षा प्रश्न पूछें।',
    },
    incident: {
      title: 'साइबर इंसिडेंट असिस्टेंट',
      subtitle: 'फ़िशिंग, धोखाधड़ी या खाता हैक होने के बाद तुरंत उठाने योग्य सुरक्षा कदम जानें।',
      officialNoticeTitle: 'केवल मार्गदर्शन — आधिकारिक शिकायत नहीं',
      officialNoticeBody: 'यह फ़ॉर्म आपके लिए तुरंत सुरक्षा योजना बनाता है। आधिकारिक शिकायत दर्ज करने के लिए नीचे दिए गए सरकारी पोर्टल या 1930 हेल्पलाइन का उपयोग करें।',
      privacyWarning: 'पासवर्ड, OTP, ATM/UPI PIN या CVV कभी दर्ज न करें।',
      selectTypeLabel: 'क्या हुआ?',
      descriptionLabel: 'संक्षिप्त विवरण',
      descriptionPlaceholder: 'क्या हुआ अपने शब्दों में लिखें...',
      dateLabel: 'घटना की तिथि',
      detailsLabel: 'अतिरिक्त सुरक्षित विवरण (वैकल्पिक)',
      detailsPlaceholder: 'ऐप का नाम या संदिग्ध वेबसाइट का नाम।',
      evidenceLabel: 'साक्ष्य फ़ाइल का नाम (स्थानीय संदर्भ)',
      evidenceHint: 'केवल फ़ाइल का नाम सहेजा जाता है; कोई फ़ाइल अपलोड नहीं की जाती।',
      generatePlanBtn: 'सुरक्षा योजना बनाएँ',
      saveDraftBtn: 'निजी ड्राफ़्ट सहेजें',
      savedDraftsTitle: 'सहेजे गए ड्राफ़्ट',
      noDrafts: 'अभी कोई ड्राफ़्ट सहेजा नहीं गया।',
      immediateStepsTitle: 'तत्काल कदम',
      accountProtectionTitle: 'खाता सुरक्षा उपाय',
      nextStepsTitle: 'आगे क्या करें',
      helplineTitle: 'राष्ट्रीय साइबर क्राइम रिपोर्टिंग (भारत)',
      helplineDesc: 'ऑनलाइन वित्तीय धोखाधड़ी होने पर तुरंत 1930 पर कॉल करें।',
      portalLabel: 'आधिकारिक पोर्टल',
      types: {
        phishing_website: 'फ़िशिंग वेबसाइट',
        financial_fraud: 'ऑनलाइन वित्तीय धोखाधड़ी',
        suspicious_call: 'संदिग्ध फ़ोन कॉल',
        social_media_fraud: 'सोशल मीडिया धोखाधड़ी',
        identity_theft: 'पहचान की चोरी',
        account_hacking: 'खाता हैकिंग',
        suspicious_message: 'संदिग्ध ईमेल या संदेश',
        other: 'अन्य साइबर घटना',
      },
    },
    history: {
      title: 'स्कैन इतिहास',
      subtitle: 'अपने पिछले URL स्कैन देखें और किसी भी प्रविष्टि को हटाएँ।',
      filterLabel: 'जोखिम स्तर के अनुसार फ़िल्टर',
      emptyTitle: 'अभी कोई स्कैन नहीं है',
      emptyBody: 'फ़िशिंग डिटेक्टर में किसी लिंक की जाँच करके शुरुआत करें।',
      goToScanner: 'फ़िशिंग डिटेक्टर खोलें',
      sourceLabel: 'स्रोत',
      urlLabel: 'URL',
      riskLabel: 'जोखिम',
      dateLabel: 'स्कैन समय',
      actionsLabel: 'कार्रवाई',
      clearAllBtn: 'स्थानीय इतिहास साफ़ करें',
    },
    settings: {
      title: 'सेटिंग्स और प्राथमिकताएँ',
      subtitle: 'भाषा, थीम, अलर्ट और खाता सिंक प्रबंधित करें।',
      appearanceTitle: 'थीम',
      appearanceDesc: 'डार्क मोड और लाइट मोड के बीच बदलें।',
      languageTitle: 'भाषा',
      languageDesc: 'तेलुगु या हिंदी चुनने पर प्लेटफ़ॉर्म का नाम Cyber Kavach दिखता है।',
      alertsTitle: 'सुरक्षा अलर्ट',
      alertsDesc: 'डैशबोर्ड में सूचनाएँ और सेटअप रिमाइंडर दिखाएँ।',
      profileTitle: 'प्रोफ़ाइल प्राथमिकताएँ',
      displayNameLabel: 'प्रदर्शन नाम',
      saveProfileBtn: 'प्राथमिकताएँ सहेजें',
      profileSaved: 'प्राथमिकताएँ सहेजी गईं।',
      accountTitle: 'खाता और सिंक',
      authHint: 'Google साइन-इन आपका डेटा सुरक्षित रूप से आपके खाते में सिंक रखता है।',
      integrationsTitle: 'बैकएंड सेवा स्थिति',
      geminiStatusLabel: 'Gemini AI असिस्टेंट',
      safeBrowsingStatusLabel: 'Google Safe Browsing v4',
      configured: 'कॉन्फ़िगर',
      notConfigured: 'कॉन्फ़िगर नहीं',
      resetLocalBtn: 'स्थानीय सत्र डेटा साफ़ करें',
      resetConfirm: 'स्थानीय सत्र डेटा साफ़ कर दिया गया।',
    },
  },
};
