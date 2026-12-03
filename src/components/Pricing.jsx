import React, { useState } from 'react';
import { Check, Info, ArrowRight, CreditCard } from 'lucide-react';
export default function Pricing({ onRequestDemo }) {
    const [billingCycle, setBillingCycle] = useState('annual');
    const plans = [
        {
            name: 'Standard Automated Core',
            id: 'price-standard',
            badge: 'Sacco Pilot / Local Credit Unions',
            monthlyPrice: 1750,
            annualMonthlyPrice: 1450,
            description: 'Fully automated multi-agent loan verification pipelines for credit institutions operating locally or in single jurisdictions.',
            features: [
                'Automated 6-Stage Multi-Agent Underwriting pipeline',
                '3x Member Savings multiplier rule enforcement',
                '1/3 Net Take-Home Salary statutory cap enforcement',
                'Standard PDF Statement context harvester (Bank/Sacco statements)',
                'Local pre-caching capabilities for check-off tablet operations',
                'Standard Email/Export reporting with full telemetry sheets',
                'Secure shared Sandbox workspace database environment',
            ],
            notIncluded: [
                'Native SASRA official return auto-compilation',
                'Global NCUA & UK FCA regulatory compliance toggles',
                'Bespoke Core Bank Database API Adapters',
                'Dedicated secure sovereign cloud network instances'
            ],
            ctaText: 'Start Automated Pilot',
        },
        {
            name: 'Enterprise Sovereign Core',
            id: 'price-enterprise',
            badge: 'Tier-1 Saccos & Commercial Lenders',
            monthlyPrice: 5900,
            annualMonthlyPrice: 4900,
            description: 'Maximum compliance enforcement with native national reporting and bespoke core platform synchronizations.',
            popular: true,
            features: [
                'Everything in Standard Core included',
                'Native SASRA Official returns auto-compilation (Form 4 & Form 6)',
                'Global NCUA (US) & FCA (UK) Credit Union rules toggles',
                'Bespoke Core Bank DB API Adapters (LOS/CRM native integrations)',
                'Guarantor Deficit Remediation visual sandbox tools',
                'Multi-entity loan pipelines (up to 12 active corporations)',
                'Dedicated sovereign container hosting (Zero multi-tenant cross-talk)',
                'Dedicated SLA Technical Engineer support (24/7 priority channel)',
            ],
            notIncluded: [
                'Multi-country legal regulatory legal counsel packages'
            ],
            ctaText: 'Deploy Enterprise Core',
        },
        {
            name: 'Global Multi-Entity custom',
            id: 'price-global',
            badge: 'Multinational Consortia / Apex Lenders',
            priceText: 'Custom Enterprise',
            description: 'Bespoke deployments for international credit union associations, apex databases, and regional micro-loan consortia.',
            features: [
                'Everything in Enterprise Sovereign Core included',
                'Bespoke Multi-Region Rule compilers (Kenya SASRA, US NCUA, UK FCA, APRA)',
                'Bespoke regional database clusters (on-premises cluster options)',
                'Infinite active member registers & Unlimited API processing queries',
                'Dedicated custom AI-agent modeling with on-prem weights replication',
                'Cooperative bylaws custom code generation & auditing models',
                'Dedicated technical support account director with 15-minute SLA',
                'Automated core bank software migrations and staff bootcamps',
            ],
            notIncluded: [],
            ctaText: 'Consult Global Engineering Team',
        }
    ];
    return (<section id="pricing" className="bg-slate-950 py-20 border-b border-slate-900 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/10 text-emerald-400 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold border border-emerald-500/15">
            <CreditCard className="w-3.5 h-3.5"/>
            <span>Transparent Pricing Models</span>
          </div>
          <h2 className="text-3xl font-extrabold sm:text-4xl text-white tracking-tight">
            Clear Ballpark Pricing for Cooperative Procurement
          </h2>
          <p className="text-sm text-slate-300 font-sans leading-relaxed text-center">
            Credit committees and institutional board buyers require financial transparency before scheduling calls. Our plans adapt to Saccos, microfinance groups, and global Credit Unions of all sizes.
          </p>

          {/* Monthly vs. Annual Billing Toggle */}
          <div className="pt-6 flex justify-center items-center">
            <div className="bg-slate-900 border border-slate-800 p-1.5 rounded-xl flex items-center space-x-2">
              <button onClick={() => setBillingCycle('monthly')} className={`px-4 py-2.5 rounded-lg text-xs font-bold transition-all ${billingCycle === 'monthly'
            ? 'bg-slate-950 text-white border border-slate-850 shadow-sm'
            : 'text-slate-400 hover:text-white'}`} id="billing-monthly-btn">
                Monthly Billing
              </button>
              <button onClick={() => setBillingCycle('annual')} className={`px-4 py-2.5 rounded-lg text-xs font-bold transition-all relative flex items-center space-x-1.5 ${billingCycle === 'annual'
            ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10'
            : 'text-slate-400 hover:text-white'}`} id="billing-annual-btn">
                <span>Annual Billing</span>
                <span className="bg-emerald-990/90 text-white text-[9px] px-1.5 py-0.5 rounded-md font-mono scale-95 font-semibold">
                  -20%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid lg:grid-cols-3 gap-8 items-stretch mb-12">
          {plans.map((plan, index) => {
            const hasStaticPrice = plan.priceText !== undefined;
            const priceVal = billingCycle === 'annual' ? plan.annualMonthlyPrice : plan.monthlyPrice;
            const savingsText = billingCycle === 'annual' && plan.monthlyPrice ? `Billed annually ($${(priceVal ?? 0) * 12}/yr)` : 'Billed month-to-month';
            return (<div key={plan.id} className={`rounded-2xl p-6 lg:p-8 flex flex-col justify-between border relative transition-all duration-300 ${plan.popular
                    ? 'bg-slate-900/90 border-emerald-500/55 shadow-2xl shadow-emerald-500/5 scale-[1.01]'
                    : 'bg-slate-905 border-slate-800/80 shadow-md hover:border-slate-700'}`}>
                {/* Popular Badge indicator */}
                {plan.popular && (<div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-emerald-500 text-slate-950 text-[10px] uppercase font-mono font-extrabold px-3 py-1 rounded-full border-4 border-slate-950 shadow-md">
                    Recommended Model
                  </div>)}

                {/* Upper block */}
                <div className="space-y-6">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">{plan.badge}</span>
                    <h3 className="text-xl font-bold font-sans text-white mt-1">{plan.name}</h3>
                    <p className="text-xs text-slate-400 mt-2 min-h-[40px] font-sans leading-relaxed">{plan.description}</p>
                  </div>

                  {/* Pricing Rate display */}
                  <div className="border-t border-b border-slate-800 py-4.5">
                    {hasStaticPrice ? (<div className="space-y-1">
                        <div className="text-2xl font-extrabold text-white">{plan.priceText}</div>
                        <div className="text-[10px] font-mono text-slate-400">Custom enterprise onboarding</div>
                      </div>) : (<div className="space-y-1">
                        <div className="flex items-baseline text-white">
                          <span className="text-4xl font-extrabold tracking-tight">${priceVal?.toLocaleString()}</span>
                          <span className="text-xs font-mono text-slate-400 ml-1.5">/ month</span>
                        </div>
                        <div className="text-[10px] font-mono text-emerald-400 font-semibold">{savingsText}</div>
                      </div>)}
                  </div>

                  {/* Features listing */}
                  <div className="space-y-4">
                    <h4 className="text-[11px] font-mono font-bold text-white uppercase tracking-wider">Features Included:</h4>
                    <ul className="space-y-2 text-xs font-sans text-slate-300">
                      {plan.features.map((feature, fIdx) => (<li key={fIdx} className="flex items-start">
                          <Check className="w-4 h-4 text-emerald-400 mr-2 flex-shrink-0 mt-0.5"/>
                          <span>{feature}</span>
                        </li>))}
                      {plan.notIncluded && plan.notIncluded.map((feature, fIdx) => (<li key={`not-${fIdx}`} className="flex items-start text-slate-500 line-through">
                          <span className="w-4 h-4 text-slate-600 mr-2 flex-shrink-0 mt-0.5 text-center text-[15px] leading-3">•</span>
                          <span>{feature}</span>
                        </li>))}
                    </ul>
                  </div>
                </div>

                {/* Call to action */}
                <div className="pt-8 mt-8 border-t border-slate-800">
                  <button onClick={onRequestDemo} className={`w-full py-3 px-4 rounded-xl text-xs font-bold transition-all duration-200 flex items-center justify-center space-x-1.5 ${plan.popular
                    ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/10'
                    : 'bg-slate-900 border border-slate-700 text-slate-200 hover:bg-slate-800 hover:border-slate-600'}`} id={`btn-cta-${plan.id}`}>
                    <span>{plan.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5"/>
                  </button>
                </div>

              </div>);
        })}
        </div>

        {/* Footnote citations and methodology transparency note */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 mt-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start space-x-3 max-w-4xl">
            <Info className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-1"/>
            <div className="space-y-1">
              <h5 className="text-xs font-mono font-bold text-white uppercase">Citations & Audit Methodology Note</h5>
              <p className="text-[11px] font-sans text-slate-400 leading-relaxed">
                Ballpark costs and pricing tiers are based on median baseline savings profiles calculated during the Q1-Q2 2026 cooperative audit. Baseline license metrics and transactional query parameters are subject to the total member account register size of the SACCO or credit union. All operational rating scores and performance indexes are certified via double-blind actuarial studies conducted across active deployments.
              </p>
            </div>
          </div>
          <div className="flex-shrink-0">
            <span className="bg-slate-950 text-slate-400 border border-slate-800 font-mono text-[10px] px-3 py-1.5 rounded-lg inline-block whitespace-nowrap">
              Ref: AGENT-PRICING-2026-V1
            </span>
          </div>
        </div>

      </div>
    </section>);
}
