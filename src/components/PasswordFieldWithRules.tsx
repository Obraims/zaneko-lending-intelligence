import React, { useState } from 'react';
import {
  validatePassword,
  generateStrongPassword,
} from '../utils/passwordSecurity';

interface PasswordFieldWithRulesProps {
  value: string;
  onChange: (newValue: string) => void;
  onValidityChange?: (isValid: boolean) => void;
  label?: string;
  placeholder?: string;
}

export const PasswordFieldWithRules: React.FC<PasswordFieldWithRulesProps> = ({
  value,
  onChange,
  onValidityChange,
  label = 'Password',
  placeholder = 'Choose a strong password',
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [copiedSuggestion, setCopiedSuggestion] = useState(false);

  const validation = validatePassword(value);

  const handlePasswordChange = (nextValue: string) => {
    onChange(nextValue);
    if (onValidityChange) {
      onValidityChange(validatePassword(nextValue).isValid);
    }
  };

  const handleSuggestPassword = async () => {
    const suggested = generateStrongPassword(14);
    handlePasswordChange(suggested);
    setShowPassword(true);

    try {
      await navigator.clipboard.writeText(suggested);
      setCopiedSuggestion(true);
      setTimeout(() => setCopiedSuggestion(false), 2500);
    } catch {
      // Ignore clipboard errors on restricted contexts
    }
  };

  const getStrengthBarColor = () => {
    if (validation.score <= 2) return 'bg-red-500';
    if (validation.score <= 4) return 'bg-amber-500';
    return 'bg-emerald-500';
  };

  return (
    <div className="space-y-2">
      {/* Header Row: Label + Suggest Button */}
      <div className="flex items-center justify-between">
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">
          {label}
        </label>
        <button
          type="button"
          onClick={handleSuggestPassword}
          className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 underline cursor-pointer"
        >
          {copiedSuggestion ? 'Suggested & Copied!' : 'Suggest Strong Password'}
        </button>
      </div>

      {/* Input + Show/Hide Toggle */}
      <div className="relative">
        <input
          type={showPassword ? 'text' : 'password'}
          value={value}
          onChange={(e) => handlePasswordChange(e.target.value)}
          placeholder={placeholder}
          required
          className="w-full bg-[#121214] border border-[#2b2c30] rounded-xl py-3 px-4 pr-16 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
        />
        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          className="absolute inset-y-0 right-0 px-3 text-xs font-medium text-slate-400 hover:text-slate-200 cursor-pointer"
        >
          {showPassword ? 'Hide' : 'Show'}
        </button>
      </div>

      {/* Strength Progress Bar */}
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#2b2c30]">
        <div
          className={`h-full transition-all duration-300 ${getStrengthBarColor()}`}
          style={{ width: `${(validation.score / 5) * 100}%` }}
        />
      </div>

      {/* Live Validation Checklist */}
      <ul className="space-y-1 pt-1 text-xs">
        {validation.rules.map((rule) => (
          <li
            key={rule.id}
            className={`flex items-center gap-1.5 ${
              rule.passed ? 'text-emerald-400 font-medium' : 'text-slate-400'
            }`}
          >
            <span>{rule.passed ? '✓' : '○'}</span>
            <span>{rule.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};