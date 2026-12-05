import { useMemo, useState } from 'react';
import AgentPipeline from './AgentPipeline';
import {
    CheckTable,
    Empty,
    ErrorNote,
    formatKes,
    formatPercent,
    Panel,
    Pill,
    Stat,
    statusLabel,
    statusTone,
    WorkflowSteps,
} from './shared';

export default function CommitteeWorkspace({ desk }) {
    const { applications, selected, selectApplication, productOf } = desk;
    const [note, setNote] = useState('');
    const assessment = selected?.latestAssessment ?? null;
    const product = selected ? productOf(selected.productId) : null;

    const ordered = useMemo(() => {
        const weight = { RECOMMENDED: 0, APPROVED: 1, REJECTED: 2 };
        return [...applications].sort((left, right) => (weight[left.status] ?? 3) - (weight[right.status] ?? 3));
    }, [applications]);

    const board = useMemo(() => {
        const recommended = applications.filter(({ status }) => status === 'RECOMMENDED');
        const decided = applications.filter(({ status }) => ['APPROVED', 'REJECTED'].includes(status));
        const ratios = recommended
            .map(({ latestAssessment }) => latestAssessment?.debtServiceRatio)
            .filter((ratio) => typeof ratio === 'number');
        return {
            awaiting: recommended.length,
            exposure: recommended.reduce((total, application) => total + application.requestedAmount, 0),
            decided: decided.length,
            averageDsr: ratios.length ? ratios.reduce((total, ratio) => total + ratio, 0) / ratios.length : null,
        };
    }, [applications]);

    const canDecide = selected?.status === 'RECOMMENDED';

    return (
        <>
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
                        Loan committee workspace
                    </p>
                    <h1 className="mt-2 text-xl font-bold text-white sm:text-2xl">Committee agenda</h1>
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
                        Only recommended applications reach this desk. Review the officer&apos;s note and the
                        evidence behind it, then record the decision. The officer who recommended a case cannot
                        decide it.
                    </p>
                </div>
                <Pill tone="violet">Decisions recorded, not disbursements</Pill>
            </div>

            <section aria-label="Committee overview" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <Stat label="Awaiting my decision" value={String(board.awaiting)} detail="Recommended by a credit officer" />
                <Stat label="Amount on the agenda" value={formatKes(board.exposure)} detail="Requested amounts, not disbursed balances" />
                <Stat label="Decided by this committee" value={String(board.decided)} detail="Approved or rejected records" />
                <Stat
                    label="Average DSR under review"
                    value={board.averageDsr === null ? 'Not available' : formatPercent(board.averageDsr)}
                    detail="Across recommended applications"
                />
            </section>

            {desk.error && <ErrorNote>{desk.error}</ErrorNote>}

            <div className="grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
                <Panel
                    title="Decision agenda"
                    subtitle="Recommended cases first"
                    bodyClassName="p-0"
                >
                    {ordered.length === 0 ? (
                        <div className="px-4 py-2"><Empty>Nothing has been submitted to committee yet.</Empty></div>
                    ) : (
                        <ul className="divide-y divide-slate-800">
                            {ordered.map((application) => (
                                <li key={application.id}>
                                    <button
                                        type="button"
                                        onClick={() => selectApplication(application.id)}
                                        aria-current={application.id === selected?.id ? 'true' : undefined}
                                        className={`w-full px-4 py-4 text-left ${application.id === selected?.id ? 'bg-violet-500/10' : 'hover:bg-slate-900/60'}`}
                                    >
                                        <span className="flex flex-wrap items-center justify-between gap-2">
                                            <span className="font-medium text-white">
                                                {productOf(application.productId)?.name ?? 'Loan application'}
                                            </span>
                                            <Pill tone={statusTone(application.status)}>
                                                {statusLabel(application.status)}
                                            </Pill>
                                        </span>
                                        <span className="mt-1 block text-sm text-slate-400">
                                            {formatKes(application.requestedAmount)} · {application.termMonths} months
                                        </span>
                                        <span className="mt-1 block font-mono text-xs text-slate-500">
                                            {application.id.slice(0, 12)}
                                        </span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </Panel>

                <div className="space-y-6">
                    {!selected ? (
                        <Panel title="Case file">
                            <Empty>Select a case from the agenda.</Empty>
                        </Panel>
                    ) : (
                        <>
                            <Panel
                                title="Case file"
                                subtitle={selected.id}
                                action={<Pill tone={statusTone(selected.status)}>{statusLabel(selected.status)}</Pill>}
                            >
                                <dl className="grid gap-x-4 gap-y-3 text-sm sm:grid-cols-2">
                                    {[
                                        ['Requested', formatKes(selected.requestedAmount)],
                                        ['Member savings', formatKes(selected.memberSavings)],
                                        ['Monthly income', formatKes(selected.monthlyIncome)],
                                        ['Existing deductions', formatKes(selected.existingDeductions)],
                                        ['Guarantor contribution', formatKes(selected.guarantorContribution)],
                                        ['Term', `${selected.termMonths} months`],
                                    ].map(([label, value]) => (
                                        <div key={label}>
                                            <dt className="text-slate-500">{label}</dt>
                                            <dd className="mt-1 text-slate-200">{value}</dd>
                                        </div>
                                    ))}
                                </dl>
                                <div className="mt-4 rounded-lg border border-slate-800 bg-slate-950 p-3">
                                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                                        Officer recommendation
                                    </p>
                                    <p className="mt-2 text-sm leading-6 text-slate-300">
                                        {selected.officerNote
                                            ? `“${selected.officerNote}”`
                                            : assessment?.explanation ?? 'No officer note is recorded on this application.'}
                                    </p>
                                </div>
                                <div className="mt-4">
                                    <WorkflowSteps status={selected.status} />
                                </div>
                            </Panel>

                            <Panel
                                title="Assessment evidence"
                                subtitle="Replayed from the recorded policy result"
                            >
                                <AgentPipeline application={selected} product={product} assessment={assessment} />
                                {assessment && (
                                    <div className="mt-4 border-t border-slate-800 pt-4">
                                        <CheckTable
                                            application={selected}
                                            assessment={assessment}
                                            product={product}
                                        />
                                        {(assessment.riskIndicators ?? []).length > 0 && (
                                            <ul className="mt-3 space-y-1 text-sm text-amber-200">
                                                {assessment.riskIndicators.map((indicator) => (
                                                    <li key={indicator}>• {indicator}</li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                )}
                            </Panel>

                            <Panel title="Committee decision" subtitle="The maker-checker rule is enforced on the server">
                                {canDecide ? (
                                    <div className="space-y-3">
                                        <label className="block text-sm text-slate-300">
                                            Reason for the decision
                                            <textarea
                                                value={note}
                                                onChange={(event) => setNote(event.target.value)}
                                                maxLength={2000}
                                                rows={3}
                                                placeholder="Record the committee's reasoning for the minutes."
                                                className="mt-2 w-full rounded-lg border border-slate-700 bg-[#020810] px-3 py-2.5 text-white"
                                            />
                                        </label>
                                        <div className="flex flex-wrap gap-3">
                                            <button
                                                type="button"
                                                disabled={desk.submitting || !note.trim()}
                                                onClick={async () => {
                                                    const done = await desk.recordDecision(selected.id, 'APPROVED', note.trim());
                                                    if (done) setNote('');
                                                }}
                                                className="rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-bold text-slate-950 disabled:opacity-50"
                                            >
                                                Record approval
                                            </button>
                                            <button
                                                type="button"
                                                disabled={desk.submitting || !note.trim()}
                                                onClick={async () => {
                                                    const done = await desk.recordDecision(selected.id, 'REJECTED', note.trim());
                                                    if (done) setNote('');
                                                }}
                                                className="rounded-lg border border-rose-500/40 px-4 py-2.5 text-sm font-semibold text-rose-200 disabled:opacity-50"
                                            >
                                                Record rejection
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <p className="text-sm leading-6 text-slate-400">
                                        This case is {statusLabel(selected.status).toLowerCase()}; it is not on the
                                        agenda for a decision.
                                    </p>
                                )}
                            </Panel>

                            <Panel title="Committee record">
                                {desk.historyError ? (
                                    <ErrorNote>{desk.historyError}</ErrorNote>
                                ) : desk.history.length === 0 ? (
                                    <Empty>No events recorded yet.</Empty>
                                ) : (
                                    <ol className="space-y-3">
                                        {desk.history.map((entry) => (
                                            <li key={entry.id} className="border-l-2 border-violet-500/40 pl-3">
                                                <p className="text-sm font-medium text-slate-200">
                                                    {entry.action.replaceAll('_', ' ')}
                                                </p>
                                                <p className="mt-1 text-xs text-slate-500">
                                                    {new Date(entry.createdAt).toLocaleString()}
                                                </p>
                                                {entry.note && (
                                                    <p className="mt-1 text-sm leading-5 text-slate-400">{entry.note}</p>
                                                )}
                                            </li>
                                        ))}
                                    </ol>
                                )}
                            </Panel>
                        </>
                    )}
                </div>
            </div>
        </>
    );
}
