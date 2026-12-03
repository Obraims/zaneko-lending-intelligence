import React, { useState, useEffect, useRef } from 'react';
import { FileSpreadsheet, ClipboardCheck, Activity, Clock, Sparkles, CheckCircle, FileText, BadgeAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
const workflowData = [
    {
        id: 'underwriting',
        title: 'Underwriting and Origination',
        shortDesc: 'Automating multi-entity parsing, balance sheet spreading, and credit memo drafting.',
        icon: 'FileSpreadsheet',
        impactMetrics: [
            '95% Reduction in corporate spreading labor',
            '0% Math validation error rate across entities',
            'Fully drafted credit memo ready in under 15 minutes'
        ],
        traditionalTime: '24 - 48 Hours',
        aiTime: '12 Minutes',
        detailedSteps: [
            'Ingests, OCRs, and parses complex borrower tax filings (Forms 1065, 1120S, 1040 Scheduling).',
            'Extracts balance sheets and income statements, spreading files automatically into standard financial models.',
            'Computes complex DSCR (Debt Service Coverage Ratio), Net Worth, Liquid Assets, and Loan-to-Value checks.',
            'Generates high-fidelity prose narratives summarizing borrower strengths, weaknesses, and risk factors.'
        ],
        exampleInputs: [
            '3 Years Corporate Tax Returns (PDFs / Scans)',
            'Trailing Twelve Month (TTM) P&L Statements',
            'Personal Financial Statements (PFS)'
        ],
        exampleOutputs: [
            'Fully Spreads Excel Worksheet',
            'Draft Credit Risk Memorandum (Word/PDF)',
            'Inter-company Debt Tracking & Debt-Schedule logs'
        ]
    },
    {
        id: 'administration',
        title: 'Loan Administration',
        shortDesc: 'Resolving Entity structures, closing checklist audits, and cross-referencing agreements.',
        icon: 'ClipboardCheck',
        impactMetrics: [
            '100% Checking of KYC & pre-funding conditions',
            'Instant resolution of multi-tiered shell structures',
            'Automatic alerts for missing title/organizational papers'
        ],
        traditionalTime: '12 - 18 Hours',
        aiTime: '8 Minutes',
        detailedSteps: [
            'Cross-checks draft credit documentation against underwriting approval conditions to confirm terms alignment.',
            'Reviews Secretary of State filings, Operating Agreements, and bylaws to map signing authorities.',
            'Validates KYC/AML compliance records across all beneficial owners and management tiers.',
            'Generates closing discrepancy list highlighting open checklist conditions and outstanding approvals.'
        ],
        exampleInputs: [
            'Operating Agreements & LLC Bylaws',
            'Underwriter Credit Committee Sign-off Memo',
            'KYC Identification Data (IDs/Passports)'
        ],
        exampleOutputs: [
            'Pre-Funding checklist Audit Ledger',
            'Corporate Entity Resolution Authority Map',
            'Discrepancy Exception Notice List'
        ]
    },
    {
        id: 'collateral',
        title: 'Collateral and Funding Reviews',
        shortDesc: 'Parsing real estate appraisals, environmental studies, and title policy exemptions.',
        icon: 'FileText',
        impactMetrics: [
            '98% Accelerated scanning of 300+ page file stacks',
            'Zero oversight on appraisal restrictive easements',
            'Instant flags for Phase I Environmental Concerns'
        ],
        traditionalTime: '16 - 24 Hours',
        aiTime: '15 Minutes',
        detailedSteps: [
            'Analyses commercial property appraisement reports, verifying market valuations, rent forecasts, and cap rates.',
            'Scans Phase I Environmental Reports to immediately flag recognized environmental conditions (RECs).',
            'Audits title reports to identify restrictive easements, title claims risks, or senior liens.',
            'Validates hazard, liability, and flood insurance policies against institutional bank-tier requirements.'
        ],
        exampleInputs: [
            '350-Page Appraisal Assessment Report',
            'Phase I Environmental Site Assessment (ESA)',
            'Draft Title Policy & Schedule B Exclusions'
        ],
        exampleOutputs: [
            'Collateral Valuation Audit Summary',
            'Environmental Risk Flag Assessment',
            'Insurance Certificate Discrepancy Matrix'
        ]
    },
    {
        id: 'covenant',
        title: 'Covenant Monitoring',
        shortDesc: 'Ongoing surveillance of commercial rent rolls, debt bounds, and periodic accounting.',
        icon: 'Activity',
        impactMetrics: [
            '100% Tracking of periodic borrower reporting rules',
            'Instant flags for rent roll lease modifications',
            'Predictive indicators of DSCR covenants falling under 1.25x'
        ],
        traditionalTime: '8 - 12 Hours per Loan/Yr',
        aiTime: '5 Minutes',
        detailedSteps: [
            'Monitors lease schedules and rent rolls to compare occupancy, base rent values, and maturity dates.',
            'Spreads quarterly trailing financial reports to calculate active DSCR metrics.',
            'Verifies compliance with liquidity benchmarks, loan-to-value caps, and guarantor net worth commitments.',
            'Triggers automated notification letters to both borrowers and relationship managers for active covenant breaks.'
        ],
        exampleInputs: [
            'Quarterly Rent Rolls (Excel or PDF files)',
            'Guarantor Personal Liquidity Ledgers',
            'Signed Credit Agreement Covenants Rider'
        ],
        exampleOutputs: [
            'Covenant Check Sheet Ledger (Compliance Status)',
            'Lease Rollover Exposure Analysis Report',
            'Notice of Compliance / Breach Letters'
        ]
    },
    {
        id: 'servicing',
        title: 'Loan Servicing & Maturity Tracking',
        shortDesc: 'Processing post-close payout demands, swap reviews, and maturity notice updates.',
        icon: 'BadgeAlert',
        impactMetrics: [
            '90% Reduction in servicing dispatch queues',
            'Automated pre-maturity outreach at Day 120, 90, 60',
            'Immediate verification of payoff calculations'
        ],
        traditionalTime: '6 - 10 Hours per request',
        aiTime: '4 Minutes',
        detailedSteps: [
            'Calculates exact outstanding balances, interest accruals, per-diems, and exit fees for payoff requests.',
            'Cross-checks interest rate swap agreement sheets to calculate break costs and settlement terms.',
            'Tracks multi-year loan maturities, initiating auto-outreach workflows for refinancing requirements.',
            'Reviews property tax databases to verify tax payments, ensuring zero senior liens arise.'
        ],
        exampleInputs: [
            'Core Servicing Ledger System Reports',
            'Payoff Demand Form Request Documents',
            'Swap Contract Settlement Riders'
        ],
        exampleOutputs: [
            'Auditable Loan Payoff Statement Form',
            '120-Day Maturity Refinancing Notices',
            'Escrow Tax Payment Verification Log'
        ]
    }
];
export default function WorkflowsSection() {
    const [activeWorkflow, setActiveWorkflow] = useState('underwriting');
    const rainRef = useRef(null);
    useEffect(() => {
        const overlay = rainRef.current;
        if (!overlay)
            return;
        overlay.innerHTML = '';
        const cols = Math.floor(window.innerWidth / 22);
        for (let i = 0; i < cols; i++) {
            const d = document.createElement('div');
            d.className = 'bin-col';
            d.style.left = (i * 22) + 'px';
            d.style.animationDuration = (8 + Math.random() * 14) + 's';
            d.style.animationDelay = (-Math.random() * 20) + 's';
            let txt = '';
            for (let j = 0; j < 60; j++) {
                txt += (Math.random() < 0.5 ? '1' : '0') + '\n';
            }
            d.textContent = txt;
            overlay.appendChild(d);
        }
    }, []);
    const currentWorkflow = workflowData.find(w => w.id === activeWorkflow) || workflowData[0];
    const getIcon = (iconName) => {
        switch (iconName) {
            case 'FileSpreadsheet': return <FileSpreadsheet className="w-5 h-5"/>;
            case 'ClipboardCheck': return <ClipboardCheck className="w-5 h-5"/>;
            case 'FileText': return <FileText className="w-5 h-5"/>;
            case 'Activity': return <Activity className="w-5 h-5"/>;
            default: return <BadgeAlert className="w-5 h-5"/>;
        }
    };
    return (<div className="bg-[#040d18] border-b border-[#0b1b30] py-20 md:py-24 scroll-mt-16 relative overflow-hidden" id="workflows">
      {/* 1. Tech grid & dynamic rain overlay */}
      <div ref={rainRef} className="binary-overlay opacity-20 pointer-events-none"/>
      <div className="hex-grid-bg opacity-30 pointer-events-none"/>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title & Badge */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-xs font-mono font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5"/>
            <span>Active Production Deliverables</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight sm:text-4xl">
            Five Lending Workflows Shipped in Production
          </h2>
          <p className="mt-3 text-lg text-slate-300">
            Zaneko.ai deploys pre-trained, secure agent nodes that handle the most repetitive, document-heavy workflows in commercial lending operations with absolute precision.
          </p>
        </div>

        {/* Tab switcher buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {workflowData.map((item) => (<button key={item.id} onClick={() => setActiveWorkflow(item.id)} className={`px-4 py-2.5 rounded-full text-xs font-bold transition-all duration-150 flex items-center space-x-2 border uppercase tracking-wider font-sans select-none ${activeWorkflow === item.id
                ? 'bg-emerald-500 border-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/10'
                : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-705'}`}>
              <span className={activeWorkflow === item.id ? 'text-slate-950' : 'text-slate-500'}>
                {getIcon(item.icon)}
              </span>
              <span>{item.title}</span>
            </button>))}
        </div>

        {/* Tab Detail View */}
        <AnimatePresence mode="wait">
          <motion.div key={activeWorkflow} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }} className="grid lg:grid-cols-12 gap-8 items-stretch">
            {/* Left side analysis */}
            <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
              
              {/* Velocity comparisons card */}
              <div className="bg-slate-950 border border-slate-805 rounded-2xl p-6 flex flex-col justify-between h-full">
                <div>
                  <h3 className="text-sm font-bold text-slate-400 font-mono uppercase tracking-wider mb-4">Processing Time Comparison</h3>
                  
                  {/* Traditional */}
                  <div className="space-y-4 mb-6">
                    <div>
                      <div className="flex justify-between items-center text-xs text-slate-400 mb-1">
                        <span>Traditional Analyst Speed</span>
                        <span className="font-semibold text-slate-300">{currentWorkflow.traditionalTime}</span>
                      </div>
                      <div className="w-full bg-slate-900 rounded-full h-3 max-w-sm">
                        <div className="bg-slate-700 h-3 rounded-full w-full"/>
                      </div>
                    </div>

                    {/* AI Agent */}
                    <div>
                      <div className="flex justify-between items-center text-xs text-emerald-400 mb-1 font-semibold">
                        <span>Zaneko.ai Agent Speed</span>
                        <span>{currentWorkflow.aiTime}</span>
                      </div>
                      <div className="w-full bg-slate-900 rounded-full h-3 max-w-sm relative">
                        <div className="bg-emerald-400 h-3 rounded-full w-[4%] animate-pulse"/>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-4 text-center mt-auto">
                  <div className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-widest mb-1">COMPOSITE ACCELERATION</div>
                  <div className="text-3xl font-extrabold text-white">95% Saved</div>
                  <p className="text-[10px] text-slate-400 mt-1">Freeing analysts to focus entirely on exception resolution.</p>
                </div>
              </div>

              {/* Core Impact Checklist */}
              <div className="bg-slate-950 border border-slate-805 rounded-2xl p-6">
                <h3 className="text-xs font-mono text-slate-400 font-bold uppercase tracking-wider mb-4">Operational Impact Pillars</h3>
                <ul className="space-y-3">
                  {currentWorkflow.impactMetrics.map((metric, mIndex) => (<li key={mIndex} className="flex items-start text-xs text-slate-300 font-sans leading-relaxed">
                      <CheckCircle className="w-4.5 h-4.5 text-emerald-400 mr-2 flex-shrink-0"/>
                      <span>{metric}</span>
                    </li>))}
                </ul>
              </div>

            </div>

            {/* Right side: Detailed operational map */}
            <div className="lg:col-span-8 bg-slate-950 border border-slate-805 rounded-2xl p-6 lg:p-8 flex flex-col justify-between">
              <div>
                <div className="border-b border-slate-850 pb-4 mb-6">
                  <h3 className="text-xl font-bold text-white mb-2">{currentWorkflow.title}</h3>
                  <p className="text-sm text-slate-300">{currentWorkflow.shortDesc}</p>
                </div>

                {/* Structured Detailed Timeline (Steps) */}
                <div className="space-y-4 mb-8">
                  <p className="text-xs font-mono text-slate-400 font-bold uppercase tracking-wider mb-3">Underlying Agentic Process Flow</p>
                  <div className="relative border-l border-slate-800 pl-5 ml-2.5 space-y-6">
                    {currentWorkflow.detailedSteps.map((step, sIdx) => {
            const iconsArr = [Clock, Activity, ClipboardCheck, CheckCircle];
            const StepIcon = iconsArr[sIdx % iconsArr.length];
            return (<div key={sIdx} className="relative">
                          {/* Dot item */}
                          <div className="absolute -left-[29px] top-0.5 bg-slate-950 border border-slate-800 rounded-full w-4.5 h-4.5 flex items-center justify-center">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"/>
                          </div>
                          <div>
                            <span className="text-xs font-mono font-bold text-emerald-400">STAGE 0{sIdx + 1}</span>
                            <p className="text-xs text-slate-300 mt-1 leading-relaxed">{step}</p>
                          </div>
                        </div>);
        })}
                  </div>
                </div>

                {/* Example In / Out Panels */}
                <div className="grid md:grid-cols-2 gap-4 border-t border-slate-850 pt-6">
                  <div className="bg-slate-900/50 p-4 border border-slate-800 rounded-xl">
                    <span className="block text-[11px] font-mono text-slate-400 font-bold uppercase tracking-widest mb-3">RECEIVES (BORROWER FILES)</span>
                    <ul className="space-y-2">
                      {currentWorkflow.exampleInputs.map((input, inIdx) => (<li key={inIdx} className="flex items-center text-xs text-slate-300">
                          <span className="w-1.5 h-1.5 bg-slate-500 rounded-full mr-2"/>
                          <span>{input}</span>
                        </li>))}
                    </ul>
                  </div>

                  <div className="bg-slate-900/50 p-4 border border-slate-850 rounded-xl relative overflow-hidden">
                    <div className="absolute -top-1 -right-1 w-12 h-12 bg-emerald-500/5 rotate-45 transform pointer-events-none"/>
                    <span className="block text-[11px] font-mono text-emerald-400 font-bold uppercase tracking-widest mb-3">RETURNS (DECISION ASSETS)</span>
                    <ul className="space-y-2">
                      {currentWorkflow.exampleOutputs.map((output, outIdx) => (<li key={outIdx} className="flex items-center text-xs text-slate-200">
                          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-2"/>
                          <span>{output}</span>
                        </li>))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Discrepancies and exception validation info */}
              <div className="mt-8 pt-4 border-t border-slate-850 flex flex-col sm:flex-row sm:items-center justify-between text-[11px] text-slate-450 font-mono gap-2">
                <span>* Built-in OCR parses handwritten inputs with 99.8% field accuracy.</span>
                <span className="text-emerald-400">* High Confidence Auto-Closing Enabled</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </div>);
}
