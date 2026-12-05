import { useMemo } from 'react';
import { summarizeCompliance } from '../../domain/workflowSummary';
import { Panel, Stat } from './shared';

export default function ComplianceSummary({ applications }) {
    const summary = useMemo(() => summarizeCompliance(applications), [applications]);
    const checksTotal =
        summary.checkPassCount + summary.checkFailCount + summary.checkMissingCount;

    return (
        <Panel
            title="Compliance summary"
            subtitle="Computed from the applications visible to you — a view of the record, not a filing"
        >
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <Stat
                    label="Policy checks run"
                    value={`${summary.assessedApplicationCount} of ${summary.applicationCount}`}
                    detail={`${checksTotal} check result${checksTotal === 1 ? '' : 's'} on file`}
                />
                <Stat
                    label="Passed / failed / missing"
                    value={`${summary.checkPassCount} / ${summary.checkFailCount} / ${summary.checkMissingCount}`}
                    detail={
                        summary.checkMissingCount > 0
                            ? 'Missing data is recorded as missing, never assumed to pass'
                            : 'No check is waiting on missing data'
                    }
                />
                <Stat
                    label="Awaiting committee"
                    value={summary.awaitingDecisionCount}
                    detail={`${summary.decidedCount} decision${summary.decidedCount === 1 ? '' : 's'} recorded`}
                />
                <Stat
                    label="Information requests"
                    value={summary.informationRequestCount}
                    detail="Applications held for member evidence"
                />
            </div>

            <ul className="mt-4 space-y-2 border-t border-slate-800 pt-4 text-sm leading-6 text-slate-400">
                <li>
                    <span className="font-semibold text-slate-200">Maker-checker:</span> the server rejects a
                    committee decision recorded by the officer who made the recommendation.
                </li>
                <li>
                    <span className="font-semibold text-slate-200">Audit trail:</span> every submission,
                    assessment, recommendation and decision appends a history record with the actor and time.
                </li>
                <li>
                    <span className="font-semibold text-slate-200">Scope:</span> each role only receives
                    records for its own SACCO, and a member only receives their own applications.
                </li>
            </ul>
        </Panel>
    );
}
