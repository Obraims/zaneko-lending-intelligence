import React, { useState } from 'react';
import { ArrowRight, CheckCircle, ShieldCheck, RefreshCw, Layers, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
export default function PlatformEvaluator() {
    const [lendingType, setLendingType] = useState('commercial');
    const [volume, setVolume] = useState('medium');
    const [complianceRigor, setComplianceRigor] = useState('high');
    const [calculating, setCalculating] = useState(false);
    const [evaluated, setEvaluated] = useState(false);
    const handleEvaluate = () => {
        setCalculating(true);
        setEvaluated(false);
        setTimeout(() => {
            setCalculating(false);
            setEvaluated(true);
        }, 800);
    };
    const getRecommendation = () => {
        if (complianceRigor === 'high' || volume === 'high') {
            return {
                tier: 'Tier 1: Full-Stack Lending AI Platform (Zaneko.ai)',
                reason: 'Because of your high volume and/or hyper-regulated institutional compliance needs, you require declarative policy enforcement, automated audit logs, and page-by-page mathematical evidence to withstand federal audits. General developer frameworks (Tier 2) pose unacceptable hallucination and bias risks, and workflow automation (Tier 3) cannot parse unstructured financial documents with sufficient depth.',
                score: '9.8 / 10 Fit',
                color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
                benefits: [
                    'Automatic & mathematical proof citations (never hallucinates)',
                    'Declarative risk policy compiling (no prompt engineering drift)',
                    'Pre-built integrations into nCino, Salesforce, and Core systems',
                    '30-day production live SLA'
                ]
            };
        }
        else if (complianceRigor === 'low' && volume === 'low') {
            return {
                tier: 'Tier 2: AI Developer Framework (DIY with LangChain/CrewAI)',
                reason: 'For lightweight internal experiments with zero institutional compliance constraints, low loan volumes, and ample available engineering resources, building your own agent using developer frameworks like LangChain, CrewAI, or LlamaIndex is highly viable and offers maximum developer customisation.',
                score: '8.5 / 10 Fit',
                color: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
                benefits: [
                    'Unconstrained architecture customization',
                    'Excellent for internal hackathons & proofs of concept',
                    'Utilizes internal Python/TypeScript engineers',
                    'No software platform licensing costs'
                ]
            };
        }
        else {
            return {
                tier: 'Tier 3: Workflow Automation / RPA Platforms (UiPath/Zapier)',
                reason: 'Your needs center around standard sequential data transfers and rigid rule checking with moderate data volume. A traditional workflow orchestrator or robotic process automation (RPA) tool like UIPath or Zapier is well-suited for transferring structured CSV data between standard spreadsheets and web APIs.',
                score: '7.8 / 10 Fit',
                color: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
                benefits: [
                    'Simple drag-and-drop design builders',
                    'Hundreds of pre-built lightweight web app integrations',
                    'Well-understood deterministic actions',
                    'Low upfront engineering requirement'
                ]
            };
        }
    };
    const recommendation = getRecommendation();
    return (<div className="bg-slate-900 border-y border-slate-800 py-20 md:py-24" id="evaluator">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-xs font-mono font-semibold mb-4">
            <Layers className="w-3.5 h-3.5 text-emerald-400"/>
            <span>Interactive Workflow Matcher</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight sm:text-4xl">
            Evaluate Your Lending Agent Requirements
          </h2>
          <p className="mt-3 text-lg text-slate-300">
            Select your specific lending characteristics below to find the optimal platform tier that matches your institutional risk and operational profile.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Picker Controls */}
          <div className="lg:col-span-6 bg-slate-950 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-6">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center space-x-2">
              <span>Operational Matrix</span>
            </h3>

            {/* Specialty */}
            <div>
              <label className="block text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">
                Lending Specialty Area
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
            { id: 'commercial', label: 'Commercial C&I', desc: 'Mid-Market & Corporate' },
            { id: 'cre', label: 'Commercial Real Estate', desc: 'Appraisals, Rent Rolls' },
            { id: 'consumer', label: 'Consumer & SMB', desc: 'Structured Credit Cards' }
        ].map((spec) => (<button key={spec.id} onClick={() => { setLendingType(spec.id); setEvaluated(false); }} className={`p-3 rounded-xl border text-left transition-all ${lendingType === spec.id
                ? 'border-emerald-500 bg-emerald-500/5 text-white'
                : 'border-slate-800 bg-slate-900/50 text-slate-400 hover:border-slate-705'}`}>
                    <span className="block text-sm font-semibold">{spec.label}</span>
                    <span className="block text-[10px] text-slate-400 class mt-0.5">{spec.desc}</span>
                  </button>))}
              </div>
            </div>

            {/* Volume */}
            <div>
              <label className="block text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">
                Annual Origination Volume
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
            { id: 'low', label: '< 100 Loans', desc: 'Boutique Pipeline' },
            { id: 'medium', label: '100 - 1,000 Loans', desc: 'Regional Bank / Fund' },
            { id: 'high', label: '1,000+ Loans', desc: 'Enterprise Scale' }
        ].map((item) => (<button key={item.id} onClick={() => { setVolume(item.id); setEvaluated(false); }} className={`p-3 rounded-xl border text-left transition-all ${volume === item.id
                ? 'border-emerald-500 bg-emerald-500/5 text-white'
                : 'border-slate-800 bg-slate-900/50 text-slate-400 hover:border-slate-705'}`}>
                    <span className="block text-sm font-semibold">{item.label}</span>
                    <span className="block text-[10px] text-slate-400 mt-0.5">{item.desc}</span>
                  </button>))}
              </div>
            </div>

            {/* Compliance Rigor */}
            <div>
              <label className="block text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">
                Audit & Compliance Rigor
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
            { id: 'low', label: 'No Audit Trail', desc: 'Internal / Experimental' },
            { id: 'medium', label: 'Standard Audits', desc: 'Occasional Reviews' },
            { id: 'high', label: 'Federal / Bank-Grade', desc: 'OCC, FDIC, State Audited' }
        ].map((rigor) => (<button key={rigor.id} onClick={() => { setComplianceRigor(rigor.id); setEvaluated(false); }} className={`p-3 rounded-xl border text-left transition-all ${complianceRigor === rigor.id
                ? 'border-emerald-500 bg-emerald-500/5 text-white'
                : 'border-slate-800 bg-slate-900/50 text-slate-400 hover:border-slate-705'}`}>
                    <span className="block text-sm font-semibold">{rigor.label}</span>
                    <span className="block text-[10px] text-slate-400 mt-0.5">{rigor.desc}</span>
                  </button>))}
              </div>
            </div>

            <button onClick={handleEvaluate} disabled={calculating} className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3 px-4 rounded-xl transition-all duration-150 flex items-center justify-center space-x-2 disabled:bg-slate-850 disabled:text-slate-500" id="evaluate-submission-btn">
              {calculating ? (<>
                  <RefreshCw className="w-5 h-5 animate-spin mr-2"/>
                  <span>Calculating Matching Vectors...</span>
                </>) : (<>
                  <span>Evaluate My Optimal Core Stack</span>
                  <ArrowRight className="w-4 h-4"/>
                </>)}
            </button>
          </div>

          {/* Results Output */}
          <div className="lg:col-span-6 min-h-[445px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              {!evaluated ? (<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="bg-slate-950/40 border border-dashed border-slate-800 rounded-2xl p-8 flex flex-col items-center justify-center text-center h-full min-h-[445px]">
                  <LogoCircle />
                  <h4 className="text-white font-bold text-lg mt-4">Awaiting Architecture Specifications</h4>
                  <p className="text-slate-400 text-sm max-w-sm mt-2">
                    Adjust the parameters on the left and submit to view an objective architecture recommendation tailored to your loan lifecycle volume and risk guidelines.
                  </p>
                </motion.div>) : (<motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} className="bg-slate-950 p-6 rounded-2xl border border-slate-800 shadow-xl flex flex-col justify-between h-full min-h-[445px]">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase font-mono tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        <Award className="w-3.5 h-3.5"/>
                        <span>Recommended Stack Architecture</span>
                      </div>
                      <span className="text-emerald-400 font-bold text-sm bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-lg">
                        {recommendation.score}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-2">{recommendation.tier}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed bg-slate-900/50 p-4 border border-slate-800 rounded-xl mb-4">
                      {recommendation.reason}
                    </p>

                    <div className="space-y-2 mt-4">
                      <p className="text-xs font-mono text-slate-400 uppercase tracking-widest font-bold">Key Architectural Guarantees</p>
                      <ul className="space-y-2">
                        {recommendation.benefits.map((benefit, bIndex) => (<li key={bIndex} className="flex items-start text-xs text-slate-300">
                            <CheckCircle className="w-4 h-4 text-emerald-400 mr-2 mt-0.5 flex-shrink-0"/>
                            <span>{benefit}</span>
                          </li>))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-850 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <span className="flex items-center">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 mr-1.5"/>
                      Audited by Zaneko Advisory Team
                    </span>
                    <span>Doc ID: ZAN-2026-COMP</span>
                  </div>
                </motion.div>)}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>);
}
function LogoCircle() {
    return (<div className="w-16 h-16 rounded-full bg-slate-900 flex items-center justify-center border border-slate-800 relative">
      <div className="absolute inset-0 rounded-full border border-emerald-500/25 animate-ping"/>
      <Layers className="w-6 h-6 text-emerald-400"/>
    </div>);
}
