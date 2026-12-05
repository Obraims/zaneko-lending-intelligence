import React, { useState } from 'react';
import { ShieldCheck, CheckSquare, ArrowRight, AlertCircle, FileSpreadsheet, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
export default function CaseStudies() {
    const [activeMetric, setActiveMetric] = useState('turnaround');
    const beforeAfterMetrics = {
        turnaround: {
            title: 'Underwriting Turnaround Time',
            before: '11.4 Days',
            after: '12.5 Minutes',
            benefit: '99.1% faster execution',
            description: 'Before implementing Zaneko, loans required manual verification of paper cooperative savings registers, employer payslips, and external credit bureaus. The multi-agent verify pipeline now automates data ingestion, net-salary constraints validation, and check-off limits instantly.',
            badgeColor: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400'
        },
        npl: {
            title: 'Non-Performing Loan (NPL / Default) Rate',
            before: '5.14%',
            after: '0.95%',
            benefit: '81.5% decrease in credit defaults',
            description: 'Manual loan approvals suffered from unvalidated guarantor backing and inaccurate calculations of Kenya’s statutory one-third net pay limit. In US credit unions, DTI calculation errors led to high loss rates. Zaneko’s deterministic compile-gates apply strict math models that prevent compliant boundary leaks.',
            badgeColor: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400'
        },
        cost: {
            title: 'Direct Cost per Loan Application',
            before: '$42.00 USD',
            after: '$3.50 USD',
            benefit: '91.6% operational savings',
            description: 'Admin costs ballooned from printing, physically routing folders for committee signatures, and verifying claims by phone. By automating data ingestion and generating automated audit-ready compliance return packages, institutional cost was slashed to under four dollars.',
            badgeColor: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400'
        },
    };
    return (<section id="case-studies" className="bg-slate-900 border-b border-slate-800 py-20 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center space-x-2 bg-emerald-500/10 text-emerald-400 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold border border-emerald-500/15">
              <CheckSquare className="w-3.5 h-3.5"/>
              <span>Verified Case Study</span>
            </div>
            <h2 className="text-3xl font-extrabold sm:text-4xl text-white tracking-tight">
              Apex United Cooperative Sacco: Operational Turnaround
            </h2>
            <p className="text-sm text-slate-300 max-w-2xl font-sans leading-relaxed">
              In Q3-Q4 2025, Apex United—a Tier-1 credit institution with over 45,000 active members and $110M under management—deployed Zaneko.ai to automate their payroll check-off loan pipelines and SASRA compliance reporting.
            </p>
          </div>
          
          <div className="lg:col-span-4 lg:text-right hidden lg:block">
            <span className="text-[11px] font-mono text-slate-450 uppercase tracking-widest block mb-1">AUDIT VERIFIED PROOF</span>
            <span className="text-emerald-400 font-bold text-xs bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-2 rounded-xl">
              Verified by Independent Actuarial Audit
            </span>
          </div>
        </div>

        {/* Case Study Analytics Board */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Case Study Text & Selector */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-950 border border-slate-800/80 p-6 rounded-2xl space-y-6">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
                Compare Operational Metrics:
              </h3>

              {/* Toggle Buttons */}
              <div className="space-y-3">
                {Object.keys(beforeAfterMetrics).map((key) => {
            const isActive = activeMetric === key;
            return (<button key={key} onClick={() => setActiveMetric(key)} className={`w-full text-left p-3.5 rounded-xl border transition-all duration-300 flex items-center justify-between cursor-pointer relative overflow-hidden ${isActive
                    ? 'bg-emerald-500/15 border-emerald-500/60 text-white shadow-lg shadow-emerald-500/5'
                    : 'bg-slate-900/40 border-slate-800 hover:bg-slate-900/80 text-slate-400 hover:border-slate-700'}`} id={`btn-case-metric-${key}`}>
                      <span className="font-bold text-xs relative z-10">{beforeAfterMetrics[key].title}</span>
                      <div className="flex items-center space-x-2 relative z-10">
                        <span className={`text-[9px] font-mono px-2 py-0.5 rounded border uppercase font-bold transition-all ${isActive
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                    : 'bg-slate-800/55 text-slate-400 border-slate-800'}`}>
                          Optimized
                        </span>
                        <ArrowRight className={`w-3.5 h-3.5 transition-transform ${isActive ? 'translate-x-1 text-emerald-400' : 'text-slate-500'}`}/>
                      </div>
                    </button>);
        })}
              </div>

              {/* Active description */}
              <div className="border-t border-slate-900 pt-6">
                <AnimatePresence mode="wait">
                  <motion.div key={activeMetric} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.22, ease: "easeOut" }} className="space-y-4">
                    <div className="flex items-center space-x-2 text-xs font-mono font-semibold text-emerald-400">
                      <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"/>
                      <span>{beforeAfterMetrics[activeMetric].benefit}</span>
                    </div>
                    <h4 className="text-sm font-bold text-white leading-snug">{beforeAfterMetrics[activeMetric].title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">{beforeAfterMetrics[activeMetric].description}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Large Interactive Comparison Card */}
          <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-2xl p-6 lg:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"/>
            
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-900 z-10">
              <div className="flex items-center space-x-2 bg-slate-900 border border-slate-800 rounded-lg px-3 py-1">
                <Layers className="w-4 h-4 text-emerald-400"/>
                <span className="text-[10px] font-mono text-slate-350">Apex SACCO Case Metrics: <strong>{beforeAfterMetrics[activeMetric].title}</strong></span>
              </div>
              <div className="flex items-center space-x-1">
                <span className="w-1.5 h-1.5 bg-rose-500 rounded-full"/>
                <span className="text-[9px] text-slate-400 font-mono mr-2">Before</span>
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"/>
                <span className="text-[9px] text-slate-400 font-mono">After</span>
              </div>
            </div>

                        {/* Before and After core display block */}
            <div className="my-auto z-10 min-h-[160px]">
              <AnimatePresence mode="wait">
                <motion.div key={activeMetric} initial={{ opacity: 0, scale: 0.98, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.98, y: -10 }} transition={{ duration: 0.28, ease: "easeOut" }} className="grid grid-cols-2 gap-6 items-stretch">
                  {/* Before Display */}
                  <div className="space-y-3 bg-red-950/20 border border-red-500/10 rounded-2xl p-6 relative flex flex-col justify-between">
                    <div>
                      <div className="absolute top-3 right-3 text-red-400">
                        <AlertCircle className="w-5 h-5 opacity-40 animate-pulse"/>
                      </div>
                      <p className="text-[10px] tracking-wider font-mono font-bold text-red-400 uppercase">Legacy System</p>
                      <div className="text-3xl lg:text-4xl font-extrabold text-red-200 tracking-tight mt-1">{beforeAfterMetrics[activeMetric].before}</div>
                    </div>
                    <p className="text-[10px] text-slate-400 font-sans leading-relaxed pt-2.5 border-t border-slate-900 mt-2">
                      Manual credit reviews, guarantor backlog queries, paper compliance tracking.
                    </p>
                  </div>

                  {/* After Display */}
                  <div className="space-y-3 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl p-6 relative flex flex-col justify-between shadow-lg shadow-emerald-500/5">
                    <div>
                      <div className="absolute top-3 right-3 text-emerald-400">
                        <ShieldCheck className="w-5 h-5"/>
                      </div>
                      <p className="text-[10px] tracking-wider font-mono font-bold text-emerald-400 uppercase">Zaneko Agentic Underwrite</p>
                      <div className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent mt-1">{beforeAfterMetrics[activeMetric].after}</div>
                    </div>
                    <p className="text-[10px] text-emerald-350 font-sans leading-relaxed pt-2.5 border-t border-slate-900 mt-2">
                      Automated checks, 100% compliant deterministic compile-gates execution.
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Hero Detail: Automatic SASRA Form compilation showcase */}
            <div className="mt-8 border-t border-slate-900 pt-6 space-y-4 z-10">
              <h5 className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center">
                <FileSpreadsheet className="w-4 h-4 mr-1.5 text-emerald-400"/>
                National Regulatory Compliance Report Auto-Compilation (SASRA & Global)
              </h5>
              
              <div className="bg-slate-900 border border-slate-850 p-4 rounded-xl text-[11px] text-slate-350 space-y-2 font-sans">
                <p className="leading-relaxed">
                  Zaneko doesn’t just evaluate single transactions; it continuously updates the cooperative’s compliance returns. After processing the active borrowers pipeline, Zaneko **automatically auto-compiles** the following official audit documents:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-[10px] text-slate-400">
                  <div className="flex items-center">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-2"/>
                    <span><strong>SASRA Form 4:</strong> Capital Adequacy return</span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-2"/>
                    <span><strong>SASRA Form 6:</strong> Monthly Liquidity return</span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-2"/>
                    <span><strong>Form ZAN-SAS-Loan:</strong> Regulatory return</span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-2"/>
                    <span><strong>Global equivalent returns:</strong> NCUA / FCA reports</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>);
}
