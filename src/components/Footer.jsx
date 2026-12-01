import React from 'react';
import logoUrl from '../assets/images/zaneko_logo_1780609764167.png';
import { ArrowUp, Sparkles, AlertCircle, MessageCircle } from 'lucide-react';
export default function Footer({ onOpenLegal }) {
    const handleScrollTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    return (<footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-8 text-xs text-slate-400 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper footer grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-12 border-b border-slate-900/40">
          
          {/* Column 1 Logo */}
          <div className="col-span-2 space-y-4">
            <a href="#" className="flex items-center space-x-2">
              <div className="w-8 h-8 overflow-hidden rounded-lg flex items-center justify-center border border-slate-700 bg-slate-950">
                <img src={logoUrl} alt="Zaneko.ai Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer"/>
              </div>
              <div>
                <span className="font-sans text-lg font-bold text-white tracking-tight">Zaneko<span className="text-emerald-400 font-medium">.ai</span></span>
                <span className="block text-[8px] text-slate-400 tracking-widest uppercase font-mono">Lending Intelligence</span>
              </div>
            </a>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Zaneko.ai is the independent SaaS leader for institutional risk compile gating, declarative credit policy compiler, and zero-hallucination agentic spreading nodes. 
            </p>
            <div className="flex flex-wrap gap-2 items-center">
              <div className="flex items-center space-x-2 text-[10px] text-emerald-400 font-mono bg-emerald-500/5 px-2.5 py-1 rounded border border-emerald-500/10 w-fit">
                <Sparkles className="w-3 h-3 text-emerald-400 animate-pulse"/>
                <span>SOC 2 Type II Certified</span>
              </div>
              <a href="https://wa.me/254743717285?text=Hello%20Zaneko.ai!%20I'd%20love%20to%20discuss%20deploying%20the%20Multi-Agent%20Sacco%20Underwriter%20system." target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-[10px] text-emerald-400 font-mono bg-emerald-500/10 hover:bg-emerald-500/15 px-2.5 py-1 rounded border border-emerald-500/20 w-fit transition-all" id="footer-whatsapp-btn">
                <MessageCircle className="w-3 h-3 fill-emerald-500/10"/>
                <span>WhatsApp: +254 743 717285</span>
              </a>
            </div>
          </div>

          {/* Column 2 */}
          <div className="space-y-3">
            <h4 className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-300">Architectures</h4>
            <ul className="space-y-2">
              <li><a href="#comparison" className="hover:text-emerald-400 transition-colors">Platform Comparison</a></li>
              <li><a href="#workflows" className="hover:text-emerald-400 transition-colors">Lending Workflows</a></li>
              <li><a href="#evaluator" className="hover:text-emerald-400 transition-colors">Stack Evaluator</a></li>
              <li><a href="#calculator" className="hover:text-emerald-400 transition-colors">ROI Calculator</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="space-y-3">
            <h4 className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-300">Core Workflows</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#workflows" className="hover:text-emerald-400 transition-colors">Financial Spreading</a></li>
              <li><a href="#workflows" className="hover:text-emerald-400 transition-colors">Title & Appraisal Audit</a></li>
              <li><a href="#workflows" className="hover:text-emerald-400 transition-colors">Covenant Verification</a></li>
              <li><a href="#workflows" className="hover:text-emerald-400 transition-colors">Payoff calculations</a></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div className="space-y-3">
            <h4 className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-300">Compliance & Legal</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#faq" className="hover:text-emerald-400 transition-colors">ACC Standards Regulation</a></li>
              <li><a href="#faq" className="hover:text-emerald-400 transition-colors">OCC & FDIC Audits</a></li>
              <li><a href="#faq" className="hover:text-emerald-400 transition-colors">Security Safeguards</a></li>
              <li><a href="#faq" className="hover:text-emerald-400 transition-colors">Independent Reviews</a></li>
            </ul>
          </div>

        </div>

        {/* Legal Disclaimer panel as required for financial/lending pages */}
        <div className="bg-slate-900/30 border border-slate-900 p-4 rounded-xl mt-8 flex items-start space-x-3 text-[10px] text-slate-450 leading-relaxed font-sans">
          <AlertCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5"/>
          <div>
            <p className="font-semibold text-slate-300 mb-1">REGULATORY & COMPLIANCE DISCLAIMER (Q2 2026)</p>
            All calculations, ratings, and ROI projections generated by this website are estimates intended for benchmarking purposes only. Individual bank-by-bank integrations, policy calibrations, and document processing volume variations can outcome in differing performance and financial yields. Zaneko.ai provides cloud-based processing software nodes and does not act as a licensed financial broker, lender, advisor, underwriter, or legal compiler. All final loanoriginations and credit decisions remain under the sole oversight and human liability rules of the originating institution.
          </div>
        </div>

        {/* Lower footer copyright details */}
        <div className="mt-8 pt-8 border-t border-slate-905 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] text-slate-500">
          <p>© {new Date().getFullYear()} Zaneko.ai Inc. All corporate rights reserved. Web Platform ID: ZAN-2026-X19.</p>
          <div className="flex items-center space-x-4">
            <a href="https://www.privacypolicies.com/live/04e06c82-d9fc-4b2a-8ef6-e24faff7a040" target="_blank" rel="noopener noreferrer" className="hover:text-slate-300 transition-colors inline-block text-[10px] font-mono" id="footer-privacy-btn">
              Privacy Policy
            </a>
            <a href="https://app.termly.io/document/terms-and-conditions/7b30ad8a-3141-4078-a209-9a95faf63084" target="_blank" rel="noopener noreferrer" className="hover:text-slate-300 transition-colors inline-block text-[10px] font-mono cursor-pointer" id="footer-tos-btn">
              Terms of Service
            </a>
            <button onClick={handleScrollTop} className="flex items-center space-x-1.5 hover:text-emerald-400 transition-colors font-semibold">
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5"/>
            </button>
          </div>
        </div>

      </div>
    </footer>);
}
