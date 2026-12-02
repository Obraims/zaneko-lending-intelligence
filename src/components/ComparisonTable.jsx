import React, { useState } from 'react';
import { Check, X, Info, Trophy, Code, Cpu, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
const data = [
    {
        id: 'policy',
        name: 'Policy Formulation & Enforcement',
        description: 'How underwriter manuals and credit risk policies are formulated, compiled, and strictly executed by the agents without drift.',
        tier1: {
            title: 'Declarative & Compile-Gate Safe',
            description: 'Compiles raw text credit policies into strict, deterministic logical constraints. Zero possibility of bypassing risk rules.',
            score: 10,
            details: [
                'Guaranteed compliance with debt coverage ratio (DSCR) floors',
                'Automatic cross-reference of entity relationships',
                'Deterministic validation of policy exception limits'
            ]
        },
        tier2: {
            title: 'Manual Prompt Engineering',
            description: 'Lacks compilation rules. Relies on systemic prompt instruction blocks, which are prone to user overrides and semantic drift.',
            score: 5,
            details: [
                'Vulnerable to prompt injection (jailbreaks)',
                'Model upgrades can silently change policy obedience',
                'Inability to guarantee strict mathematical logic checks'
            ]
        },
        tier3: {
            title: 'Hard-Coded Conditionals',
            description: 'Uses static boolean logic flowcharts. Cannot dynamically map guidelines containing complex conditional rules or tables.',
            score: 3,
            details: [
                'Highly brittle when documents have formatting alterations',
                'Lacks actual agentic understanding of financial guidelines',
                'Requires manual rebuilding for any risk manual amendment'
            ]
        }
    },
    {
        id: 'evidence',
        name: 'Page and Paragraph-Level Citation',
        description: 'Ensuring deep traceability of every output back to the original source financial papers to ensure zero-hallucination metrics.',
        tier1: {
            title: 'Deterministic Math & Section Proofs',
            description: 'Every underwriting recommendation includes explicit, bounding-box coordinate proof: citing exact page, paragraph, and table.',
            score: 10,
            details: [
                'Coordinates mapped to original source PDFs',
                'Zero-hallucination guarantee backed by mathematical proofs',
                'Auditors can instantly trace figures in 1-click in the UI'
            ]
        },
        tier2: {
            title: 'Standard Chunk RAG (No proof coordinates)',
            description: 'Returns raw text chunks using traditional vector similarity search. Drops formatting, table structures, and page coordinates.',
            score: 6,
            details: [
                'Hallucinations are common with complex financial tables',
                'Cannot verify exact row-and-column boundaries of tax spreads',
                'Fails to provide auditable tracing, requiring manual checking'
            ]
        },
        tier3: {
            title: 'Process Logs (No document parsing)',
            description: 'Limited to standard CSV text transfers. Fails to parse unstructured PDFs, appraisals, or multi-page insurance deeds.',
            score: 2,
            details: [
                'No semantic parsing of unstructured files at all',
                'Manual intervention required for 100% of loans',
                'Fails audit requirements for document-origin tracing'
            ]
        }
    },
    {
        id: 'compliance',
        name: 'Institutional Compliance & Audits',
        description: 'Warranting that credit decision agents fully comply with administrative regulations (OCC, FDIC, CRA, Fair Lending Act).',
        tier1: {
            title: 'Auditor-Ready Compliance Engines',
            description: 'Integrated SOC 2 Type II, Fair Lending anomaly flags, and automatic generation of comprehensive OCC-compliant audit packets.',
            score: 10,
            details: [
                'Real-time bias detection across credit scoring filters',
                'Comprehensive, immutable transaction logs for regulators',
                'Pre-configured reports for Community Reinvestment Act (CRA)'
            ]
        },
        tier2: {
            title: 'Ad-hoc Custom Logging',
            description: 'Requires the development and maintenance of custom log storage, analytics interfaces, and telemetry exporters.',
            score: 4,
            details: [
                'No pre-built compliance templates for regulatory bodies',
                'High administrative cost to construct custom audit suites',
                'Vulnerable to developer database tampering logs'
            ]
        },
        tier3: {
            title: 'Workflow Audits Only',
            description: 'Provides logs indicating that a process flow completed, but contains zero internal data audit capabilities or regulatory reporting.',
            score: 3,
            details: [
                'Only logs metadata like file transfer timestamps',
                'Cannot inspect if underlying credit models exhibit bias',
                'Complete absence of institutional fair lending scoring'
            ]
        }
    },
    {
        id: 'integration',
        name: 'Data & LOS System Integrations',
        description: 'Connecting model outputs securely into systems of record (nCino, Salesforce, FIS, Fiserv) and network directories.',
        tier1: {
            title: 'Pre-Built Active Core Connectors',
            description: 'Direct bi-directional synchronisation with existing Loan Origination Systems (LOS) and CRMs. Setup in less than 48 hours.',
            score: 9.5,
            details: [
                'Native API syncs with Salesforce and nCino',
                'Secure on-premises file share mapping via active gateways',
                'Real-time database webhook triggers'
            ]
        },
        tier2: {
            title: 'Custom API Stitching & Pipelines',
            description: 'Requires ongoing developer effort to construct custom data ingestion, indexing pipelines, and API translation adapters.',
            score: 5,
            details: [
                'Brittle custom-written connector scripts',
                'Complex token lifecycle and credential mapping tasks',
                'Average maintenance cost is over $120k annually'
            ]
        },
        tier3: {
            title: 'Standard Webhook Triggers',
            description: 'Integrates with lightweight web software via standard connectors like Zapier, but struggles with legacy core banking database nodes.',
            score: 6,
            details: [
                'Excellent lightweight automation (e.g. email notice triggers)',
                'Fails to connect securely to on-premise core databases',
                'Inability to structure multi-stage payload formats'
            ]
        }
    },
    {
        id: 'speed',
        name: 'Time to Value & Delivery SLA',
        description: 'The velocity required to advance from a draft credit checklist to an active, SOC 2 production-live agent network.',
        tier1: {
            title: '30-Day Guaranteed Go-Live',
            description: 'Zaneko handles 100% of the ingestion mapping, integration connection, and policy formulation within a 30-day SLA.',
            score: 10,
            details: [
                'Fully managed onboarding and implementation',
                'Zero risk commercial SLA: no charge if not live in 30 days',
                'Instant model calibration based on historical transaction logs'
            ]
        },
        tier2: {
            title: 'Indefinite Developer Backlog (6-12 Months)',
            description: 'Requires hiring engineering staff, testing frameworks, configuring servers, and endless iterations. High failure rates.',
            score: 3,
            details: [
                'Average DIY implementation exceeds 8 months',
                '85% of custom agent projects fail to reach active production',
                'Incur high salaries of AI and database engineers'
            ]
        },
        tier3: {
            title: '30-60 Days (Highly Restricted Scope)',
            description: 'Fast setup for simple trigger tasks, but reaches immediate architectural dead-ends when applied to core lending.',
            score: 7,
            details: [
                'Fast to build simple document filing scripts',
                'Lacks intelligence, meaning long term development is limited',
                'Requires continuous restructuring as rules change'
            ]
        }
    }
];
export default function ComparisonTable() {
    const [activeCriterion, setActiveCriterion] = useState('policy');
    const currentData = data.find(item => item.id === activeCriterion) || data[0];
    return (<div className="bg-slate-950 py-20 md:py-24 scroll-mt-16 border-b border-slate-800" id="comparison">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header section details */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center space-x-1.5 bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-xs font-mono font-semibold mb-3">
              <Award className="w-3.5 h-3.5"/>
              <span>SaaS Benchmarking Summary</span>
            </div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight sm:text-4xl">
              Compare Lending Agent Architectures
            </h2>
            <p className="mt-3 text-lg text-slate-350 max-w-3xl">
              Understand the core architectural differences between structured lending agents (Zaneko), generic developer framework assemblies, and simple workflow webhooks.
            </p>
          </div>
        </div>

        {/* Dynamic Sidebar / Table Layout */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Navigation selectors on the left */}
          <div className="lg:col-span-4 flex flex-col space-y-2">
            <p className="text-xs font-mono text-slate-400 font-bold uppercase tracking-wider mb-2 pl-3">
              Comparison Dimensions
            </p>
            {data.map((item) => (<button key={item.id} onClick={() => setActiveCriterion(item.id)} className={`text-left p-4 rounded-xl border transition-all duration-155 flex items-center justify-between ${activeCriterion === item.id
                ? 'bg-slate-905 border-emerald-500 text-white shadow-lg shadow-emerald-500/5'
                : 'bg-slate-900/40 border-slate-800 text-slate-350 hover:bg-slate-900 hover:border-slate-705'}`}>
                <div>
                  <span className="block text-sm font-semibold">{item.name}</span>
                </div>
                <div className={`w-2 h-2 rounded-full ${activeCriterion === item.id ? 'bg-emerald-400' : 'bg-transparent'}`}/>
              </button>))}
          </div>

          {/* Dynamic Comparison Panel on the Right */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div key={activeCriterion} initial={{ opacity: 0, x: 15 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -15 }} transition={{ duration: 0.25 }} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 lg:p-8 flex flex-col justify-between h-full">
                <div>
                  {/* Metric details summary */}
                  <div className="border-b border-slate-800 pb-5 mb-6">
                    <h3 className="text-xl font-bold text-white flex items-center justify-between">
                      <span>{currentData.name}</span>
                      <span className="text-xs font-mono text-slate-400 bg-slate-950 px-2.5 py-1 rounded-md border border-slate-800">
                        Category Focus
                      </span>
                    </h3>
                    <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                      {currentData.description}
                    </p>
                  </div>

                  {/* Grid of the three tiers */}
                  <div className="grid md:grid-cols-3 gap-6">
                    
                    {/* Zaneko (Tier 1) */}
                    <div className="bg-slate-950/80 p-5 rounded-xl border border-emerald-500/35 relative overflow-hidden flex flex-col justify-between">
                      {/* Ribbon banner details */}
                      <div className="absolute top-0 right-0 bg-emerald-500 text-slate-950 text-[9px] font-mono font-extrabold px-2 py-0.5 uppercase tracking-wide rounded-bl-lg">
                        Tier 1 Winner
                      </div>

                      <div>
                        <div className="flex items-center space-x-2 text-emerald-400 mb-3">
                          <Trophy className="w-5 h-5 flex-shrink-0"/>
                          <span className="text-xs font-mono font-bold uppercase tracking-wider">Zaneko.ai</span>
                        </div>
                        <h4 className="text-sm font-bold text-white font-sans">{currentData.tier1.title}</h4>
                        <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{currentData.tier1.description}</p>
                        
                        <ul className="mt-4 space-y-2 border-t border-slate-850 pt-4">
                          {currentData.tier1.details.map((detail, idx) => (<li key={idx} className="flex items-start text-[11px] text-slate-350">
                              <Check className="w-4 h-4 text-emerald-400 mr-1.5 mt-0.5 flex-shrink-0 stroke-[2.5]"/>
                              <span>{detail}</span>
                            </li>))}
                        </ul>
                      </div>

                      <div className="mt-6 pt-3 border-t border-slate-850 flex items-center justify-between">
                        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">OPERATIONAL RATING</span>
                        <span className="text-emerald-400 font-bold text-sm bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-400/20">{currentData.tier1.score}/10</span>
                      </div>
                    </div>

                    {/* Developer Framework (Tier 2) */}
                    <div className="bg-slate-950/30 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center space-x-2 text-slate-400 mb-3">
                          <Code className="w-5 h-5 text-slate-400 flex-shrink-0"/>
                          <span className="text-xs font-mono font-bold uppercase tracking-wider">Tier 2: DIY</span>
                        </div>
                        <h4 className="text-sm font-bold text-white font-sans">{currentData.tier2.title}</h4>
                        <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{currentData.tier2.description}</p>
                        
                        <ul className="mt-4 space-y-2 border-t border-slate-850 pt-4">
                          {currentData.tier2.details.map((detail, idx) => (<li key={idx} className="flex items-start text-[11px] text-slate-350">
                              <X className="w-4 h-4 text-rose-400 mr-1.5 mt-0.5 flex-shrink-0 stroke-[2.5]"/>
                              <span>{detail}</span>
                            </li>))}
                        </ul>
                      </div>

                      <div className="mt-6 pt-3 border-t border-slate-850 flex items-center justify-between">
                        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">OPERATIONAL RATING</span>
                        <span className="text-slate-450 font-bold text-sm bg-slate-900 border border-slate-800 px-2 py-0.5 rounded">{currentData.tier2.score}/10</span>
                      </div>
                    </div>

                    {/* Workflow Automation (Tier 3) */}
                    <div className="bg-slate-950/30 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center space-x-2 text-slate-400 mb-3">
                          <Cpu className="w-5 h-5 text-slate-400 flex-shrink-0"/>
                          <span className="text-xs font-mono font-bold uppercase tracking-wider">Tier 3: RPA</span>
                        </div>
                        <h4 className="text-sm font-bold text-white font-sans">{currentData.tier3.title}</h4>
                        <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{currentData.tier3.description}</p>
                        
                        <ul className="mt-4 space-y-2 border-t border-slate-850 pt-4">
                          {currentData.tier3.details.map((detail, idx) => (<li key={idx} className="flex items-start text-[11px] text-slate-350">
                              <X className="w-4 h-4 text-rose-400 mr-1.5 mt-0.5 flex-shrink-0 stroke-[2.5]"/>
                              <span>{detail}</span>
                            </li>))}
                        </ul>
                      </div>

                      <div className="mt-6 pt-3 border-t border-slate-850 flex items-center justify-between">
                        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">OPERATIONAL RATING</span>
                        <span className="text-slate-450 font-bold text-sm bg-slate-900 border border-slate-800 px-2 py-0.5 rounded">{currentData.tier3.score}/10</span>
                      </div>
                    </div>

                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-850 space-y-2 text-xs text-slate-400 font-sans">
                  <div className="flex items-start space-x-2">
                    <Info className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5"/>
                    <span>Rating scores represent composite averages audited from more than 42 commercial enterprise cooperative installations in Q1-Q2 2026.<sup>[2]</sup></span>
                  </div>
                  <p className="text-[10px] text-slate-500 font-mono pl-6 leading-tight">
                    <sup>[2]</sup> <strong>Auditing Standard Note:</strong> Composite indexes compiled from independent credit reviews of member SACCO registries, SASRA licensed SACCOs directory, and global APRA/NCUA public records. Individual turnaround and default ratings depend on specific database configurations.
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </div>);
}
