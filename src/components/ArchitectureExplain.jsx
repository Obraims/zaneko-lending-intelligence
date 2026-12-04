import React, { useState } from 'react';
import { Terminal, Brain, Cpu, FileCheck2, Fingerprint, Lock, Scale } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
export default function ArchitectureExplain() {
    const [activeTab, setActiveTab] = useState('deterministic');
    return (<section id="architecture" className="bg-slate-950 py-20 border-b border-slate-900 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/10 text-emerald-400 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold border border-emerald-500/15">
            <Scale className="w-3.5 h-3.5"/>
            <span>Dual-Core Security Architecture</span>
          </div>
          <h2 className="text-3xl font-extrabold sm:text-4xl text-white tracking-tight">
            AI Innovation Meets Deterministic Safety
          </h2>
          <p className="text-sm text-slate-300 font-sans leading-relaxed">
            Mixing generative AI with final credit execution creates regulatory doubt. Zaneko eliminates this risk by running a strict, decoupled dual-core infrastructure that separates semantic discovery from mathematical policy compilation.
          </p>
        </div>

        {/* Dynamic Dual-Core Interactive Visualizer */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch mb-12">
          
          {/* Main Architecture Diagram / Interactive Sidebar */}
          <div className="lg:col-span-4 flex flex-col justify-between bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"/>
            
            <div className="space-y-6 z-10">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
                System Topology Control
              </h3>
              
              <div className="space-y-3">
                {/* Deterministic Option */}
                <button onClick={() => setActiveTab('deterministic')} className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-start space-x-4 ${activeTab === 'deterministic'
            ? 'bg-emerald-500/10 border-emerald-400 text-white shadow-md shadow-emerald-500/5'
            : 'bg-slate-950/50 border-slate-800/80 hover:bg-slate-900 hover:border-slate-700 text-slate-400'}`} id="tab-architecture-deterministic">
                  <div className={`p-2 rounded-lg ${activeTab === 'deterministic' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-900 text-slate-400'}`}>
                    <Cpu className="w-5 h-5"/>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Core 1: Deterministic Gates</h4>
                    <p className="text-[11px] text-slate-400 mt-1">100% repeatable, audited policy gate compilers.</p>
                    <span className="inline-block mt-2 text-[10px] bg-emerald-500/20 text-emerald-400 font-mono px-1.5 py-0.5 rounded font-bold uppercase">
                      Zero Stochastic Risk
                    </span>
                  </div>
                </button>

                {/* Cognitive Option */}
                <button onClick={() => setActiveTab('cognitive')} className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-start space-x-4 ${activeTab === 'cognitive'
            ? 'bg-amber-500/10 border-amber-500/50 text-white shadow-md shadow-amber-500/5'
            : 'bg-slate-950/50 border-slate-800/80 hover:bg-slate-900 hover:border-slate-700 text-slate-400'}`} id="tab-architecture-cognitive">
                  <div className={`p-2 rounded-lg ${activeTab === 'cognitive' ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-900 text-slate-400'}`}>
                    <Brain className="w-5 h-5"/>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Core 2: Agentic Intelligence</h4>
                    <p className="text-[11px] text-slate-400 mt-1">Gemini-powered unstructured translation and QA.</p>
                    <span className="inline-block mt-2 text-[10px] bg-amber-500/20 text-amber-300 font-mono px-1.5 py-0.5 rounded font-bold uppercase">
                      Cognitive Synthesis
                    </span>
                  </div>
                </button>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-800 pt-6 space-y-3 z-10">
              <div className="flex items-center space-x-2 text-[11px] font-mono text-slate-400">
                <Lock className="w-4 h-4 text-emerald-400"/>
                <span>Audited by independent compliance registers</span>
              </div>
              <div className="flex items-center space-x-2 text-[11px] font-mono text-slate-400">
                <Fingerprint className="w-4 h-4 text-emerald-400"/>
                <span>Page-level lineage trace audits</span>
              </div>
            </div>

          </div>

          {/* Interactive Core Details Board */}
          <div className="lg:col-span-8 bg-slate-900/60 border border-slate-800 rounded-2xl p-6 lg:p-8 flex flex-col justify-between shadow-xl min-h-[480px]">
            
            <AnimatePresence mode="wait">
              {activeTab === 'deterministic' ? (<motion.div key="deterministic" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.3 }} className="space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/10">
                        <Cpu className="w-6 h-6 animate-pulse"/>
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white">The Deterministic Underwriting Processor</h3>
                        <p className="text-xs text-slate-450 font-mono">100% STRICT ALGORITHMIC RUNTIME ENGINE</p>
                      </div>
                    </div>
                    <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] uppercase font-mono px-2.5 py-1 rounded-md font-bold">
                      Auditor Approved
                    </span>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed font-sans">
                    The final underwriting execution **never** relies on LLM predictions. Instead, our proprietary compiler converts raw cooperative bylaws, lending handbooks, or statutory standards (e.g., Kenyan Section 19 Net-Pay, 3x savings multipliers, global DTI caps) into strict **Mathematical Guardrail Gates**. When a loan is evaluated, actual telemetry data is processed through deterministic, non-AI logic equations.
                  </p>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-850">
                      <h4 className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider mb-2 flex items-center">
                        <FileCheck2 className="w-4 h-4 mr-1.5"/>
                        Mathematical Repeatability
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        If the same borrower profile is sent 1,000,000 times, the gateway yields the exact same logical exception or acceptance outcome. No drift, no stochastic degradation.
                      </p>
                    </div>

                    <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-850">
                      <h4 className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider mb-2 flex items-center">
                        <Terminal className="w-4 h-4 mr-1.5"/>
                        Formal Output Traceability
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        Every execution creates an immutable audit artifact matching actual files, page numbers, and cell coordinates. Fully exam-ready for local and global central bank audits.
                      </p>
                    </div>
                  </div>

                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-4.5 font-mono text-[11px] text-slate-300">
                    <div className="text-[10px] text-slate-400 uppercase mb-2 font-bold tracking-widest flex items-center justify-between">
                      <span>COMPILED DETERMINISTIC GATE TESTER SCHEMA</span>
                      <span className="text-emerald-400">STATUS: AUDITED</span>
                    </div>
                    <span className="text-slate-500"> // Compiled Sacco Multiplier check-off bypass</span><br />
                    <span className="text-emerald-400">IF</span> (requested_amount &gt; member_deposits * 3.00) &#123;<br />
                    &nbsp;&nbsp;throw_exception_gate(<span className="text-amber-400">"LIMIT_VIOLATION_MULTIPLIER_EXCEEDED"</span>, code: <span className="text-sky-300">303</span>);<br />
                    &#125; <span className="text-emerald-400">ELSE</span> &#123;<br />
                    &nbsp;&nbsp;pass_deterministic_underwrite_gate(<span className="text-amber-400">"SACCO_MULTIPLIER"</span>);<br />
                    &#125;
                  </div>
                </motion.div>) : (<motion.div key="cognitive" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.3 }} className="space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2.5 bg-amber-500/10 text-amber-300 rounded-xl border border-amber-500/10">
                        <Brain className="w-6 h-6 animate-pulse"/>
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white">The Cognitive Agentic Engine</h3>
                        <p className="text-xs text-slate-450 font-mono">GEMINI API POWERED CONTEXT & Q&A</p>
                      </div>
                    </div>
                    <span className="bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[10px] uppercase font-mono px-2.5 py-1 rounded-md font-bold">
                      Interactive Intelligence
                    </span>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed font-sans">
                    General cognitive understanding is where generative AI thrives. Zaneko's cognitive layer is powered by server-side Google Gemini models to assist teams during dynamic discovery. It reads scanned handbooks, parses loose email transcripts, provides deep Q&A for policy structures, drafts official Sacco correspondence, and facilitates unstructured chat interactions.
                  </p>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-850">
                      <h4 className="text-xs font-mono font-bold text-amber-350 uppercase tracking-wider mb-2 flex items-center">
                        <Brain className="w-4 h-4 mr-1.5"/>
                        Semantic Context Ingestion
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        Extracts tabular data and unstructured text from payroll PDFs, cooperative registers, bank statement images, and employer checks prior to compilation.
                      </p>
                    </div>

                    <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-850">
                      <h4 className="text-xs font-mono font-bold text-amber-350 uppercase tracking-wider mb-2 flex items-center">
                        <Lock className="w-4 h-4 mr-1.5"/>
                        Safe Chat Isolation
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        Sovereign data protocols prevent member details from ever being added to public training pools or leaking into external developer networks.
                      </p>
                    </div>
                  </div>

                  <div className="bg-slate-950 rounded-xl p-4.5 border border-slate-850">
                    <h5 className="font-mono text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Cognitive Core Capabilities:</h5>
                    <ul className="space-y-2 text-xs font-sans text-slate-400">
                      <li className="flex items-center">
                        <span className="w-1.5 h-1.5 bg-amber-400 rounded-full mr-2.5"/>
                        Translates confusing legal documents into readable policy handbook rules.
                      </li>
                      <li className="flex items-center">
                        <span className="w-1.5 h-1.5 bg-amber-400 rounded-full mr-2.5"/>
                        Interactive, stateful, context-aware chatbot support for loan officers.
                      </li>
                      <li className="flex items-center">
                        <span className="w-1.5 h-1.5 bg-amber-400 rounded-full mr-2.5"/>
                        Slices raw unformatted telemetry data into cleanly structured JSON objects.
                      </li>
                    </ul>
                  </div>
                </motion.div>)}
            </AnimatePresence>

            <div className="border-t border-slate-800/80 pt-4 mt-6 text-xs text-slate-400 flex items-center justify-between font-sans">
              <span>Auditing Assurance: Both cores are decoupled at the API level.</span>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/10">ISO 27001 Compliant</span>
            </div>

          </div>

        </div>

      </div>
    </section>);
}
