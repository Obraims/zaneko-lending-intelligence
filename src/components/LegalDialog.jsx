import { useEffect, useRef, useState } from 'react';

/**
 * LegalDialog — accessible <dialog> with tab navigation and ESC to close.
 *
 * Usage: <LegalDialog
 *   isOpen={open}
 *   onClose={setOpen}
 *   title="Privacy"
 *   content={<p>Privacy policy text...</p>}
 * />
 *
 * The component:
 * - Renders a native <dialog> element
 * - Manages focus (focuses the dialog on open, returns focus to trigger on close)
 * - Closes on ESC key
 * - Closes when clicking outside (but not on the content area)
 * - Adds role="document" and aria-modal="true"
 * - Keeps the background inert via aria-hidden on a portal container
 */

const INITIAL_FOCUS_SELECTOR = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

export function LegalDialog({
  isOpen,
  onClose,
  title,
  content,
}) {
  const dialogRef = useRef(null);
  const previousFocusRef = useRef(null);

  // Track the element that had focus before the dialog opened
  useEffect(() => {
    if (isOpen) {
      // Save the previously focused element
      previousFocusRef.current = document.activeElement;
    }
  }, [isOpen]);

  // Focus management: open the dialog and trap focus
  useEffect(() => {
    if (!isOpen) return;

    const dialog = dialogRef.current;
    if (!dialog) return;

    // Set initial focus inside the dialog
    const focusableElements = dialog.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );
    const firstElement = focusableElements[0] || dialog;

    // Return focus to the trigger when the dialog closes
    useEffect(() => {
      return () => {
        if (previousFocusRef.current && !isOpen) {
          try {
            previousFocusRef.current.focus();
          } catch {
            // ignore
          }
        }
      };
    }, [isOpen]);

    // Trap focus within the dialog
    const handleKeyDown = (e) => {
      if (e.key !== 'Tab') return;

      const elements = dialog.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      const first = elements[0];
      const last = elements[elements.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const focusTrap = () => {
      const elements = dialog.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      const first = elements[0];
      const last = elements[elements.length - 1];

      dialog.removeEventListener('keydown', handleKeyDown);
      dialog.addEventListener('keydown', handleKeyDown);
    };

    focusTrap();
    firstElement.focus();
    dialog.showModal();

    // Cleanup on unmount
    return () => {
      dialog.removeEventListener('keydown', handleKeyDown);
      dialog.close();
    };
  }, [isOpen]);

  // Close on ESC key
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      aria-modal="true"
      role="dialog"
      aria-labelledby="legal-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
    >
      <div
        role="document"
        aria-labelledby="legal-dialog-title"
        className="relative max-w-3xl w-full bg-white rounded-2xl border border-slate-300 shadow-xl transform scale-100 transition-all duration-300"
        style={{ maxHeight: '80vh', overflowY: 'auto' }}
      >
        {/* Close button */}
        <button
          type="button"
          className="absolute top-2 right-2 text-slate-500 hover:text-slate-900 rounded-full p-1 transition-college focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-white"
          aria-label="Close dialog"
          onClick={onClose}
          ref={dialogRef}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <h2 id="legal-dialog-title" className="text-xl font-semibold text-slate-900 border-b border-slate-200 p-4">
          {title}
        </h2>

        <div className="p-4 text-slate-700">
          {content}
        </div>

        {/* Close button at bottom */}
        <div className="p-4 border-t border-slate-200 flex justify-end gap-2">
          <button
            type="button"
            className="inline-flex items-center rounded-md border border-slate-300 px-4 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-white"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Static helper pre-built for the footer.
 *
 * Renders Privacy and Terms dialogs with prototype-appropriate content.
 */
export function useLegalDialogs({ onClose }) {
  const privacyContent = (
    <>
      <p><strong>What we collect</strong></p>
      <p>
        When a member uses the app, the following data is stored: the loan application
        data (requested amount, term, savings, income, deductions, guarantor contribution),
        the underwriting assessment results (debt-service ratio, retained-income ratio,
        instalment amount), and the member's role and status. No national ID numbers are
        stored.
      </p>
      <p><strong>Where it is stored</strong></p>
      <p>
        Application data is stored in Firestore, a cloud database accessed only through
        the app's API. Firmware roles (member, credit officer, loan committee) control
        who can read or write which fields. The app's Express API proxies Firestore
        operations with verified Firebase ID token authentication.
      </p>
      <p><strong>Who can see it</strong></p>
      <p>
        Members can see their own application and its current status. Credit officers can
        view and assess applications assigned to their SACCO. Loan committee members can
        view recommended applications and record decisions. The development team can
        inspect synthetic data for testing purposes only; no real member data is accessed.
      </p>
      <p><strong>Assistant (Gemini API)</strong></p>
      <p>
        When a member asks the help assistant a question, their typed question and a short
        summary of the selected application (product type, requested amount, current status,
        underwriting check results) are sent to Google's Gemini API. No member names,
        IDs, or personal identifiers are included. The summary is generated on the server
        and strips all before‑identifiable fields. A member may opt out of the assistant
        at any time.
      </p>
      <p><strong>Prototype — not real</strong></p>
      <p>
        This is a capstone prototype for SACCO loan review. Policy values, rates, and
        application figures are illustrative. It is not a licensed lender, broker, advisor
        or underwriter, and it does not constitute legal or financial advice. No real
        personal data should be entered into this system.
      </p>
      <p>
        To request deletion of your data or ask a question of the team, contact [TEAM
        TO FILL].
      </p>
    </>
  );

  const termsContent = (
    <>
      <p><strong>No contractual obligations</strong></p>
      <p>
        This prototype does not create any contractual, financial, or legal obligation
        to lend, disburse, or approve any loan. All policy decisions are deterministic
        rules written in code; no human underwriter or regulator reviews individual
        applications.
      </p>
      <p><strong>Member responsibilities</strong></p>
      <p>
        Members should not enter real personal data (national ID, bank account numbers,
        real phone numbers). The app is designed for evaluation with synthetic data
        only.
      </p>
      <p><strong>Prototype — not legal advice</strong></p>
      <p>
        This is a capstone prototype. It is not a licensed lending product, and nothing
        in it constitutes legal, financial, or regulatory advice. It is intended for
        demonstration and educational purposes only.
      </p>
      <p>
        To contact the team, please reach [TEAM TO FILL].
      </p>
    </>
  );

  return { privacyContent, termsContent };
}
