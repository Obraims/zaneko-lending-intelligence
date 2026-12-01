import { useState } from 'react';
import { formatKes } from './workflow/shared';

const DEFAULTS = {
    applicationsPerYear: 240,
    manualMinutes: 180,
    assistedMinutes: 40,
    hourlyCost: 500,
    platformCostPerYear: 150000,
};

function Slider({ label, hint = null, value, min, max, step, suffix = '', onChange }) {
    return (
        <label className="block">
            <span className="flex flex-wrap items-baseline justify-between gap-2 text-sm text-slate-300">
                {label}
                <span className="font-mono text-sm font-semibold text-emerald-300">
                    {value.toLocaleString('en-KE')}
                    {suffix}
                </span>
            </span>
            <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(event) => onChange(Number(event.target.value))}
                className="mt-2 w-full cursor-pointer accent-emerald-400"
            />
            {hint && <span className="mt-1 block text-xs leading-5 text-slate-500">{hint}</span>}
        </label>
    );
}

function Result({ label, value, detail }) {
    return (
        <article className="rounded-xl border border-slate-800 bg-[#020810] p-4">
            <h3 className="text-xs font-medium text-slate-400">{label}</h3>
            <p className="mt-2 text-xl font-semibold text-white">{value}</p>
            {detail && <p className="mt-1 text-xs leading-5 text-slate-500">{detail}</p>}
        </article>
    );
}

export default function RoiCalculator() {
    const [inputs, setInputs] = useState(DEFAULTS);
    const update = (key) => (value) => setInputs((current) => ({ ...current, [key]: value }));

    const manualHours = (inputs.applicationsPerYear * inputs.manualMinutes) / 60;
    const assistedHours = (inputs.applicationsPerYear * inputs.assistedMinutes) / 60;
    const manualCost = manualHours * inputs.hourlyCost;
    const assistedCost = assistedHours * inputs.hourlyCost + inputs.platformCostPerYear;
    const hoursReclaimed = manualHours - assistedHours;
    const netSaving = manualCost - assistedCost;
    const roi = inputs.platformCostPerYear > 0 ? (netSaving / inputs.platformCostPerYear) * 100 : null;

    return (
        <section id="roi" className="border-b border-emerald-500/10">
            <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
                    ROI calculator
                </p>
                <h2 className="mt-3 text-2xl font-bold text-white">
                    What review time is worth to your SACCO
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400">
                    Change the assumptions to see the officer hours and cost tied up in manual appraisal.
                    The model is arithmetic on the numbers you enter; it is not a measured result from a
                    real SACCO and it does not quote a price.
                </p>

                <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                    <div className="rounded-xl border border-slate-800 bg-[#08162a] p-5">
                        <h3 className="font-semibold text-white">Your assumptions</h3>
                        <div className="mt-5 space-y-5">
                            <Slider
                                label="Applications reviewed per year"
                                value={inputs.applicationsPerYear}
                                min={24}
                                max={2400}
                                step={12}
                                onChange={update('applicationsPerYear')}
                            />
                            <Slider
                                label="Officer minutes per manual appraisal"
                                hint="Reading forms, rebuilding the affordability sum, chasing guarantors."
                                value={inputs.manualMinutes}
                                min={30}
                                max={600}
                                step={15}
                                suffix=" min"
                                onChange={update('manualMinutes')}
                            />
                            <Slider
                                label="Officer minutes with the policy checks already computed"
                                value={inputs.assistedMinutes}
                                min={10}
                                max={240}
                                step={5}
                                suffix=" min"
                                onChange={update('assistedMinutes')}
                            />
                            <Slider
                                label="Loaded officer cost per hour"
                                value={inputs.hourlyCost}
                                min={200}
                                max={2500}
                                step={50}
                                suffix=" KES"
                                onChange={update('hourlyCost')}
                            />
                            <Slider
                                label="Annual running cost you would budget"
                                hint="An assumption you set, not a quoted licence fee."
                                value={inputs.platformCostPerYear}
                                min={0}
                                max={2000000}
                                step={25000}
                                suffix=" KES"
                                onChange={update('platformCostPerYear')}
                            />
                        </div>
                    </div>

                    <div className="space-y-3">
                        <div className="grid gap-3 sm:grid-cols-2">
                            <Result
                                label="Officer hours, manual"
                                value={`${Math.round(manualHours).toLocaleString('en-KE')} hrs`}
                                detail="Appraisal labour across the year"
                            />
                            <Result
                                label="Officer hours with checks computed"
                                value={`${Math.round(assistedHours).toLocaleString('en-KE')} hrs`}
                                detail="Review and decision effort left to people"
                            />
                            <Result
                                label="Manual appraisal cost"
                                value={formatKes(manualCost)}
                                detail="Hours × loaded rate"
                            />
                            <Result
                                label="Cost with Zaneko"
                                value={formatKes(assistedCost)}
                                detail="Remaining hours + your budget line"
                            />
                        </div>

                        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-5">
                            <h3 className="text-xs font-semibold uppercase tracking-wide text-emerald-300">
                                Net annual difference
                            </h3>
                            <p className={`mt-2 text-3xl font-bold ${netSaving >= 0 ? 'text-white' : 'text-rose-200'}`}>
                                {formatKes(netSaving)}
                            </p>
                            <p className="mt-2 text-sm leading-6 text-slate-400">
                                {Math.round(hoursReclaimed).toLocaleString('en-KE')} officer hours
                                {hoursReclaimed >= 0 ? ' released' : ' added'} in the year
                                {roi === null ? '' : ` · return on the budget line: ${Math.round(roi)}%`}
                            </p>
                        </div>

                        <p className="text-xs leading-5 text-slate-500">
                            Time saved is not the same as money saved: a SACCO only banks the difference if
                            it actually redeploys those hours. Decisions stay with people — the engine
                            produces the numbers, an officer and the committee decide.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
