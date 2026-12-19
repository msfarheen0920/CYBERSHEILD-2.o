export const VALIDATION_LIMITS = {
  ID_MAX: 128,
  ID_PATTERN: /^[a-zA-Z0-9_\-]+$/,
  DISPLAY_NAME_MAX: 100,
  URL_MAX: 2048,
  HOSTNAME_MAX: 255,
  SUMMARY_MAX: 500,
  LIST_MAX: 20,
  INCIDENT_DESC_MIN: 10,
  INCIDENT_DESC_MAX: 2000,
  INCIDENT_DETAILS_MAX: 1000,
  INCIDENT_DATE_PATTERN: /^[0-9\-]+$/,
  EVIDENCE_FILENAME_MAX: 255,
  PHONE_PATTERN: /^\+[1-9][0-9]{6,15}$/,
  COUNTRY_CODE_PATTERN: /^\+[0-9]{1,4}$/,
  SPAM_SUMMARY_MIN: 5,
  SPAM_SUMMARY_MAX: 400,
} as const;

export const ALLOWED_LANGUAGES = ['en', 'te', 'hi'] as const;
export const ALLOWED_THEMES = ['dark', 'light'] as const;
export const ALLOWED_INCIDENT_TYPES = [
  'phishing_website',
  'financial_fraud',
  'suspicious_call',
  'social_media_fraud',
  'identity_theft',
  'account_hacking',
  'suspicious_message',
  'other',
] as const;

export const ALLOWED_SPAM_CATEGORIES = [
  'bank_impersonation',
  'otp_scam',
  'kyc_fraud',
  'tech_support',
  'loan_scam',
  'lottery_fraud',
  'job_scam',
  'robocall',
  'other',
] as const;

export type Language = (typeof ALLOWED_LANGUAGES)[number];
export type ThemeMode = (typeof ALLOWED_THEMES)[number];
export type IncidentType = (typeof ALLOWED_INCIDENT_TYPES)[number];
export type SpamCategory = (typeof ALLOWED_SPAM_CATEGORIES)[number];
export type RiskLevel = 'SAFE' | 'SUSPICIOUS' | 'DANGEROUS';
export type AnalysisSource = 'threat_intel' | 'heuristic' | 'hybrid';
