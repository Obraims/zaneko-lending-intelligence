import { useState } from 'react';
import logoUrl from '../assets/images/zaneko_logo_1780609764167.png';
import OfflineNotice from './OfflineNotice';
import RoiCalculator from './RoiCalculator';
import { Footer } from './Footer';

export default function PublicLanding({ onSignIn = null, onPreviewDemo = null }) {
    const [showAuthNotice, setShowAuthNotice] = useState(false);
    const openAuthentication = () => {
        if (onSignIn) {
            onSignIn();
            return;
        }
        setShowAuthNotice(true);
    };
    return (<div className="min-h-screen bg-[#020810] text-slate-100">
      <OfflineNotice />
      <header className="sticky top-0 z-40 border-b border-emerald-500/10 bg-[#020810]">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6" aria-label="Main navigation">
          <a href="#top" className="flex shrink-0 items-center gap-3" aria-label="Zaneko home">
            <img src={logoUrl} alt="" className="h-9 w-9 rounded-lg object-cover"/>
            <span className="font-bold tracking-wide text-white">ZANEKO</span>
          </a>
          <div className="flex items-center gap-4">
            <a href="#how-it-works" className="hidden text-sm text-slate-300 hover:text-white sm:inline">How it works</a>
            <a href="#roi" className="hidden text-sm text-slate-300 hover:text-white sm:inline">ROI calculator</a>
            {onPreviewDemo && (<button type="button" onClick={onPreviewDemo} className="rounded-lg border border-sky-500/40 px-4 py-2 text-sm font-semibold text-sky-200 hover:bg-sky-500/10">
                Open the live demo
              </button>)}
            <button type="button" onClick={openAuthentication} className="rounded-lg border border-emerald-500/40 px-4 py-2 text-sm font-semibold text-emerald-300 hover:bg-emerald-500/10">
              Sign in
            </button>
          </div>
        </nav>
      </header>

      {showAuthNotice && (<div role="alert" className="mx-auto mt-4 flex max-w-4xl items-center justify-between gap-4 rounded-lg border border-amber-500/40 bg-amber-950/40 px-4 py-3 text-sm text-amber-100">
          <span>Account access is not configured for this deployment. The public information remains available.</span>
          <button type="button" onClick={() => setShowAuthNotice(false)} className="shrink-0 rounded px-2 py-1 hover:bg-amber-900/60" aria-label="Dismiss configuration notice">Dismiss</button>
        </div>)}

      <main id="top">
        <section className="border-b border-emerald-500/10">
          <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">SACCO loan review</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              A clearer path from loan application to committee decision.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">
              Zaneko keeps a member’s application, policy checks, officer recommendation, and committee decision together. It supports human review; it does not approve or disburse loans.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" onClick={openAuthentication} className="rounded-lg bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400">
                Sign in or create a member account
              </button>
              <a href="#how-it-works" className="rounded-lg border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-900">
                How it works
              </a>
            </div>
            <p className="mt-5 max-w-2xl text-sm leading-6 text-slate-400">
              A SACCO is a member-owned savings and credit cooperative. Member accounts are for existing members; staff use accounts assigned by their SACCO. The live demo walks a synthetic application through the same review without an account.
            </p>
          </div>
        </section>

        <section id="how-it-works" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <h2 className="text-2xl font-bold text-white">How a review works</h2>
          <ol className="mt-7 grid gap-4 md:grid-cols-3">
            {[
            ['01', 'A member applies', 'The member submits loan details and can see an indicative policy pre-check.'],
            ['02', 'A credit officer reviews', 'The officer checks the application and records a recommendation.'],
            ['03', 'A committee decides', 'A different authorised person records the final decision and reason.'],
        ].map(([number, title, description]) => (<li key={number} className="rounded-xl border border-slate-800 bg-[#08162a] p-5">
                <p className="font-mono text-sm font-bold text-emerald-400">{number}</p>
                <h3 className="mt-3 font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
              </li>))}
          </ol>
          <p className="mt-6 max-w-4xl text-sm leading-6 text-slate-400">
            Policy checks support review; people make lending decisions. The person who recommends an application cannot record its committee decision. Processing time depends on each SACCO; Zaneko makes no turnaround-time promise.
          </p>
        </section>

        <RoiCalculator />

        <section id="sdg" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">Impact alignment</p>
          <h2 className="mt-3 text-2xl font-bold text-white">Where this maps to the Sustainable Development Goals</h2>
          <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              ['SDG 1', 'No poverty', 'A refusal arrives with the policy rule that produced it, so credit is not withheld silently.'],
              ['SDG 8', 'Decent work and growth', 'The repeated manual work between application and decision happens once, in software.'],
              ['SDG 9', 'Industry and innovation', 'A cooperative keeps a durable digital record of a decision instead of paper forms and ledgers.'],
              ['SDG 10', 'Reduced inequalities', 'The same written policy is applied to every applicant, and the rule behind a result is visible.'],
              ['SDG 16', 'Strong institutions', 'Maker-checker separation and an append-only history make the decision path auditable.'],
            ].map(([goal, title, detail]) => (
              <li key={goal} className="rounded-xl border border-slate-800 bg-[#08162a] p-4">
                <p className="font-mono text-xs font-bold text-emerald-400">{goal}</p>
                <h3 className="mt-2 text-sm font-semibold text-white">{title}</h3>
                <p className="mt-2 text-xs leading-5 text-slate-400">{detail}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-4xl text-sm leading-6 text-slate-400">
            This is a design alignment, not a measured social or economic result. The prototype has not
            measured poverty, growth, inclusion, or institutional outcomes.
          </p>
        </section>
      </main>

      <Footer />
    </div>);
}
