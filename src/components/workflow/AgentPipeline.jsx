import { useEffect, useMemo, useState } from 'react';
import { formatKes, formatPercent } from './shared';

const STAGE_DELAY_MS = 620;

const STAGE_TONES = {
    pass: 'border-emerald-500/40 bg-emerald-500/5',
    fail: 'border-rose-500/40 bg-rose-500/5',
    info: 'border-sky-500/30 bg-sky-500/5',
    missing: 'border-amber-500/40 bg-amber-500/5',
};

/**
 * The stages are the actual checks the policy engine runs, in the order it runs
 * them. Each one reports the value it computed for this application; nothing here
 * is scripted copy. The final memo stage uses Gemini when GEMINI_API_KEY is
 * configured and the deterministic explanation otherwise, so the demo labels it
 * as such rather than implying a model reasoned about the case.
 */
export function buildStages({ application, product, assessment }) {
    if (!assessment || !application) return [];
    const policy = product?.policy ?? {};
    const checks = assessment.checks ?? {};
    const statusOf = (value) => (value === 'PASS' ? 'pass' : value === 'FAIL' ? 'fail' : 'missing');

    return [
        {
            id: 'intake',
            owner: 'Intake stage',
            title: 'Application intake',
            tone: 'info',
            summary: `${product?.name ?? 'Loan application'} · ${formatKes(application.requestedAmount)} over ${application.termMonths} months`,
            output: application.memberMessage
                ? `Member note: “${application.memberMessage}”`
                : 'No member note was supplied with this application.',
        },
        {
            id: 'savings',
            owner: 'Savings rule',
            title: 'Savings multiplier cap',
            tone: statusOf(checks.savings),
            summary: `Cap ${formatKes(assessment.maximumLoanFromSavings)} · requested ${formatKes(application.requestedAmount)}`,
            output:
                checks.savings === 'PASS'
                    ? `Requested amount is within ${policy.savingsMultiplier ?? 'the configured'}× member savings (${formatKes(application.memberSavings)}).`
                    : checks.savings === 'FAIL'
                      ? `Requested amount exceeds ${policy.savingsMultiplier ?? 'the configured'}× member savings (${formatKes(application.memberSavings)}). Maximum available on this rule: ${formatKes(assessment.maximumLoanFromSavings)}.`
                      : 'Member savings are missing, so the multiplier cap could not be computed.',
        },
        {
            id: 'affordability',
            owner: 'Affordability rule',
            title: 'Instalment and retained income',
            tone: statusOf(checks.affordability),
            summary: `Instalment ${formatKes(assessment.monthlyInstallment)} · DSR ${formatPercent(assessment.debtServiceRatio)}`,
            output:
                checks.affordability === 'PASS'
                    ? `After the instalment and existing deductions, ${formatPercent(assessment.retainedIncomeRatio)} of income is retained, at or above the configured minimum of ${formatPercent(policy.minimumRetainedIncomeRatio)}.`
                    : checks.affordability === 'FAIL'
                      ? `Only ${formatPercent(assessment.retainedIncomeRatio)} of income is retained after repayment, below the configured minimum of ${formatPercent(policy.minimumRetainedIncomeRatio)}.`
                      : 'Income or deductions are missing, so affordability could not be computed.',
        },
        {
            id: 'guarantor',
            owner: 'Guarantor rule',
            title: 'Guarantor coverage',
            tone: statusOf(checks.guarantorCoverage),
            summary: `Required ${formatKes(assessment.requiredGuarantorCoverage)} · offered ${formatKes(application.guarantorContribution)}`,
            output:
                checks.guarantorCoverage === 'PASS'
                    ? 'Guarantor contribution covers the required share of the amount not covered by savings.'
                    : checks.guarantorCoverage === 'FAIL'
                      ? `Guarantor contribution falls ${formatKes(assessment.guarantorShortfall)} short of the required coverage.`
                      : 'Guarantor contribution is missing, so coverage could not be computed.',
        },
        {
            id: 'verdict',
            owner: 'Policy stage',
            title: 'Rule verdict',
            tone:
                assessment.recommendation === 'ELIGIBLE_FOR_FURTHER_REVIEW'
                    ? 'pass'
                    : assessment.recommendation === 'REQUIRES_ADDITIONAL_INFORMATION'
                      ? 'missing'
                      : 'fail',
            summary: assessment.recommendation.replaceAll('_', ' ').toLowerCase(),
            output: assessment.explanation,
        },
        {
            id: 'memo',
            owner: 'Memo stage',
            title: 'Committee pack',
            tone: 'info',
            summary: 'Plain-language memo for the decision record',
            output:
                'Generated on request. Uses Gemini when the deployment is configured with an API key, and the deterministic explanation above otherwise; this demo has no key, so it returns the deterministic text.',
        },
    ];
}

export default function AgentPipeline({ application, product, assessment }) {
    const stages = useMemo(
        () => buildStages({ application, product, assessment }),
        [application, product, assessment],
    );
    const [revealed, setRevealed] = useState(0);
    const [runToken, setRunToken] = useState(0);
    const signature = `${application?.id ?? ''}:${application?.updatedAt ?? ''}:${assessment?.id ?? 'none'}`;

    useEffect(() => {
        if (stages.length === 0) {
            setRevealed(0);
            return undefined;
        }
        setRevealed(0);
        let index = 0;
        const timer = setInterval(() => {
            index += 1;
            setRevealed(index);
            if (index >= stages.length) clearInterval(timer);
        }, STAGE_DELAY_MS);
        return () => clearInterval(timer);
    }, [signature, stages.length, runToken]);

    if (stages.length === 0) {
        return (
            <p className="text-sm leading-6 text-slate-400">
                Run the policy checks to see each stage and the value it computed for this application.
            </p>
        );
    }

    const done = Math.min(revealed, stages.length);
    const running = done < stages.length;

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
                    <span
                        className={`h-2 w-2 rounded-full ${running ? 'animate-pulse bg-emerald-400' : 'bg-emerald-500'}`}
                        aria-hidden="true"
                    />
                    {running ? `Stage ${done + 1} of ${stages.length} running` : 'All stages complete'}
                </div>
                <button
                    type="button"
                    onClick={() => setRunToken((token) => token + 1)}
                    className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-900"
                >
                    Replay pipeline
                </button>
            </div>

            <div className="h-1.5 overflow-hidden rounded-full bg-slate-800" aria-hidden="true">
                <div
                    className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                    style={{ width: `${(done / stages.length) * 100}%` }}
                />
            </div>

            <ol className="space-y-2.5">
                {stages.map((stage, index) => {
                    const visible = index < done;
                    const current = index === done && running;
                    return (
                        <li
                            key={stage.id}
                            className={`rounded-lg border px-3.5 py-3 transition-colors ${
                                visible || current ? STAGE_TONES[stage.tone] ?? STAGE_TONES.info : 'border-slate-800 bg-slate-950/40'
                            }`}
                        >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                    <span className="font-mono text-xs text-slate-500">{index + 1}</span>
                                    <span className={`text-sm font-semibold ${visible || current ? 'text-white' : 'text-slate-500'}`}>
                                        {stage.title}
                                    </span>
                                    <span className="rounded border border-slate-700 px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-slate-400">
                                        {stage.owner}
                                    </span>
                                </div>
                                {visible && (
                                    <span className="text-xs text-slate-400">{stage.summary}</span>
                                )}
                                {current && <span className="text-xs text-emerald-300">computing…</span>}
                            </div>
                            {visible && (
                                <p className="mt-2 text-sm leading-6 text-slate-300">{stage.output}</p>
                            )}
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}
