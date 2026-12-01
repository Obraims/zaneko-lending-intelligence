import { useState, useEffect } from 'react';

// Minimal footer: just © 2026 Zaneko.ai left, and three links right.
// Links point to the same places as on the auth page.
// Visible only on signed-in pages; Login page has no footer.
// Hidden in print (no-print class).
// Small bottom padding for floating assistant.

export function Footer({ showAssistant = true }) {
  // Close both dialogs when pressing Escape
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        // no-op: no dialogs in this minimal footer
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  return (
    <footer
      className="border-t border-emerald-500/10 bg-slate-950 text-sm text-slate-400 no-print"
      style={{ paddingBottom: showAssistant ? '16px' : '0' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between gap-2 mb-2">
          <span className="text-slate-100">
            © 2026 Zaneko.ai
          </span>

          <div className="flex gap-3">
            <a
              href="https://app.termly.io/document/terms-and-conditions/7b30ad8a-3141-4078-a209-9a95faf63084"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-300 transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="https://www.privacypolicies.com/live/04e06c82-d9fc-4b2a-8ef6-e24faff7a040"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-300 transition-colors"
            >
              Terms of Service
            </a>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="hover:text-emerald-300 transition-colors"
              aria-label="Back to top"
            >
              Back to top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}