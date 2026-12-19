import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isPrivateOrReservedHost,
  validateExternalUrl,
  analyzeUrlHeuristics,
} from './urlAnalyzer.ts';
import {
  evaluatePasswordStrength,
  generateSecurePassword,
} from './passwordStrength.ts';
import {
  validateAndNormalizePhone,
  classifySpamReportCount,
} from './phoneValidator.ts';
import { calculateSafetyReadiness } from './securityScore.ts';

test('blocks private, loopback, link-local, and metadata addresses for SSRF protection', () => {
  assert.equal(isPrivateOrReservedHost('localhost'), true);
  assert.equal(isPrivateOrReservedHost('127.0.0.1'), true);
  assert.equal(isPrivateOrReservedHost('10.0.0.5'), true);
  assert.equal(isPrivateOrReservedHost('172.16.4.2'), true);
  assert.equal(isPrivateOrReservedHost('192.168.1.10'), true);
  assert.equal(isPrivateOrReservedHost('169.254.169.254'), true);
  assert.equal(isPrivateOrReservedHost('[::1]'), true);
  assert.equal(isPrivateOrReservedHost('metadata.google.internal'), true);
  assert.equal(isPrivateOrReservedHost('2130706433'), true);
  assert.equal(isPrivateOrReservedHost('0x7f000001'), true);
  assert.equal(isPrivateOrReservedHost('example.com'), false);
  assert.equal(isPrivateOrReservedHost('cybercrime.gov.in'), false);
});

test('validates URL schemes and rejects dangerous inputs', () => {
  assert.equal(validateExternalUrl('').ok, false);
  assert.equal(validateExternalUrl('javascript:alert(1)').ok, false);
  assert.equal(validateExternalUrl('data:text/html,<script>').ok, false);
  assert.equal(validateExternalUrl('http://127.0.0.1:8080/admin').errorCode, 'PRIVATE_HOST');
  assert.equal(validateExternalUrl('http://169.254.169.254/latest/meta-data').errorCode, 'PRIVATE_HOST');

  const okRes = validateExternalUrl('https://www.wikipedia.org');
  assert.equal(okRes.ok, true);
  assert.equal(okRes.parsed?.hostname, 'www.wikipedia.org');
});

test('flags lookalike phishing URLs as DANGEROUS and shortened links as SUSPICIOUS', () => {
  const phishing = validateExternalUrl('http://paypa1-secure-verify.xyz/login?account=update');
  assert.equal(phishing.ok, true);
  const phishingResult = analyzeUrlHeuristics(phishing.parsed!);
  assert.equal(phishingResult.riskLevel, 'DANGEROUS');
  assert.ok(phishingResult.indicators.length >= 3);

  const shortener = validateExternalUrl('https://bit.ly/3xyzDemo');
  assert.equal(shortener.ok, true);
  const shortenerResult = analyzeUrlHeuristics(shortener.parsed!);
  assert.equal(shortenerResult.isShortened, true);
  assert.notEqual(shortenerResult.riskLevel, 'SAFE');

  const clean = validateExternalUrl('https://www.wikipedia.org');
  const cleanResult = analyzeUrlHeuristics(clean.parsed!);
  assert.equal(cleanResult.riskLevel, 'SAFE');
  // Must explicitly warn HTTPS alone is not a safety guarantee
  assert.match(cleanResult.reasons.join(' '), /do not guarantee/i);
});

test('evaluates password strength accurately and generates CSPRNG passwords', () => {
  assert.equal(evaluatePasswordStrength('123456').label, 'Very Weak');
  assert.equal(evaluatePasswordStrength('password').label, 'Very Weak');
  assert.equal(evaluatePasswordStrength('abcd1234').score <= 1, true);

  const generated = generateSecurePassword({
    length: 20,
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
  });
  assert.equal(generated.length, 20);
  const analysis = evaluatePasswordStrength(generated);
  assert.equal(analysis.label, 'Very Strong');
  assert.equal(analysis.score, 4);
});

test('validates and normalizes international phone numbers and classifies spam count', () => {
  assert.equal(validateAndNormalizePhone('91', '9876543210').ok, false);
  assert.equal(validateAndNormalizePhone('+91', '12').ok, false);
  const valid = validateAndNormalizePhone('+91', '98765 43210');
  assert.equal(valid.ok, true);
  assert.equal(valid.normalized, '+919876543210');

  assert.equal(classifySpamReportCount(0), 'NO_REPORTS');
  assert.equal(classifySpamReportCount(1), 'COMMUNITY_SUSPICIOUS');
  assert.equal(classifySpamReportCount(4), 'HIGH_RISK');
});

test('calculates readiness score strictly from completed real actions', () => {
  const empty = calculateSafetyReadiness({
    completedChecklistCount: 0,
    totalChecklistCount: 6,
    completedAcademyModules: 0,
    totalAcademyModules: 9,
    mfaEnabledConfirmed: false,
    scansPerformed: 0,
  });
  assert.equal(empty.score, null);

  const partial = calculateSafetyReadiness({
    completedChecklistCount: 3,
    totalChecklistCount: 6,
    completedAcademyModules: 3,
    totalAcademyModules: 9,
    mfaEnabledConfirmed: true,
    scansPerformed: 2,
  });
  assert.ok(partial.score !== null && partial.score > 40 && partial.score < 50);
});
