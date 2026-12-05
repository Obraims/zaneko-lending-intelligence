import { useMemo, useRef, useState } from 'react';
import {
    CheckRow,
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
import MemberProfile from './MemberProfile';

const NEXT_STEP = {
    SUBMITTED: 'A credit officer will review your application and run the policy checks.',
    UNDER_REVIEW: 'The policy checks have been run and a credit officer is preparing a recommendation.',
    ADDITIONAL_INFORMATION_REQUIRED:
        'The SACCO needs more information from you before the review can continue.',
    RECOMMENDED: 'The credit officer recommended your application. The loan committee will now decide.',
    APPROVED: 'The loan committee approved your application.',
    REJECTED: 'The loan committee did not approve your application. The note in the file gives the reason.',
};

export default function MemberWorkspace({ desk }) {
    const { applications, selected, selectApplication, productOf, form, updateForm, submitApplication } = desk;
    const [showForm, setShowForm] = useState(applications.length === 0);
    const [reply, setReply] = useState('');
    const fileRef = useRef(null);
    const assessment = selected?.latestAssessment ?? null;
    const product = selected ? productOf(selected.productId) : null;
    const preview = desk.preview;

    const counts = useMemo(
        () => ({
            open: applications.filter(({ status }) =>
                ['SUBMITTED', 'UNDER_REVIEW', 'RECOMMENDED', 'ADDITIONAL_INFORMATION_REQUIRED'].includes(status),
            ).length,
            needsMe: applications.filter(({ status }) => status === 'ADDITIONAL_INFORMATION_REQUIRED').length,
        }),
        [applications],
    );

    const needsReply =
        applications.find(({ status }) => status === 'ADDITIONAL_INFORMATION_REQUIRED') ?? null;
    const spotlight = needsReply ?? applications[0] ?? null;

    const reviewSpotlight = () => {
        desk.selectApplication(spotlight.id);
        fileRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
    };

    return (
        <>
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
                        Member workspace
                    </p>
                    <h1 className="mt-2 text-xl font-bold text-white sm:text-2xl">My loan application</h1>
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
                        You see only your own applications here. The policy numbers below are the same
                        deterministic checks the credit officer runs on your file.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={() => setShowForm((open) => !open)}
                    className="rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-emerald-400"
                >
                    {showForm ? 'Hide application form' : 'Start a loan application'}
                </button>
            </div>

            <section aria-label="My loan overview" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <Stat
                    label="Amount I requested"
                    value={selected ? formatKes(selected.requestedAmount) : 'No application'}
                    detail={product?.name ?? 'Nothing submitted yet'}
                />
                <Stat
                    label="Where it stands"
                    value={selected ? statusLabel(selected.status) : 'Not started'}
                    detail={
                        counts.needsMe > 0
                            ? 'The credit officer is waiting on information from you'
                            : `${counts.open} open application${counts.open === 1 ? '' : 's'}`
                    }
                />
                <Stat
                    label="My estimated instalment"
                    value={assessment ? formatKes(assessment.monthlyInstallment) : 'Not assessed yet'}
                    detail={selected ? `${selected.termMonths}-month term` : '—'}
                />
                <Stat
                    label="My debt-service ratio"
                    value={assessment ? formatPercent(assessment.debtServiceRatio) : 'Not assessed yet'}
                    detail="Share of income going to deductions and this instalment"
                />
            </section>

            {desk.error && <ErrorNote>{desk.error}</ErrorNote>}

            <MemberProfile desk={desk} />

            {spotlight && (
                <section
                    aria-labelledby="spotlight-title"
                    className="rounded-xl border border-slate-800 bg-[#08162a] p-4 sm:p-5"
                >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
                                {needsReply ? 'Action needed' : 'Latest application'}
                            </p>
                            <h2 id="spotlight-title" className="mt-2 text-lg font-semibold text-white">
                                {productOf(spotlight.productId)?.name ?? 'Loan application'} ·{' '}
                                {formatKes(spotlight.requestedAmount)}
                            </h2>
                            <p className="mt-1 text-sm text-slate-400">
                                {spotlight.termMonths} months · submitted{' '}
                                {new Date(spotlight.createdAt).toLocaleDateString()}
                            </p>
                        </div>
                        <Pill tone={statusTone(spotlight.status)}>{statusLabel(spotlight.status)}</Pill>
                    </div>
                    <div className="mt-5">
                        <WorkflowSteps status={spotlight.status} />
                    </div>
                    <p className="mt-4 text-sm leading-6 text-slate-300">{NEXT_STEP[spotlight.status]}</p>
                    <button
                        type="button"
                        onClick={reviewSpotlight}
                        className="mt-4 rounded-lg border border-emerald-500/40 px-3 py-2 text-sm font-semibold text-emerald-200 hover:bg-emerald-500/10"
                    >
                        {needsReply ? 'Reply to the SACCO' : 'Open the file'}
                    </button>
                </section>
            )}

            {showForm && (
                <Panel
                    title="New application"
                    subtitle="Demo products use illustrative policy values; nothing is saved or disbursed."
                >
                    <form onSubmit={submitApplication} className="grid gap-4 sm:grid-cols-2">
                        <label className="text-sm text-slate-300 sm:col-span-2">
                            Loan type
                            <select
                                value={form.productId}
                                onChange={(event) => {
                                    const next = desk.productOf(event.target.value);
                                    desk.selectProduct(event.target.value, next?.termOptions[0]);
                                }}
                                className="mt-2 w-full rounded-lg border border-slate-700 bg-[#020810] px-3 py-2.5 text-white"
                            >
                                {desk.products.map((item) => (
                                    <option key={item.id} value={item.id}>
                                        {item.name}
                                    </option>
                                ))}
                            </select>
                        </label>
                        {[
                            ['requestedAmount', 'Requested amount (KES)'],
                            ['memberSavings', 'My savings (KES)'],
                            ['monthlyIncome', 'Gross monthly income (KES)'],
                            ['existingDeductions', 'Existing monthly deductions (KES)'],
                            ['guarantorContribution', 'Guarantor contribution (KES)'],
                        ].map(([key, label]) => (
                            <label key={key} className="text-sm text-slate-300">
                                {label}
                                <input
                                    type="number"
                                    min="0"
                                    step="1"
                                    value={form[key]}
                                    onChange={(event) => updateForm(key, event.target.value)}
                                    required
                                    className="mt-2 w-full rounded-lg border border-slate-700 bg-[#020810] px-3 py-2.5 text-white"
                                />
                            </label>
                        ))}
                        <label className="text-sm text-slate-300">
                            Repayment term (months)
                            <select
                                value={form.termMonths}
                                onChange={(event) => updateForm('termMonths', event.target.value)}
                                className="mt-2 w-full rounded-lg border border-slate-700 bg-[#020810] px-3 py-2.5 text-white"
                            >
                                {(product?.termOptions ?? desk.products[0]?.termOptions ?? []).map((term) => (
                                    <option key={term} value={term}>
                                        {term} months
                                    </option>
                                ))}
                            </select>
                        </label>
                        <label className="text-sm text-slate-300 sm:col-span-2">
                            Note for the credit officer (optional)
                            <textarea
                                value={form.memberMessage}
                                maxLength={1000}
                                onChange={(event) => updateForm('memberMessage', event.target.value)}
                                rows={3}
                                className="mt-2 w-full rounded-lg border border-slate-700 bg-[#020810] px-3 py-2.5 text-white"
                            />
                        </label>
                        {preview?.error && <div className="sm:col-span-2"><ErrorNote>{preview.error}</ErrorNote></div>}
                        {preview?.assessment && (
                            <div className="rounded-lg border border-emerald-500/20 bg-emerald-950/10 p-4 text-sm sm:col-span-2">
                                <p className="font-semibold text-emerald-200">
                                    Live pre-check while you type — not an approval
                                </p>
                                <div className="mt-3 grid gap-2 text-slate-300 sm:grid-cols-3">
                                    <p>Maximum from savings: {formatKes(preview.assessment.maximumLoanFromSavings)}</p>
                                    <p>Estimated instalment: {formatKes(preview.assessment.monthlyInstallment)}</p>
                                    <p>Debt-service ratio: {formatPercent(preview.assessment.debtServiceRatio)}</p>
                                </div>
                                <p className="mt-2 text-slate-400">{preview.assessment.explanation}</p>
                            </div>
                        )}
                        <button
                            type="submit"
                            disabled={desk.submitting || !preview?.assessment}
                            className="rounded-lg bg-emerald-500 px-4 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50 sm:col-span-2"
                        >
                            {desk.submitting ? 'Submitting…' : 'Submit application'}
                        </button>
                    </form>
                </Panel>
            )}

            <div className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
                <Panel
                    title="My applications"
                    subtitle={`${applications.length} record${applications.length === 1 ? '' : 's'} visible to me`}
                    bodyClassName="p-0"
                >
                    {applications.length === 0 ? (
                        <div className="px-4 py-2"><Empty>You have not submitted an application yet.</Empty></div>
                    ) : (
                        <ul className="divide-y divide-slate-800">
                            {applications.map((application) => (
                                <li key={application.id}>
                                    <button
                                        type="button"
                                        onClick={() => selectApplication(application.id)}
                                        aria-current={application.id === selected?.id ? 'true' : undefined}
                                        className={`w-full px-4 py-4 text-left ${application.id === selected?.id ? 'bg-emerald-500/10' : 'hover:bg-slate-900/60'}`}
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
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </Panel>

                <div ref={fileRef} className="scroll-mt-6">
                <Panel title="My application file" subtitle={selected ? selected.id : 'Nothing selected'}>
                    {!selected ? (
                        <Empty>Submit an application to see its status, policy checks and history.</Empty>
                    ) : (
                        <div className="space-y-5">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <p className="text-lg font-semibold text-white">
                                    {product?.name ?? 'Loan application'}
                                </p>
                                <Pill tone={statusTone(selected.status)}>{statusLabel(selected.status)}</Pill>
                            </div>
                            <WorkflowSteps status={selected.status} />

                            {selected.status === 'ADDITIONAL_INFORMATION_REQUIRED' && (
                                <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-4">
                                    <p className="text-sm font-semibold text-amber-200">The officer needs more from you</p>
                                    <textarea
                                        value={reply}
                                        onChange={(event) => setReply(event.target.value)}
                                        maxLength={2000}
                                        rows={3}
                                        placeholder="Confirm the guarantor contribution and attach or describe the evidence requested."
                                        className="mt-2 w-full rounded-lg border border-slate-700 bg-[#020810] px-3 py-2.5 text-sm text-white"
                                    />
                                    <button
                                        type="button"
                                        disabled={desk.submitting || !reply.trim()}
                                        onClick={async () => {
                                            const sent = await desk.respondToRequest(selected.id, reply.trim());
                                            if (sent) setReply('');
                                        }}
                                        className="mt-3 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-bold text-slate-950 disabled:opacity-50"
                                    >
                                        Send information
                                    </button>
                                </div>
                            )}

                            <div className="border-t border-slate-800 pt-4">
                                <h3 className="font-semibold text-white">What the policy checks say</h3>
                                {!assessment ? (
                                    <p className="mt-2 text-sm leading-6 text-slate-400">
                                        The credit officer has not run the policy checks on this application yet.
                                    </p>
                                ) : (
                                    <>
                                        <div className="mt-2">
                                            <CheckRow
                                                label="Savings multiplier"
                                                status={assessment.checks.savings}
                                                detail={`Up to ${formatKes(assessment.maximumLoanFromSavings)} against ${formatKes(selected.memberSavings)} savings`}
                                            />
                                            <CheckRow
                                                label="Affordability"
                                                status={assessment.checks.affordability}
                                                detail={`${formatPercent(assessment.retainedIncomeRatio)} of income retained after repayment`}
                                            />
                                            <CheckRow
                                                label="Guarantor coverage"
                                                status={assessment.checks.guarantorCoverage}
                                                detail={`${formatKes(assessment.requiredGuarantorCoverage)} required · ${formatKes(selected.guarantorContribution)} offered`}
                                            />
                                        </div>
                                        <p className="mt-3 text-sm leading-6 text-slate-300">{assessment.explanation}</p>
                                    </>
                                )}
                            </div>

                            <div className="border-t border-slate-800 pt-4">
                                <h3 className="font-semibold text-white">What has happened so far</h3>
                                {desk.historyError ? (
                                    <ErrorNote>{desk.historyError}</ErrorNote>
                                ) : desk.history.length === 0 ? (
                                    <Empty>No events recorded yet.</Empty>
                                ) : (
                                    <ol className="mt-3 space-y-3">
                                        {desk.history.map((entry) => (
                                            <li key={entry.id} className="border-l-2 border-emerald-500/40 pl-3">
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
                            </div>
                        </div>
                    )}
                </Panel>
                </div>
            </div>
        </>
    );
}
