export interface NormalizedPhoneResult {
  ok: boolean;
  normalized?: string;
  countryCode?: string;
  nationalNumber?: string;
  error?: string;
}

export type SpamRiskClassification =
  | 'NO_REPORTS'
  | 'COMMUNITY_SUSPICIOUS'
  | 'HIGH_RISK';

export function validateAndNormalizePhone(countryCode: string, localNumber: string): NormalizedPhoneResult {
  const cleanCode = countryCode.trim().replace(/\s+/g, '');
  if (!/^\+[0-9]{1,4}$/.test(cleanCode)) {
    return { ok: false, error: 'Enter a valid country code starting with "+" (e.g. +91, +1, +44).' };
  }

  const digitsOnly = localNumber.replace(/[\s\-()]/g, '');
  if (!/^[0-9]{6,14}$/.test(digitsOnly)) {
    return { ok: false, error: 'Enter a valid phone number containing 6 to 14 digits.' };
  }

  const normalized = `${cleanCode}${digitsOnly}`;
  if (!/^\+[1-9][0-9]{6,15}$/.test(normalized)) {
    return { ok: false, error: 'Phone number format is invalid. Verify the country code and digits.' };
  }

  return {
    ok: true,
    normalized,
    countryCode: cleanCode,
    nationalNumber: digitsOnly,
  };
}

export function classifySpamReportCount(reportCount: number): SpamRiskClassification {
  if (reportCount <= 0) return 'NO_REPORTS';
  if (reportCount >= 3) return 'HIGH_RISK';
  return 'COMMUNITY_SUSPICIOUS';
}
