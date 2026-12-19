export type PasswordStrengthLabel =
  | 'Very Weak'
  | 'Weak'
  | 'Moderate'
  | 'Strong'
  | 'Very Strong';

export interface PasswordAnalysis {
  score: 0 | 1 | 2 | 3 | 4;
  label: PasswordStrengthLabel;
  entropyBits: number;
  checks: {
    minLength12: boolean;
    hasLowercase: boolean;
    hasUppercase: boolean;
    hasNumber: boolean;
    hasSymbol: boolean;
    noCommonPattern: boolean;
    noRepeatedChars: boolean;
  };
  warnings: string[];
  recommendations: string[];
  crackTimeEstimate: string;
}

export interface PasswordGeneratorOptions {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
}

const COMMON_PASSWORDS = new Set([
  'password',
  '123456',
  '12345678',
  '123456789',
  'qwerty',
  'abc123',
  'iloveyou',
  'admin',
  'welcome',
  'letmein',
  'monkey',
  'dragon',
  'passw0rd',
  'india123',
  'test1234',
  '000000',
  '111111',
]);

function hasSequentialChars(pw: string): boolean {
  const lower = pw.toLowerCase();
  const sequences = ['abcdefghijklmnopqrstuvwxyz', '0123456789', 'qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
  for (const seq of sequences) {
    for (let i = 0; i <= seq.length - 4; i++) {
      const part = seq.slice(i, i + 4);
      const rev = part.split('').reverse().join('');
      if (lower.includes(part) || lower.includes(rev)) {
        return true;
      }
    }
  }
  return false;
}

export function evaluatePasswordStrength(password: string): PasswordAnalysis {
  const warnings: string[] = [];
  const recommendations: string[] = [];

  if (!password) {
    return {
      score: 0,
      label: 'Very Weak',
      entropyBits: 0,
      checks: {
        minLength12: false,
        hasLowercase: false,
        hasUppercase: false,
        hasNumber: false,
        hasSymbol: false,
        noCommonPattern: true,
        noRepeatedChars: true,
      },
      warnings: [],
      recommendations: ['Use at least 12 characters mixing letters, numbers, and symbols.'],
      crackTimeEstimate: 'Instant',
    };
  }

  const hasLowercase = /[a-z]/.test(password);
  const hasUppercase = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSymbol = /[^a-zA-Z0-9]/.test(password);
  const minLength12 = password.length >= 12;
  const noRepeatedChars = !/(.)\1{2,}/.test(password);

  const lower = password.toLowerCase();
  const isCommon = COMMON_PASSWORDS.has(lower);
  const isSequential = hasSequentialChars(password);
  const noCommonPattern = !isCommon && !isSequential;

  let charsetSize = 0;
  if (hasLowercase) charsetSize += 26;
  if (hasUppercase) charsetSize += 26;
  if (hasNumber) charsetSize += 10;
  if (hasSymbol) charsetSize += 32;

  let entropyBits = charsetSize > 0 ? Math.round(password.length * Math.log2(charsetSize)) : 0;

  if (isCommon) {
    entropyBits = Math.min(entropyBits, 18);
    warnings.push('This matches a very common password found in breach wordlists.');
  }
  if (isSequential) {
    entropyBits = Math.max(8, entropyBits - 18);
    warnings.push('Contains a predictable keyboard or alphabetical/numeric sequence.');
  }
  if (!noRepeatedChars) {
    entropyBits = Math.max(8, entropyBits - 12);
    warnings.push('Repeated characters reduce overall password unpredictability.');
  }
  if (password.length < 8) {
    warnings.push('Shorter than 8 characters — easily guessed by automated attacks.');
  } else if (password.length < 12) {
    warnings.push('Consider extending to 12–16 characters for stronger resilience.');
  }

  if (!hasUppercase) recommendations.push('Add uppercase letters (A–Z).');
  if (!hasLowercase) recommendations.push('Add lowercase letters (a–z).');
  if (!hasNumber) recommendations.push('Include numbers (0–9).');
  if (!hasSymbol) recommendations.push('Add symbols such as !, @, #, $, %, or &.');
  if (!minLength12) recommendations.push('Aim for at least 12–16 characters or a 4-word passphrase.');
  if (recommendations.length === 0) {
    recommendations.push('Store this password in a reputable password manager and enable Multi-Factor Authentication (MFA).');
  }

  let score: 0 | 1 | 2 | 3 | 4 = 0;
  let label: PasswordStrengthLabel = 'Very Weak';
  let crackTimeEstimate = 'Instant';

  if (isCommon || password.length < 6 || entropyBits < 28) {
    score = 0;
    label = 'Very Weak';
    crackTimeEstimate = 'Less than 1 second';
  } else if (entropyBits < 45) {
    score = 1;
    label = 'Weak';
    crackTimeEstimate = 'Minutes to hours';
  } else if (entropyBits < 62) {
    score = 2;
    label = 'Moderate';
    crackTimeEstimate = 'Days to months';
  } else if (entropyBits < 82) {
    score = 3;
    label = 'Strong';
    crackTimeEstimate = 'Years to decades';
  } else {
    score = 4;
    label = 'Very Strong';
    crackTimeEstimate = 'Centuries+';
  }

  return {
    score,
    label,
    entropyBits,
    checks: {
      minLength12,
      hasLowercase,
      hasUppercase,
      hasNumber,
      hasSymbol,
      noCommonPattern,
      noRepeatedChars,
    },
    warnings,
    recommendations,
    crackTimeEstimate,
  };
}

function secureRandomIndex(max: number): number {
  const limit = Math.floor(0xffffffff / max) * max;
  const buf = new Uint32Array(1);
  let val = 0;
  do {
    crypto.getRandomValues(buf);
    val = buf[0];
  } while (val >= limit);
  return val % max;
}

export function generateSecurePassword(options: PasswordGeneratorOptions): string {
  const length = Math.min(64, Math.max(8, Math.floor(options.length)));
  const sets: string[] = [];
  if (options.uppercase) sets.push('ABCDEFGHJKLMNPQRSTUVWXYZ');
  if (options.lowercase) sets.push('abcdefghijkmnopqrstuvwxyz');
  if (options.numbers) sets.push('23456789');
  if (options.symbols) sets.push('!@#$%^&*()-_=+[]{}?');

  if (sets.length === 0) {
    sets.push('abcdefghijkmnopqrstuvwxyz', 'ABCDEFGHJKLMNPQRSTUVWXYZ', '23456789');
  }

  const combined = sets.join('');
  const chars: string[] = [];

  // Guarantee at least one char from each selected class
  for (const set of sets) {
    if (chars.length < length) {
      chars.push(set[secureRandomIndex(set.length)]);
    }
  }

  while (chars.length < length) {
    chars.push(combined[secureRandomIndex(combined.length)]);
  }

  // Fisher-Yates shuffle using CSPRNG
  for (let i = chars.length - 1; i > 0; i--) {
    const j = secureRandomIndex(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }

  return chars.join('');
}
