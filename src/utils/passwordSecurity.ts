export interface PasswordRuleResult {
  id: string;
  label: string;
  passed: boolean;
}

export interface PasswordValidationSummary {
  isValid: boolean;
  score: number; // 0 to 5
  rules: PasswordRuleResult[];
}

/**
 * Evaluates a password against strict security rules.
 */
export function validatePassword(password: string): PasswordValidationSummary {
  const rules: PasswordRuleResult[] = [
    {
      id: 'length',
      label: 'At least 10 characters long',
      passed: password.length >= 10,
    },
    {
      id: 'uppercase',
      label: 'At least one uppercase letter (A–Z)',
      passed: /[A-Z]/.test(password),
    },
    {
      id: 'lowercase',
      label: 'At least one lowercase letter (a–z)',
      passed: /[a-z]/.test(password),
    },
    {
      id: 'number',
      label: 'At least one number (0–9)',
      passed: /[0-9]/.test(password),
    },
    {
      id: 'special',
      label: 'At least one special character (!@#$%^&*)',
      passed: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password),
    },
  ];

  const passedCount = rules.filter((r) => r.passed).length;

  return {
    isValid: passedCount === rules.length,
    score: passedCount,
    rules,
  };
}

/**
 * Cryptographically generates a strong 14-character password
 * guaranteed to satisfy every rule above.
 */
export function generateStrongPassword(length = 14): string {
  const upper = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; // Excludes ambiguous I and O
  const lower = 'abcdefghijkmnopqrstuvwxyz'; // Excludes ambiguous l
  const numbers = '23456789'; // Excludes ambiguous 0 and 1
  const specials = '!@#$%^&*_-+=?';
  const allChars = upper + lower + numbers + specials;

  const getRandomChar = (charset: string) => {
    const array = new Uint32Array(1);
    window.crypto.getRandomValues(array);
    return charset[array[0] % charset.length];
  };

  // Guarantee at least one character from each required category
  const required = [
    getRandomChar(upper),
    getRandomChar(lower),
    getRandomChar(numbers),
    getRandomChar(specials),
  ];

  // Fill the remaining length
  const remainingLength = Math.max(length - required.length, 6);
  const remaining = Array.from({ length: remainingLength }, () =>
    getRandomChar(allChars)
  );

  // Shuffle the combined characters using Fisher-Yates
  const combined = [...required, ...remaining];
  for (let i = combined.length - 1; i > 0; i--) {
    const array = new Uint32Array(1);
    window.crypto.getRandomValues(array);
    const j = array[0] % (i + 1);
    [combined[i], combined[j]] = [combined[j], combined[i]];
  }

  return combined.join('');
}