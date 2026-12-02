import assert from 'node:assert/strict';
import test from 'node:test';
import { summarizeApplications } from './workflowSummary.js';
test('summarizes only the supplied role-visible application records', () => {
    const summary = summarizeApplications([
        {
            requestedAmount: 120_000,
            status: 'UNDER_REVIEW',
            latestAssessment: { debtServiceRatio: 0.25 },
        },
        {
            requestedAmount: 80_000,
            status: 'RECOMMENDED',
            latestAssessment: { debtServiceRatio: 0.35 },
        },
        {
            requestedAmount: 50_000,
            status: 'SUBMITTED',
            latestAssessment: null,
        },
    ]);
    assert.deepEqual(summary, {
        applicationCount: 3,
        requestedAmountTotal: 250_000,
        pendingCommitteeCount: 1,
        averageAssessedDsr: 0.3,
        assessedApplicationCount: 2,
    });
});
test('reports DSR as unavailable when no visible record has a valid assessment', () => {
    const summary = summarizeApplications([
        {
            requestedAmount: 40_000,
            status: 'SUBMITTED',
            latestAssessment: { debtServiceRatio: null },
        },
    ]);
    assert.equal(summary.averageAssessedDsr, null);
    assert.equal(summary.assessedApplicationCount, 0);
});
test('does not present an incomplete requested-amount total as zero', () => {
    const summary = summarizeApplications([
        {
            status: 'SUBMITTED',
            latestAssessment: null,
        },
    ]);
    assert.equal(summary.requestedAmountTotal, null);
});
