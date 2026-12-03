import { useState } from 'react';
import logoUrl from './assets/images/zaneko_logo_1780609764167.png';
import Hero from './components/Hero';
import ComparisonTable from './components/ComparisonTable';
import WorkflowsSection from './components/WorkflowsSection';
import ArchitectureExplain from './components/ArchitectureExplain';
import CaseStudies from './components/CaseStudies';
import PlatformEvaluator from './components/PlatformEvaluator';
import ROICalculator from './components/ROICalculator';
import Pricing from './components/Pricing';
import BlogAndFAQ from './components/BlogAndFAQ';
import Footer from './components/Footer';
import DemoModal from './components/DemoModal';
import LegalModal from './components/LegalModal';
export default function SandboxExperience({ onExitDemo, onSignIn }) {
    const [demoModalOpen, setDemoModalOpen] = useState(false);
    const [legalModalOpen, setLegalModalOpen] = useState(false);
    const [legalModalTab, setLegalModalTab] = useState('terms');
    const [showAuthNotice, setShowAuthNotice] = useState(false);
    const openAuthentication = () => {
        if (onSignIn) {
            onSignIn();
            return;
        }
        setShowAuthNotice(true);
    };
    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };
    return (<div className="sandbox-experience min-h-screen bg-[#020810] text-slate-100">
      <div className="border-b border-amber-400/20 bg-amber-950/30 px-4 py-2 text-xs text-amber-100 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <p>Demo Sandbox · Historical prototype showcase. Customer examples, performance metrics, pricing, certifications, integrations, and delivery claims are illustrative and unverified. Underwriting examples use synthetic data only; no real records are accessed.</p>
          <div className="flex items-center gap-2">
            <button type="button" onClick={openAuthentication} className="rounded-md border border-amber-200/30 px-3 py-1.5 font-semibold hover:bg-amber-100/10">
              Sign in
            </button>
            <button type="button" onClick={onExitDemo} className="rounded-md border border-amber-200/30 px-3 py-1.5 font-semibold hover:bg-amber-100/10">
              Exit demo
            </button>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8" aria-label="Main navigation">
          <a href="#top" className="flex shrink-0 items-center gap-3" aria-label="Zaneko home">
            <img src={logoUrl} alt="" className="h-9 w-9 rounded-lg object-cover"/>
            <span className="font-bold tracking-wide text-white">ZANEKO</span>
          </a>
          <div className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#overview" className="hover:text-white">Overview</a>
            <a href="#workflows" className="hover:text-white">Workflows</a>
            <a href="#risk-controls" className="hover:text-white">Risk controls</a>
            <a href="#pricing" className="hover:text-white">Pricing</a>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button type="button" onClick={() => setDemoModalOpen(true)} className="hidden rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-200 hover:bg-slate-800 sm:inline-flex">
              Book a demo
            </button>
            <button type="button" onClick={openAuthentication} className="rounded-lg border border-sky-500/60 px-3 py-2 text-sm font-semibold text-sky-300 hover:bg-sky-500/10">
              Sign In
            </button>
            <button type="button" onClick={openAuthentication} className="hidden items-center gap-2 rounded-lg bg-sky-600 px-3 py-2 text-sm font-semibold text-white hover:bg-sky-500 lg:inline-flex">
              Open Underwriting Desk
            </button>
          </div>
        </nav>
      </header>

      {showAuthNotice && (<div role="alert" className="mx-auto mt-4 flex max-w-5xl items-center justify-between gap-4 rounded-lg border border-amber-500/40 bg-amber-950/40 px-4 py-3 text-sm text-amber-100">
          <span>Account access is not configured for this deployment. The sandbox remains available.</span>
          <button type="button" onClick={() => setShowAuthNotice(false)} className="shrink-0 rounded px-2 py-1 hover:bg-amber-900/60" aria-label="Dismiss configuration notice">Dismiss</button>
        </div>)}

      <main id="top">
        <section id="overview">
          <Hero onLearnMore={() => scrollTo('workflows')} onRequestDemo={() => setDemoModalOpen(true)} onGetStarted={openAuthentication} staticDisplay/>
        </section>
        <section aria-label="Platform comparison">
          <ComparisonTable />
        </section>
        <section id="workflows">
          <WorkflowsSection />
        </section>
        <section id="risk-controls">
          <ArchitectureExplain />
          <CaseStudies />
        </section>
        <PlatformEvaluator />
        <ROICalculator />
        <section id="pricing">
          <Pricing onRequestDemo={() => setDemoModalOpen(true)}/>
        </section>
        <BlogAndFAQ />
        <Footer onOpenLegal={(tab) => { setLegalModalTab(tab); setLegalModalOpen(true); }}/>
      </main>

      <DemoModal isOpen={demoModalOpen} onClose={() => setDemoModalOpen(false)}/>
      <LegalModal isOpen={legalModalOpen} onClose={() => setLegalModalOpen(false)} initialTab={legalModalTab}/>
    </div>);
}
