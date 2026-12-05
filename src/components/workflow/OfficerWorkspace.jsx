import { useMemo, useState } from 'react';
import AgentPipeline from './AgentPipeline';
import ComplianceSummary from './ComplianceSummary';
import {
    CheckTable,
    Empty,
    ErrorNote,
    formatKes,
    Panel,
    Pill,
    statusLabel,
    statusTone,
    WorkflowSteps,
} from './shared';

const FILTERS = [
    {
        id: 'NEEDS_CHECKS',
        label: 'Needs policy checks',
        detail: 'Submitted and not yet assessed',
        match: (status) => status === 'SUBMITTED',
    },
    {
        id: 'WAITING_ON_MEMBER',
        label: 'Waiting on the member',
        detail: 'Information requested from the applicant',
        match: (status) => status === 'ADDITIONAL_INFORMATION_REQUIRED',
    },
    {
        id: 'AT_COMMITTEE',
        label: 'Already at committee',
        detail: 'Recommended and awaiting a decision',
        match: (status) => status === 'RECOMMENDED',
    },
];

function QueueFilter({ label, value, detail, active, onClick }) {
    return (
        <button
            type="button"
            aria-pressed={active}
            onClick={onClick}
            className={`rounded-xl border p-4 text-left transition-colors ${
                active
                    ? 'border-emerald-500/50 bg-emerald-500/10'
                    : 'border-slate-800 bg-[#08162a] hover:border-slate-600'
            }`}
        >
            <span className="block text-xs font-medium text-slate-400">{label}</span>
            <span className="mt-2 block text-xl font-semibold text-white">{value}</span>
            <span className="mt-1 block text-xs leading-5 text-slate-500">{detail}</span>
        </button>
    );
}

export default function OfficerWorkspace({ desk }) {
    const { applications, selected, selectApplication, productOf } = desk;
    const [note, setNote] = useState('');
    const [memo, setMemo] = useState('');
    const [filter, setFilter] = useState('ALL');
    const assessment = selected?.latestAssessment ?? null;
    const product = selected ? productOf(selected.productId) : null;

    const counts = useMemo(
        () =>
            Object.fromEntries(
                FILTERS.map((item) => [
                    item.id,
                    applications.filter(({ status }) => item.match(status)).length,
                ]),
            ),
        [applications],
    );
    const openTotal = applications.filter(({ status }) =>
        ['SUBMITTED', 'UNDER_REVIEW', 'ADDITIONAL_INFORMATION_REQUIRED', 'RECOMMENDED'].includes(status),
    ).length;
    const visible =
        filter === 'ALL'
            ? applications
            : applications.filter(({ status }) => FILTERS.find((item) => item.id === filter)?.match(status));

    const canRecommend = selected?.status === 'UNDER_REVIEW' && Boolean(assessment);

    return (
        <>
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
                        Credit officer workspace
                    </p>
                    <h1 className="mt-2 text-xl font-bold text-white sm:text-2xl">Review queue</h1>
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
                        Pick an application, run the policy stages, read what each one computed, then record a
                        recommendation. The engine advises; you decide what goes to committee.
                    </p>
                </div>
                <Pill tone="emerald">Policy engine · 6 stages</Pill>
            </div>

            <section aria-label="Filter the queue by stage" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <QueueFilter
                    label="In my queue"
                    value={openTotal}
                    detail="Everything submitted, in review, or at committee"
                    active={filter === 'ALL'}
                    onClick={() => setFilter('ALL')}
                />
                {FILTERS.map((item) => (
                    <QueueFilter
                        key={item.id}
                        label={item.label}
                        value={counts[item.id]}
                        detail={item.detail}
                        active={filter === item.id}
                        onClick={() => setFilter(filter === item.id ? 'ALL' : item.id)}
                    />
                ))}
            </section>

            {desk.error && <ErrorNote>{desk.error}</ErrorNote>}

            <ComplianceSummary applications={applications} />

            <div className="grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
                <Panel
                    title="Applicant queue"
                    subtitle={`${visible.length} of ${applications.length} record${applications.length === 1 ? '' : 's'} shown`}
                    action={
                        filter === 'ALL' ? null : (
                            <button
                                type="button"
                                onClick={() => setFilter('ALL')}
                                className="text-sm font-semibold text-emerald-300 hover:underline"
                            >
                                Show all
                            </button>
                        )
                    }
                    bodyClassName="p-0"
                >
                    {visible.length === 0 ? (
                        <div className="px-4 py-2">
                            <Empty>
                                {applications.length === 0
                                    ? 'No applications have been submitted yet.'
                                    : 'No applications are at this stage.'}
                            </Empty>
                        </div>
                    ) : (
                        <ul className="divide-y divide-slate-800">
                            {visible.map((application) => (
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
                        <Panel title="Applicant file">
                            <Empty>Select an application from the queue.</Empty>
                        </Panel>
                    ) : (
                        <>
                            <Panel
                                title="Applicant file"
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
                                <div className="mt-4">
                                    <WorkflowSteps status={selected.status} />
                                </div>
                                {selected.memberMessage && (
                                    <p className="mt-4 rounded-lg bg-slate-950 p-3 text-sm leading-6 text-slate-300">
                                        “{selected.memberMessage}”
                                    </p>
                                )}
                                {['SUBMITTED', 'UNDER_REVIEW'].includes(selected.status) && !assessment && (
                                    <button
                                        type="button"
                                        disabled={desk.submitting}
                                        onClick={() => void desk.runAssessment(selected.id)}
                                        className="mt-4 w-full rounded-lg bg-emerald-500 px-4 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400 disabled:opacity-50"
                                    >
                                        {desk.submitting ? 'Running stages…' : 'Run the policy stages'}
                                    </button>
                                )}
                            </Panel>

                            <Panel
                                title="Assessment pipeline"
                                subtitle="Each stage reports the value it computed for this application"
                            >
                                <AgentPipeline application={selected} product={product} assessment={assessment} />
                                {assessment && (
                                    <div className="mt-4 border-t border-slate-800 pt-4">
                                        <CheckTable
                                            application={selected}
                                            assessment={assessment}
                                            product={product}
                                        />
                                    </div>
                                )}
                            </Panel>

                            <Panel title="Officer action" subtitle="Every action is written to the application history">
                                {assessment && (
                                    <div className="mb-4">
                                        <button
                                            type="button"
                                            disabled={desk.submitting}
                                            onClick={async () => {
                                                const text = await desk.generateExplanation(selected.id);
                                                if (text) setMemo(text);
                                            }}
                                            className="rounded-lg border border-emerald-500/30 px-3 py-2 text-sm font-semibold text-emerald-200 hover:bg-emerald-500/10 disabled:opacity-50"
                                        >
                                            Generate plain-language memo
                                        </button>
                                        {memo && (
                                            <p className="mt-3 rounded-lg bg-slate-950 p-3 text-sm leading-6 text-slate-300">
                                                {memo}
                                            </p>
                                        )}
                                    </div>
                                )}

                                {canRecommend ? (
                                    <div className="space-y-3">
                                        <label className="block text-sm text-slate-300">
                                            Officer note
                                            <textarea
                                                value={note}
                                                onChange={(event) => setNote(event.target.value)}
                                                maxLength={2000}
                                                rows={3}
                                                placeholder="Why this should go to committee, or what evidence you still need."
                                                className="mt-2 w-full rounded-lg border border-slate-700 bg-[#020810] px-3 py-2.5 text-white"
                                            />
                                        </label>
                                        <div className="flex flex-wrap gap-3">
                                            <button
                                                type="button"
                                                disabled={desk.submitting || !note.trim()}
                                                onClick={async () => {
                                                    const done = await desk.recordRecommendation(selected.id, 'RECOMMEND', note.trim());
                                                    if (done) setNote('');
                                                }}
                                                className="rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-bold text-slate-950 disabled:opacity-50"
                                            >
                                                Recommend to committee
                                            </button>
                                            <button
                                                type="button"
                                                disabled={desk.submitting || !note.trim()}
                                                onClick={async () => {
                                                    const done = await desk.recordRecommendation(selected.id, 'REQUEST_INFORMATION', note.trim());
                                                    if (done) setNote('');
                                                }}
                                                className="rounded-lg border border-slate-600 px-4 py-2.5 text-sm font-semibold text-slate-200 disabled:opacity-50"
                                            >
                                                Request information
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <p className="text-sm leading-6 text-slate-400">
                                        {selected.status === 'SUBMITTED'
                                            ? 'Run the policy stages first. A recommendation needs a recorded assessment.'
                                            : statusLabel(selected.status) === 'Recommended to committee'
                                              ? 'This application is with the loan committee. Only a committee member can decide it.'
                                              : `No officer action is available while this application is ${statusLabel(selected.status).toLowerCase()}.`}
                                    </p>
                                )}
                            </Panel>

                            <Panel title="Application history" bodyClassName="p-4 sm:p-5">
                                {desk.historyError ? (
                                    <ErrorNote>{desk.historyError}</ErrorNote>
                                ) : desk.history.length === 0 ? (
                                    <Empty>No events recorded yet.</Empty>
                                ) : (
                                    <ol className="space-y-3">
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
                            </Panel>
                        </>
                    )}
                </div>
            </div>
        </>
    );
}
