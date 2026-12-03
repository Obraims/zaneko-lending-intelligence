import React, { useState, useMemo } from 'react';
import { X, ShieldCheck, Scale, ScrollText, Printer, FileDown, Search, Check, AlertTriangle, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { termsSections, privacySections } from '../data/legalData';
export default function LegalModal({ isOpen, onClose, initialTab = 'terms' }) {
    const [activeTab, setActiveTab] = useState(initialTab);
    const [searchQuery, setSearchQuery] = useState('');
    const [copiedLink, setCopiedLink] = useState(false);
    // Sync state if initialTab changes
    React.useEffect(() => {
        setActiveTab(initialTab);
    }, [initialTab, isOpen]);
    const displayedSections = useMemo(() => {
        const list = activeTab === 'terms' ? termsSections : privacySections;
        if (!searchQuery.trim())
            return list;
        const query = searchQuery.toLowerCase();
        return list.filter(s => s.title.toLowerCase().includes(query) ||
            s.content.toLowerCase().includes(query) ||
            s.highlight.toLowerCase().includes(query));
    }, [activeTab, searchQuery, termsSections, privacySections]);
    const handlePrint = () => {
        window.print();
    };
    const handleCopyLink = () => {
        navigator.clipboard.writeText(window.location.origin + '#' + activeTab);
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2000);
    };
    return (<AnimatePresence>
      {isOpen && (<div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Backdrop overlay */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.8 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 bg-slate-950 backdrop-blur-sm"/>

          <div className="flex items-center justify-center min-h-screen p-4 md:p-6">
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 15 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 15 }} transition={{ type: 'spring', duration: 0.4 }} className="relative bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-3xl p-6 md:p-8 shadow-2xl overflow-hidden text-left flex flex-col max-h-[85vh]" id="legal-modal-container">
              {/* Top Accent Strip */}
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-500"/>

              {/* Header */}
              <div className="flex justify-between items-start border-b border-slate-800 pb-4 mb-4 flex-shrink-0">
                <div>
                  <div className="flex items-center space-x-2 text-[10px] font-mono text-emerald-400">
                    <ShieldCheck className="w-3.5 h-3.5 animate-pulse"/>
                    <span>ZANEKO LEGAL DISCLOSURES • v1.1.26</span>
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-tight mt-1">
                    {activeTab === 'terms' ? 'Terms of Service Agreement' : 'Borrower Privacy Policy'}
                  </h3>
                  <p className="text-[10px] text-slate-450 font-mono mt-0.5">
                    LAST UPDATED: JUNE 12, 2026 • SACCO COMPLIANCE RATIFIED PORTAL
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <button onClick={handlePrint} title="Print Document" className="p-1.5 bg-slate-950 hover:bg-slate-800 border border-slate-850 hover:border-slate-700 text-slate-400 hover:text-white rounded-lg transition-colors focus:outline-none" id="legal-print-btn">
                    <Printer className="w-4 h-4"/>
                  </button>
                  <button onClick={onClose} className="text-slate-400 hover:text-white bg-slate-950 border border-slate-805 p-1.5 rounded-lg transition-colors focus:outline-none" id="legal-modal-close-button">
                    <X className="w-4 h-4"/>
                  </button>
                </div>
              </div>

              {/* Subheader / Tabs & Search Bar */}
              <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-slate-950/60 p-3 rounded-xl border border-slate-850/80 mb-4 flex-shrink-0">
                <div className="flex p-1 bg-slate-900 border border-slate-800 rounded-lg w-full sm:w-auto">
                  <button onClick={() => { setActiveTab('terms'); setSearchQuery(''); }} className={`flex items-center justify-center space-x-2 px-4 py-1.5 rounded-md text-xs font-semibold transition-all w-full sm:w-auto ${activeTab === 'terms'
                ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850'}`} id="legal-tab-terms">
                    <ScrollText className="w-3.5 h-3.5"/>
                    <span>Terms of Service</span>
                  </button>
                  <button onClick={() => { setActiveTab('privacy'); setSearchQuery(''); }} className={`flex items-center justify-center space-x-2 px-4 py-1.5 rounded-md text-xs font-semibold transition-all w-full sm:w-auto ${activeTab === 'privacy'
                ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850'}`} id="legal-tab-privacy">
                    <Scale className="w-3.5 h-3.5"/>
                    <span>Privacy Policy</span>
                  </button>
                </div>

                <div className="relative w-full sm:w-64">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                    <Search className="w-3.5 h-3.5"/>
                  </div>
                  <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search clause list..." className="w-full bg-slate-900 text-slate-200 pl-8.5 pr-3 py-1.5 rounded-lg text-xs border border-slate-800 placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"/>
                  {searchQuery && (<button onClick={() => setSearchQuery('')} className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-500 hover:text-slate-300 text-[10px] font-mono">
                      Clear
                    </button>)}
                </div>
              </div>

              {/* Scrollable Document Area */}
              <div className="overflow-y-auto flex-grow pr-1.5 space-y-4 custom-scrollbar">
                {/* Intro Disclaimer Box */}
                <div className="p-3.5 bg-slate-950/40 border border-slate-850 rounded-xl flex items-start space-x-3 text-xs leading-relaxed text-slate-350">
                  <BookOpen className="w-4.5 h-4.5 text-emerald-400 flex-shrink-0 mt-0.5"/>
                  <div>
                    <span className="font-semibold text-slate-200 block mb-0.5">Underwriting Intelligence Regulatory Framework</span>
                    These legal documents outline the computational standards, security protocols, and operational safety boundaries enforced throughout this platform for all cooperative auditing users.
                  </div>
                </div>

                {/* Live Terms of Service Embedded Portal */}
                {activeTab === 'terms' && (<div className="space-y-4 py-4">
                    <div className="p-6 bg-slate-950 border border-slate-800 rounded-2xl flex flex-col items-center text-center space-y-4 max-w-lg mx-auto">
                      <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20">
                        <ScrollText className="w-6 h-6 animate-pulse"/>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-bold text-white tracking-tight">Official Certified Terms of Service</h4>
                        <p className="text-xs text-slate-400 leading-relaxed max-w-sm font-sans">
                          To guarantee complete compliance with local telecommunications guidelines (Sec 25) and Sacco cooperative regulations (Sec 28-30), our terms of service are fully registered and hosted securely on <strong>Termly.io</strong>.
                        </p>
                      </div>

                      <div className="pt-2 w-full flex flex-col items-center">
                        <a href="https://app.termly.io/document/terms-and-conditions/7b30ad8a-3141-4078-a209-9a95faf63084" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono text-xs font-bold rounded-lg transition-colors inline-flex items-center justify-center space-x-2 shadow-lg shadow-emerald-500/15 cursor-pointer uppercase tracking-wider">
                          <ScrollText className="w-4 h-4"/>
                          <span>View Official External Terms</span>
                        </a>
                        <span className="text-[9px] font-mono text-slate-500 mt-3 block truncate max-w-xs">
                          Registry ID: app.termly.io/document/terms-and-conditions/7b30ad8a...
                        </span>
                      </div>
                    </div>
                  </div>)}

                {/* Live Privacy Policy Embedded Portal */}
                {activeTab === 'privacy' && (<div className="space-y-4 py-4">
                    <div className="p-6 bg-slate-950 border border-slate-800 rounded-2xl flex flex-col items-center text-center space-y-4 max-w-lg mx-auto">
                      <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20">
                        <ShieldCheck className="w-6 h-6 animate-pulse"/>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-bold text-white tracking-tight">Official Certified Privacy Document</h4>
                        <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                          To guarantee maximum safety, authenticity, and non-tampering audits, our legal policies are signed and hosted securely on the official external registry on <strong>PrivacyPolicies.com</strong>.
                        </p>
                      </div>

                      <div className="pt-2 w-full flex flex-col items-center">
                        <a href="https://www.privacypolicies.com/live/04e06c82-d9fc-4b2a-8ef6-e24faff7a040" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono text-xs font-bold rounded-lg transition-colors inline-flex items-center justify-center space-x-2 shadow-lg shadow-emerald-500/15 cursor-pointer uppercase tracking-wider">
                          <ShieldCheck className="w-4 h-4"/>
                          <span>View Official External Policy</span>
                        </a>
                        <span className="text-[9px] font-mono text-slate-500 mt-3 block truncate max-w-xs">
                          Registry ID: privacypolicies.com/live/04e06c82...
                        </span>
                      </div>
                    </div>
                  </div>)}

                {displayedSections.length > 0 ? (displayedSections.map((section) => (<div key={section.id} className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl hover:border-slate-700 transition-all space-y-2.5">
                      <h4 className="font-sans text-xs font-bold text-white tracking-tight flex items-center space-x-1.5">
                        <span className="inline-block w-1.5 h-1.5 bg-emerald-400 rounded-full"/>
                        <span>{section.title}</span>
                      </h4>
                      <p className="text-xs text-slate-300 leading-relaxed font-sans font-normal">
                        {section.content}
                      </p>
                      
                      {/* High fidelity Highlighted Callout Panel for quick scannability */}
                      <div className="bg-emerald-500/5 border border-emerald-500/10 p-2.5 rounded-lg flex items-start space-x-2 text-[10px] text-emerald-400 leading-normal font-mono">
                        <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5"/>
                        <div>
                          <strong className="text-emerald-300 mr-1 uppercase">Rule Insight:</strong>
                          {section.highlight}
                        </div>
                      </div>
                    </div>))) : (<div className="text-center py-12 border border-dashed border-slate-800 rounded-xl bg-slate-950/20 text-slate-500">
                    <Search className="w-8 h-8 mx-auto stroke-[1.5] text-slate-650 mb-2"/>
                    <p className="text-xs font-medium">No legal clauses match your criteria.</p>
                    <button onClick={() => setSearchQuery('')} className="text-xs text-emerald-400 mt-2 hover:underline">
                      Reset active filter search
                    </button>
                  </div>)}
              </div>

              {/* Footer Actions */}
              <div className="border-t border-slate-800 pt-4 mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 flex-shrink-0">
                <div className="flex items-center space-x-2 text-[11px] font-mono text-slate-450 w-full sm:w-auto justify-center sm:justify-start">
                  <span>Share document view:</span>
                  <button onClick={handleCopyLink} className="flex items-center space-x-1 text-slate-350 hover:text-white hover:underline transition-all">
                    {copiedLink ? (<>
                        <Check className="w-3 h-3 text-emerald-400"/>
                        <span className="text-emerald-400 font-semibold">Saved to Clipboard!</span>
                      </>) : (<>
                        <FileDown className="w-3 h-3"/>
                        <span>Copy Shareable URL</span>
                      </>)}
                  </button>
                </div>

                <div className="flex items-center space-x-2.5 w-full sm:w-auto">
                  <button onClick={onClose} className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl text-xs font-semibold cursor-pointer transition-all w-full sm:w-auto text-center shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/20 active:scale-95" id="legal-modal-agree-btn">
                    I Acknowledge Legal Terms
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>)}
    </AnimatePresence>);
}
