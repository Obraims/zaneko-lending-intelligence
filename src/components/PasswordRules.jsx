import { validatePassword } from '../utils/passwordSecurity';

export default function PasswordRules({ password }) {
    const { rules, isValid } = validatePassword(password);
    if (!password) {
        return (
            <p className="text-xs leading-5 text-slate-500">
                Use at least 10 characters with an uppercase letter, a lowercase letter, a number, and a
                special character.
            </p>
        );
    }
    return (
        <ul className="space-y-1 rounded-lg border border-slate-800 bg-[#090e14] px-3 py-2 text-xs">
            {rules.map((rule) => (
                <li
                    key={rule.id}
                    className={rule.passed ? 'text-emerald-300' : 'text-slate-400'}
                >
                    <span aria-hidden="true">{rule.passed ? '✓' : '○'}</span> {rule.label}
                </li>
            ))}
            <li className="sr-only" role="status">
                {isValid ? 'Password meets every requirement.' : 'Password does not meet every requirement yet.'}
            </li>
        </ul>
    );
}
