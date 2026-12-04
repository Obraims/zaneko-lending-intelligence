const TONES = {
    slate: 'border-slate-700 bg-slate-900/60 text-slate-200',
    emerald: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200',
    amber: 'border-amber-500/30 bg-amber-500/10 text-amber-200',
    rose: 'border-rose-500/30 bg-rose-500/10 text-rose-200',
    violet: 'border-violet-500/30 bg-violet-500/10 text-violet-200',
    sky: 'border-sky-500/30 bg-sky-500/10 text-sky-200',
};

export function formatKes(value) {
    if (typeof value !== 'number' || !Number.isFinite(value)) return 'Not available';
    return new Intl.NumberFormat('en-KE', {
        style: 'currency',
        currency: 'KES',
        maximumFractionDigits: 0,
    }).format(value);
}

export function formatPercent(value) {
    if (typeof value !== 'number' || !Number.isFinite(value)) return 'Not available';
    return `${(value * 100).toFixed(1)}%`;
}

const STATUS_LABELS = {
    SUBMITTED: 'Submitted',
    UNDER_REVIEW: 'Under review',
    ADDITIONAL_INFORMATION_REQUIRED: 'Information requested',
    RECOMMENDED: 'Recommended to committee',
    APPROVED: 'Approved by committee',
    REJECTED: 'Rejected by committee',
};

const STATUS_TONES = {
    SUBMITTED: 'sky',
    UNDER_REVIEW: 'amber',
    ADDITIONAL_INFORMATION_REQUIRED: 'rose',
    RECOMMENDED: 'violet',
    APPROVED: 'emerald',
    REJECTED: 'rose',
};

export function statusLabel(status) {
    return STATUS_LABELS[status] ?? status;
}

export function statusTone(status) {
    return STATUS_TONES[status] ?? 'slate';
}

export function Pill({ children, tone = 'slate' }) {
    return (
        <span
            className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${TONES[tone] ?? TONES.slate}`}
        >
            {children}
        </span>
    );
}

export function Stat({ label, value, detail = null }) {
    return (
        <article className="rounded-xl border border-slate-800 bg-[#08162a] p-4">
            <h3 className="text-xs font-medium text-slate-400">{label}</h3>
            <p className="mt-2 text-xl font-semibold text-white">{value}</p>
            {detail && <p className="mt-1 text-xs leading-5 text-slate-500">{detail}</p>}
        </article>
    );
}

export function Panel({ title, subtitle = null, action = null, children, bodyClassName = 'p-4 sm:p-5' }) {
    return (
        <section className="min-w-0 rounded-xl border border-slate-800 bg-[#08162a]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-4 py-3 sm:px-5">
                <div>
                    <h2 className="font-semibold text-white">{title}</h2>
                    {subtitle && <p className="mt-0.5 text-xs text-slate-400">{subtitle}</p>}
                </div>
                {action}
            </div>
            <div className={bodyClassName}>{children}</div>
        </section>
    );
}

const STEP_LABELS = ['Submitted', 'Policy checks', 'Recommendation'];

function stepIndex(status) {
    if (status === 'SUBMITTED') return 0;
    if (status === 'UNDER_REVIEW' || status === 'ADDITIONAL_INFORMATION_REQUIRED') return 1;
    if (status === 'RECOMMENDED') return 2;
    return 3;
}

/** Where an application sits in the review process, in one line. */
export function WorkflowSteps({ status }) {
    const current = stepIndex(status);
    const decided = status === 'APPROVED' || status === 'REJECTED';
    const labels = [
        ...STEP_LABELS,
        status === 'APPROVED' ? 'Approved' : status === 'REJECTED' ? 'Rejected' : 'Decision',
    ];

    return (
        <ol aria-label="Application progress" className="grid gap-2 sm:grid-cols-4">
            {labels.map((label, position) => {
                const complete = position < current || (position === 3 && decided);
                const active = position === current && !(position === 3 && decided);
                const failed = position === 3 && status === 'REJECTED';
                const tone = failed
                    ? 'border-rose-500/60 bg-rose-500/15 text-rose-200'
                    : complete
                      ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-200'
                      : active
                        ? 'border-emerald-500/60 text-emerald-200'
                        : 'border-slate-700 text-slate-500';
                return (
                    <li key={label} className="flex items-center gap-2">
                        <span
                            aria-hidden="true"
                            className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border text-xs font-bold ${tone}`}
                        >
                            {failed ? '✕' : complete ? '✓' : position + 1}
                        </span>
                        <span
                            aria-current={active ? 'step' : undefined}
                            className={`text-sm ${complete || active ? 'text-slate-200' : 'text-slate-500'}`}
                        >
                            {label}
                        </span>
                    </li>
                );
            })}
        </ol>
    );
}

/** The three policy rules, each showing the value measured against the requirement. */
export function CheckTable({ application, assessment, product }) {
    if (!assessment || !application) return null;
    const policy = product?.policy ?? {};
    const rows = [
        {
            label: 'Savings multiplier',
            note: `Loan must stay within ${policy.savingsMultiplier ?? 'the configured'}× member savings`,
            measured: formatKes(application.requestedAmount),
            requirement: `≤ ${formatKes(assessment.maximumLoanFromSavings)}`,
            status: assessment.checks.savings,
        },
        {
            label: 'Take-home floor',
            note: 'Income retained after deductions and this instalment',
            measured: formatPercent(assessment.retainedIncomeRatio),
            requirement: `≥ ${formatPercent(policy.minimumRetainedIncomeRatio)}`,
            status: assessment.checks.affordability,
        },
        {
            label: 'Guarantor cover',
            note: `Shortfall against the requirement: ${formatKes(assessment.guarantorShortfall)}`,
            measured: formatKes(application.guarantorContribution),
            requirement: `≥ ${formatKes(assessment.requiredGuarantorCoverage)}`,
            status: assessment.checks.guarantorCoverage,
        },
    ];

    return (
        <div className="overflow-x-auto rounded-lg border border-slate-800">
            <table className="w-full text-left text-sm">
                <thead>
                    <tr className="border-b border-slate-800 text-[11px] uppercase tracking-wide text-slate-500">
                        <th scope="col" className="px-3 py-2 font-semibold">Check</th>
                        <th scope="col" className="px-3 py-2 text-right font-semibold">Measured</th>
                        <th scope="col" className="px-3 py-2 text-right font-semibold">Requirement</th>
                        <th scope="col" className="px-3 py-2 font-semibold">Result</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                    {rows.map((row) => (
                        <tr key={row.label}>
                            <td className="px-3 py-2.5">
                                <span className="text-slate-200">{row.label}</span>
                                <span className="mt-0.5 block text-xs text-slate-500">{row.note}</span>
                            </td>
                            <td className="px-3 py-2.5 text-right text-slate-300">{row.measured}</td>
                            <td className="px-3 py-2.5 text-right text-slate-400">{row.requirement}</td>
                            <td className="px-3 py-2.5">
                                <span
                                    className={`text-xs font-semibold ${
                                        row.status === 'PASS'
                                            ? 'text-emerald-300'
                                            : row.status === 'FAIL'
                                              ? 'text-rose-300'
                                              : 'text-amber-200'
                                    }`}
                                >
                                    {row.status === 'PASS' ? 'Pass' : row.status === 'FAIL' ? 'Fail' : 'Missing data'}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export function CheckRow({ label, status, detail = null }) {
    const tone =
        status === 'PASS' ? 'text-emerald-300' : status === 'FAIL' ? 'text-rose-300' : 'text-amber-200';
    const text =
        status === 'PASS' ? 'Passes' : status === 'FAIL' ? 'Fails' : 'Information missing';
    return (
        <div className="flex items-start justify-between gap-3 border-b border-slate-800 py-2.5 text-sm last:border-b-0">
            <div>
                <p className="text-slate-200">{label}</p>
                {detail && <p className="mt-0.5 text-xs text-slate-500">{detail}</p>}
            </div>
            <span className={`shrink-0 text-right font-medium ${tone}`}>{text}</span>
        </div>
    );
}

export function Empty({ children }) {
    return <p className="py-8 text-sm leading-6 text-slate-400">{children}</p>;
}

export function ErrorNote({ children }) {
    return (
        <p role="alert" className="rounded-lg border border-rose-500/30 bg-rose-950/30 px-4 py-3 text-sm text-rose-200">
            {children}
        </p>
    );
}
