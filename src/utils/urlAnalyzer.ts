import type { RiskLevel } from '../lib/firestoreValidation';

export interface UrlValidationResult {
  ok: boolean;
  parsed?: URL;
  normalizedUrl?: string;
  errorCode?: 'EMPTY' | 'INVALID_FORMAT' | 'UNSUPPORTED_SCHEME' | 'PRIVATE_HOST' | 'TOO_LONG';
  errorMessage?: string;
}

export interface UrlHeuristicResult {
  url: string;
  hostname: string;
  riskLevel: RiskLevel;
  riskScore: number; // 0 (low observed heuristic signals) to 100 (high phishing risk signals)
  httpsAvailable: boolean;
  isShortened: boolean;
  reasons: string[];
  indicators: string[];
  recommendations: string[];
  summary: string;
}

const SHORTENER_DOMAINS = new Set([
  'bit.ly',
  'tinyurl.com',
  't.co',
  'goo.gl',
  'rb.gy',
  'is.gd',
  'cutt.ly',
  'ow.ly',
  'shorturl.at',
  'tiny.cc',
  'buff.ly',
  'lnkd.in',
  'rebrand.ly',
  'bl.ink',
  's.id',
  'urlz.fr',
]);

const SUSPICIOUS_TLDS = new Set([
  'xyz',
  'top',
  'click',
  'zip',
  'mov',
  'tk',
  'ml',
  'ga',
  'cf',
  'gq',
  'buzz',
  'work',
  'support',
  'rest',
  'cam',
  'monster',
  'icu',
  'sbs',
  'cfd',
  'loan',
]);

const PHISHING_KEYWORDS = [
  'login',
  'signin',
  'verify',
  'verification',
  'secure',
  'update',
  'account',
  'kyc',
  'suspended',
  'unlock',
  'wallet',
  'banking',
  'otp',
  'passcode',
  'password',
  'refund',
  'cashback',
  'reward',
  'prize',
  'lottery',
  'claim',
  'urgent',
  'billing',
  'invoice',
  'webscr',
  'confirm',
  'validate',
  'recover',
  'airdrop',
];

const BRAND_PATTERNS: Array<{ brand: string; legitimateDomains: string[]; lookalikes: RegExp }> = [
  { brand: 'PayPal', legitimateDomains: ['paypal.com'], lookalikes: /payp[a4@][l1i]|pay-?pal/i },
  { brand: 'Google', legitimateDomains: ['google.com', 'google.co.in'], lookalikes: /g[o0]{2}g[l1]e|goog[l1]e-?(verify|secure|login)/i },
  { brand: 'Amazon', legitimateDomains: ['amazon.com', 'amazon.in'], lookalikes: /amaz[o0]n|arnazon/i },
  { brand: 'Microsoft', legitimateDomains: ['microsoft.com', 'live.com', 'outlook.com'], lookalikes: /micr[o0]s[o0]ft|rnicrosoft/i },
  { brand: 'Apple', legitimateDomains: ['apple.com', 'icloud.com'], lookalikes: /app[l1]e-?(id|verify|secure|support)/i },
  { brand: 'SBI', legitimateDomains: ['onlinesbi.sbi', 'sbi.co.in'], lookalikes: /(^|[.-])sbi[-.]?(kyc|online|verify|update|login|reward|card)/i },
  { brand: 'HDFC', legitimateDomains: ['hdfcbank.com'], lookalikes: /hdfc[-.]?(kyc|verify|update|login|secure|bank)/i },
  { brand: 'ICICI', legitimateDomains: ['icicibank.com'], lookalikes: /icici[-.]?(kyc|verify|update|login|secure)/i },
  { brand: 'PhonePe', legitimateDomains: ['phonepe.com'], lookalikes: /phonepe[-.]?(cashback|reward|kyc|refund|win)/i },
  { brand: 'Paytm', legitimateDomains: ['paytm.com'], lookalikes: /paytm[-.]?(kyc|cashback|reward|refund|verify)/i },
  { brand: 'NPCI / UPI', legitimateDomains: ['npci.org.in'], lookalikes: /(upi|npci)[-.]?(verify|refund|reward|claim|kyc)/i },
  { brand: 'Netflix', legitimateDomains: ['netflix.com'], lookalikes: /netf[l1]ix[-.]?(billing|update|login|verify)/i },
];

export function isIpv4Literal(host: string): boolean {
  return /^\d{1,3}(\.\d{1,3}){3}$/.test(host);
}

export function isPrivateIpv4(ip: string): boolean {
  const parts = ip.split('.').map(Number);
  if (parts.length !== 4 || parts.some((p) => Number.isNaN(p) || p < 0 || p > 255)) {
    return false;
  }
  const [a, b] = parts;
  if (a === 0 || a === 10 || a === 127) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a === 100 && b >= 64 && b <= 127) return true; // Carrier-grade NAT
  if (a >= 224) return true; // Multicast / reserved
  return false;
}

export function isPrivateOrReservedHost(rawHostname: string): boolean {
  const host = rawHostname.toLowerCase().replace(/^\[|\]$/g, '').replace(/\.$/, '');
  if (!host) return true;

  if (
    host === 'localhost' ||
    host.endsWith('.localhost') ||
    host.endsWith('.local') ||
    host.endsWith('.internal') ||
    host === 'metadata.google.internal' ||
    host === 'metadata' ||
    host === '0'
  ) {
    return true;
  }

  // Integer / hex / octal IPv4 obfuscations (e.g., 2130706433 or 0x7f000001)
  if (/^\d+$/.test(host) || /^0x[0-9a-f]+$/i.test(host)) {
    return true;
  }

  if (isIpv4Literal(host)) {
    return isPrivateIpv4(host);
  }

  // IPv6 loopback, link-local, unique-local, IPv4-mapped
  if (host.includes(':')) {
    if (host === '::' || host === '::1') return true;
    if (/^(fe80|fc|fd)/i.test(host)) return true;
    const mapped = host.match(/::ffff:(\d+\.\d+\.\d+\.\d+)$/i);
    if (mapped && isPrivateIpv4(mapped[1])) return true;
    // Block hex-encoded IPv4-mapped IPv6 like ::ffff:7f00:1
    if (/^::ffff:[0-9a-f:]+$/i.test(host)) return true;
  }

  return false;
}

export function validateExternalUrl(input: string): UrlValidationResult {
  const trimmed = input.trim();
  if (!trimmed) {
    return { ok: false, errorCode: 'EMPTY', errorMessage: 'Please enter a website URL to analyze.' };
  }
  if (trimmed.length > 2048) {
    return { ok: false, errorCode: 'TOO_LONG', errorMessage: 'URL exceeds the maximum allowed length of 2048 characters.' };
  }

  // Reject dangerous schemes explicitly
  if (/^(javascript|data|vbscript|file|ftp|blob):/i.test(trimmed)) {
    return {
      ok: false,
      errorCode: 'UNSUPPORTED_SCHEME',
      errorMessage: 'Only http:// and https:// website links can be analyzed safely.',
    };
  }

  const candidate = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(trimmed) ? trimmed : `https://${trimmed}`;

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return {
      ok: false,
      errorCode: 'INVALID_FORMAT',
      errorMessage: 'Please enter a valid web address (for example, https://example.com).',
    };
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return {
      ok: false,
      errorCode: 'UNSUPPORTED_SCHEME',
      errorMessage: 'Only http:// and https:// website links can be analyzed safely.',
    };
  }

  if (!parsed.hostname || (!parsed.hostname.includes('.') && !parsed.hostname.includes(':'))) {
    return {
      ok: false,
      errorCode: 'INVALID_FORMAT',
      errorMessage: 'Please enter a complete domain name (for example, example.com).',
    };
  }

  if (isPrivateOrReservedHost(parsed.hostname)) {
    return {
      ok: false,
      errorCode: 'PRIVATE_HOST',
      errorMessage: 'Private, loopback, and internal network addresses are blocked for security.',
    };
  }

  return { ok: true, parsed, normalizedUrl: parsed.toString() };
}

function isLegitimateDomain(hostname: string, allowedDomains: string[]): boolean {
  const clean = hostname.toLowerCase().replace(/^www\./, '');
  return allowedDomains.some((d) => clean === d || clean.endsWith(`.${d}`));
}

export function analyzeUrlHeuristics(parsed: URL): UrlHeuristicResult {
  const urlStr = parsed.toString();
  const hostname = parsed.hostname.toLowerCase().replace(/\.$/, '');
  const hostWithoutWww = hostname.replace(/^www\./, '');
  const pathAndQuery = `${parsed.pathname}${parsed.search}${parsed.hash}`.toLowerCase();
  const fullLower = urlStr.toLowerCase();

  let score = 0;
  const reasons: string[] = [];
  const indicators: string[] = [];
  const recommendations: string[] = [];

  const httpsAvailable = parsed.protocol === 'https:';
  if (!httpsAvailable) {
    score += 20;
    indicators.push('Unencrypted HTTP connection');
    reasons.push('The submitted link uses HTTP rather than HTTPS, meaning traffic between your browser and the site is not encrypted.');
    recommendations.push('Do not enter passwords, payment details, or personal information on unencrypted HTTP websites.');
  }

  // Credential trick (@ in URL before host)
  if (parsed.username || parsed.password || urlStr.includes('@')) {
    score += 35;
    indicators.push('Embedded "@" authority obfuscation');
    reasons.push('Attackers use the "@" symbol to disguise the true destination domain so the visible prefix looks trustworthy.');
  }

  // Raw IP address
  if (isIpv4Literal(hostname) || hostname.includes(':')) {
    score += 35;
    indicators.push('Direct IP address host');
    reasons.push('Legitimate consumer services rarely ask users to log in via a raw IP address instead of a verified domain name.');
  }

  // Punycode / IDN homograph
  if (hostname.includes('xn--')) {
    score += 35;
    indicators.push('Punycode (internationalized) domain');
    reasons.push('The domain contains "xn--" punycode characters, which can be used in lookalike attacks mimicking trusted brands.');
  }

  // Shortened URL
  const isShortened = SHORTENER_DOMAINS.has(hostWithoutWww);
  if (isShortened) {
    score += 25;
    indicators.push('Shortened link hides destination');
    reasons.push(`"${hostWithoutWww}" is a link shortener that conceals the real target website. Cyber Shield does not automatically open shortened links.`);
    recommendations.push('Ask the sender for the full destination URL or verify it through the official website or app before clicking.');
  }

  // Subdomain depth
  const labels = hostname.split('.').filter(Boolean);
  if (labels.length >= 4 && !isIpv4Literal(hostname)) {
    score += 18;
    indicators.push(`Excessive subdomains (${labels.length} levels)`);
    reasons.push('Deep subdomain chains are commonly used to place a familiar brand name at the start of an attacker-controlled domain.');
  }

  // Suspicious TLD
  const tld = labels[labels.length - 1] ?? '';
  if (SUSPICIOUS_TLDS.has(tld)) {
    score += 20;
    indicators.push(`High-abuse top-level domain (.${tld})`);
    reasons.push(`The ".${tld}" top-level domain is frequently used for low-cost disposable phishing websites.`);
  }

  // Hyphens / digit stuffing in hostname
  const hyphenCount = (hostname.match(/-/g) ?? []).length;
  if (hyphenCount >= 3) {
    score += 18;
    indicators.push(`Multiple hyphens in domain (${hyphenCount})`);
    reasons.push('Legitimate organizations rarely register primary login portals containing many hyphens.');
  }

  // Brand impersonation / typosquatting
  for (const entry of BRAND_PATTERNS) {
    if (!isLegitimateDomain(hostname, entry.legitimateDomains)) {
      if (entry.lookalikes.test(hostname) || entry.lookalikes.test(fullLower)) {
        score += 40;
        indicators.push(`Possible ${entry.brand} impersonation`);
        reasons.push(`The domain or URL resembles "${entry.brand}", yet "${hostWithoutWww}" does not match its official domain (${entry.legitimateDomains.join(', ')}).`);
        break;
      }
    }
  }

  // Phishing keywords in domain or path
  const matchedKeywords = PHISHING_KEYWORDS.filter((kw) => hostname.includes(kw) || pathAndQuery.includes(kw));
  if (matchedKeywords.length >= 2) {
    score += 22;
    indicators.push(`Urgent / credential keywords (${matchedKeywords.slice(0, 4).join(', ')})`);
    reasons.push('Multiple account-verification, urgency, or financial keywords appear together—a common pattern in phishing lures.');
  } else if (matchedKeywords.length === 1 && !httpsAvailable) {
    score += 10;
    indicators.push(`Sensitive keyword on HTTP (${matchedKeywords[0]})`);
    reasons.push(`The link combines a sensitive action term ("${matchedKeywords[0]}") with an unencrypted connection.`);
  }

  // Excessive URL length
  if (urlStr.length > 140) {
    score += 12;
    indicators.push(`Long URL (${urlStr.length} characters)`);
    reasons.push('Unusually long URLs can obscure suspicious parameters or redirect destinations.');
  }

  // Unusual port
  if (parsed.port && parsed.port !== '80' && parsed.port !== '443') {
    score += 20;
    indicators.push(`Non-standard port (:${parsed.port})`);
    reasons.push(`Most legitimate public sites serve traffic on standard ports 80 or 443 rather than :${parsed.port}.`);
  }

  const clampedScore = Math.min(100, Math.max(0, score));
  let riskLevel: RiskLevel = 'SAFE';
  if (clampedScore >= 55) {
    riskLevel = 'DANGEROUS';
  } else if (clampedScore >= 20) {
    riskLevel = 'SUSPICIOUS';
  }

  // Important honest disclosure: HTTPS alone never proves a URL is safe
  if (riskLevel === 'SAFE') {
    reasons.push(
      'No common structural phishing patterns were detected in this URL. However, HTTPS and a clean heuristic check alone do not guarantee that a site is safe or trustworthy.'
    );
    recommendations.push(
      'Confirm the domain spelling matches the official organization before entering credentials.',
      'Enable multi-factor authentication on important accounts for extra protection.'
    );
  } else if (riskLevel === 'SUSPICIOUS') {
    recommendations.push(
      'Avoid signing in, downloading files, or sending money through this link until verified independently.',
      'Navigate directly to the official app or type the known website address yourself.'
    );
  } else {
    recommendations.push(
      'Do not open this link or enter any passwords, OTPs, PINs, or payment details.',
      'If you already clicked or shared information, change your passwords immediately and contact your bank or official helpline.'
    );
  }

  const summary =
    riskLevel === 'DANGEROUS'
      ? `High-risk heuristic signals detected (${clampedScore}/100). Treat this link as potentially malicious.`
      : riskLevel === 'SUSPICIOUS'
        ? `Caution advised: ${indicators.length} suspicious pattern${indicators.length === 1 ? '' : 's'} detected by heuristic analysis.`
        : 'No major suspicious URL patterns flagged heuristically. Always verify the sender before trusting any link.';

  return {
    url: urlStr,
    hostname: hostWithoutWww,
    riskLevel,
    riskScore: clampedScore,
    httpsAvailable,
    isShortened,
    reasons: reasons.slice(0, 10),
    indicators: indicators.slice(0, 10),
    recommendations: recommendations.slice(0, 10),
    summary,
  };
}
