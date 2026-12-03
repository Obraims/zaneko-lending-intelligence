import React from 'react';
import { Calculator, Clock, TrendingUp, Info } from 'lucide-react';
import { usePersistentState } from '../utils/usePersistentState';
export default function ROICalculator() {
    // Sliders values initialized and persisted via usePersistentState
    const [loanVolume, setLoanVolume] = usePersistentState('zaneko_roi_loan_volume', 350);
    const [underwritingHours, setUnderwritingHours] = usePersistentState('zaneko_roi_underwriting_hours', 24);
    const [underwriterSalary, setUnderwriterSalary] = usePersistentState('zaneko_roi_underwriter_salary', 85);
    const [averageLoanSize, setAverageLoanSize] = usePersistentState('zaneko_roi_average_loan_size', 1250000);
    // Calculations
    const traditionalCost = loanVolume * underwritingHours * underwriterSalary;
    // Platform fees
    const platformLicenseFee = 45000;
    const parseCostPerLoan = 18;
    const platformCost = platformLicenseFee + (loanVolume * parseCostPerLoan);
    // Underwriter review time with AI is 1.2 hours instead of full underwriting hours
    const underwriterReviewTime = 1.2;
    const underwriterVerificationCost = loanVolume * underwriterReviewTime * underwriterSalary;
    // Real costs
    const totalAICost = platformCost + underwriterVerificationCost;
    const netSavings = traditionalCost - totalAICost;
    const hoursSaved = loanVolume * (underwritingHours - underwriterReviewTime);
    const roiValue = platformCost > 0 ? (netSavings / platformCost) * 100 : 0;
    return (<div className="bg-slate-950 py-20 md:py-24 scroll-mt-16 border-b border-slate-800" id="calculator">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Details */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-xs font-mono font-semibold mb-4">
            <Calculator className="w-3.5 h-3.5"/>
            <span>Interactive Financial Model</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight sm:text-4xl">
            Lending Agent ROI Calculator
          </h2>
          <p className="mt-3 text-lg text-slate-300">
            Model the exact cost savings and underwriter hours reclaimed by replacing manual corporate spreading with Zaneko.ai.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Sliders Panel */}
          <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
            <h3 className="text-lg font-bold text-white mb-4">Pipeline Characteristics</h3>

            {/* Volume Slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <label className="text-slate-300 font-medium">Loans Processed per Year</label>
                <span className="font-mono text-emerald-400 font-bold bg-slate-950 px-2.5 py-1 rounded border border-slate-800">
                  {loanVolume} loans
                </span>
              </div>
              <input type="range" min="50" max="2500" step="25" value={loanVolume} onChange={(e) => setLoanVolume(parseInt(e.target.value))} className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"/>
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>50</span>
                <span>1,250</span>
                <span>2,500</span>
              </div>
            </div>

            {/* Time Slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <label className="text-slate-300 font-medium">Traditional Underwriting (Hours/Loan)</label>
                <span className="font-mono text-emerald-400 font-bold bg-slate-950 px-2.5 py-1 rounded border border-slate-800">
                  {underwritingHours} hours
                </span>
              </div>
              <input type="range" min="4" max="60" step="2" value={underwritingHours} onChange={(e) => setUnderwritingHours(parseInt(e.target.value))} className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"/>
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>4 hrs</span>
                <span>32 hrs</span>
                <span>60 hrs</span>
              </div>
            </div>

            {/* Loaded salary slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <label className="text-slate-300 font-medium">Analyst Hourly Rate (Loaded Salary)</label>
                <span className="font-mono text-emerald-400 font-bold bg-slate-950 px-2.5 py-1 rounded border border-slate-800">
                  ${underwriterSalary}/hr
                </span>
              </div>
              <input type="range" min="45" max="200" step="5" value={underwriterSalary} onChange={(e) => setUnderwriterSalary(parseInt(e.target.value))} className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"/>
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>$45/hr</span>
                <span>$122/hr</span>
                <span>$200/hr</span>
              </div>
            </div>

            {/* Avg Ticket Size */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <label className="text-slate-300 font-medium">Average Loan Ticket Size</label>
                <span className="font-mono text-emerald-400 font-bold bg-slate-950 px-2.5 py-1 rounded border border-slate-800">
                  ${(averageLoanSize / 1000000).toFixed(2)}M
                </span>
              </div>
              <input type="range" min="100000" max="10000000" step="100000" value={averageLoanSize} onChange={(e) => setAverageLoanSize(parseInt(e.target.value))} className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"/>
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>$100K</span>
                <span>$5M</span>
                <span>$10M</span>
              </div>
            </div>

          </div>

          {/* Savings Results Matrix */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
              
              {/* Banner Ribbon accent */}
              <div className="absolute top-0 right-0 bg-emerald-500 text-slate-950 text-[10px] font-mono font-bold px-3 py-1 uppercase rounded-bl-lg">
                Financial Summary
              </div>

              <h3 className="text-lg font-bold text-white mb-6">Annual Economic Yield</h3>

              <div className="grid grid-cols-2 gap-4">
                {/* Traditional Costs */}
                <div className="bg-slate-950 p-4 border border-slate-805 rounded-xl">
                  <span className="text-[10px] text-slate-400 font-mono block uppercase">Traditional Ops Cost</span>
                  <span className="text-xl font-extrabold text-slate-300 block mt-1">
                    ${traditionalCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </span>
                </div>

                {/* AI Agent Total cost */}
                <div className="bg-slate-950 p-4 border border-slate-805 rounded-xl">
                  <span className="text-[10px] text-slate-400 font-mono block uppercase">Zaneko.ai Total Cost</span>
                  <span className="text-xl font-extrabold text-slate-300 block mt-1">
                    ${totalAICost.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </span>
                </div>

                {/* Savings net */}
                <div className="bg-emerald-500/5 p-5 border border-emerald-500/25 rounded-xl col-span-2 relative">
                  <span className="text-xs text-emerald-400 font-semibold font-mono block uppercase">Reclaimed Operational Savings</span>
                  <span className="text-3xl sm:text-4xl font-extrabold text-white block mt-1">
                    ${netSavings.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </span>
                  <span className="block text-[11px] text-slate-400 mt-2">
                    Net cash savings on commercial process spreading, fully verifiable.
                  </span>
                </div>
              </div>

              {/* Grid with productivity specs */}
              <div className="grid grid-cols-2 gap-4 mt-6 border-t border-slate-800/80 pt-6">
                <div>
                  <div className="flex items-center space-x-1.5 text-xs text-slate-405 font-mono uppercase font-bold">
                    <Clock className="w-4 h-4 text-emerald-400 flex-shrink-0"/>
                    <span>Underwriting Rebuilt</span>
                  </div>
                  <span className="text-xl font-extrabold text-white mt-1 block">
                    {hoursSaved.toLocaleString(undefined, { maximumFractionDigits: 0 })} hrs
                  </span>
                  <span className="text-[11px] text-slate-400 block">Underwrite hours saved.</span>
                </div>

                <div>
                  <div className="flex items-center space-x-1.5 text-xs text-slate-405 font-mono uppercase font-bold">
                    <TrendingUp className="w-4 h-4 text-emerald-400 flex-shrink-0"/>
                    <span>Pro-Forma ROI</span>
                  </div>
                  <span className="text-xl font-extrabold text-emerald-400 mt-1 block">
                    {roiValue.toFixed(0)}% ROI
                  </span>
                  <span className="text-[11px] text-slate-400 block">Annual cash return index.</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-850 flex items-center space-x-2 text-[11px] text-slate-400 font-mono">
                <Info className="w-4.5 h-4.5 text-emerald-400 flex-shrink-0"/>
                <span>ROI formula includes Platform License SaaS and standard 1.2 hrs underwriting validation review labor costs.</span>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>);
}
