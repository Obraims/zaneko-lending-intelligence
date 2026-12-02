import assert from 'node:assert/strict';
import test from 'node:test';
import { summarizeApplications, summarizeCompliance } from './workflowSummary.js';
test('counts policy-check outcomes without treating missing data as a pass', () => {
    const summary = summarizeCompliance([
        {
            status: 'RECOMMENDED',
            latestAssessment: {
                checks: { savings: 'PASS', affordability: 'FAIL', guarantorCoverage: 'MISSING' },
            },
        },
        {
            status: 'ADDITIONAL_INFORMATION_REQUIRED',
            latestAssessment: { checks: { savings: 'PASS', affordability: 'PASS', guarantorCoverage: 'PASS' } },
        },
        { status: 'SUBMITTED', latestAssessment: null },
        { status: 'APPROVED', latestAssessment: null },
    ]);
    assert.deepEqual(summary, {
        applicationCount: 4,
        assessedApplicationCount: 2,
        checkPassCount: 4,
        checkFailCount: 1,
        checkMissingCount: 1,
        awaitingDecisionCount: 1,
        decidedCount: 1,
        informationRequestCount: 1,
    });
});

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
