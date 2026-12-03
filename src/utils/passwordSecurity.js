/**
 * @typedef {{ id: string, label: string, passed: boolean }} PasswordRuleResult
 * @typedef {{ isValid: boolean, score: number, rules: PasswordRuleResult[] }} PasswordValidationSummary
 */

/**
 * Evaluates a password against the account-creation rules.
 * @param {string} password
 * @returns {PasswordValidationSummary}
 */
export function validatePassword(password) {
    /** @type {PasswordRuleResult[]} */
    const rules = [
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
            passed: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password),
        },
    ];

    const passedCount = rules.filter((rule) => rule.passed).length;

    return {
        isValid: passedCount === rules.length,
        score: passedCount,
        rules,
    };
}

/**
 * @param {number} upperBound exclusive
 * @returns {number} an unbiased-enough index below upperBound
 */
function randomIndex(upperBound) {
    const array = new Uint32Array(1);
    window.crypto.getRandomValues(array);
    return array[0] % upperBound;
}

/**
 * @param {string} charset
 * @returns {string}
 */
function randomChar(charset) {
    return charset.charAt(randomIndex(charset.length));
}

/**
 * Cryptographically generates a strong password that satisfies every rule above.
 * @param {number} [length] defaults to 14 characters
 * @returns {string}
 */
export function generateStrongPassword(length = 14) {
    const upper = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; // Excludes ambiguous I and O
    const lower = 'abcdefghijkmnopqrstuvwxyz'; // Excludes ambiguous l
    const numbers = '23456789'; // Excludes ambiguous 0 and 1
    const specials = '!@#$%^&*_-+=?';
    const allChars = upper + lower + numbers + specials;

    // Guarantee at least one character from each required category.
    const required = [
        randomChar(upper),
        randomChar(lower),
        randomChar(numbers),
        randomChar(specials),
    ];

    const remainingLength = Math.max(length - required.length, 6);
    const remaining = Array.from({ length: remainingLength }, () => randomChar(allChars));

    // Fisher-Yates shuffle so the required characters are not in fixed positions.
    const combined = [...required, ...remaining];
    for (let index = combined.length - 1; index > 0; index -= 1) {
        const swapIndex = randomIndex(index + 1);
        const held = combined[index];
        combined[index] = combined[swapIndex];
        combined[swapIndex] = held;
    }

    return combined.join('');
}
