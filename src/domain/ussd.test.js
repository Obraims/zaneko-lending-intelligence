import assert from 'node:assert/strict';
import test from 'node:test';
import { respond } from './ussd.js';

const applications = [
    {
        id: 'demo-recommended',
        requestedAmount: 32000,
        termMonths: 12,
        status: 'RECOMMENDED',
        createdAt: '2026-01-02T00:00:00.000Z',
        officerNote: 'Affordability and guarantor checks pass.',
        latestAssessment: {
            monthlyInstallment: 2800,
            debtServiceRatio: 0.31,
            retainedIncomeRatio: 0.69,
        },
    },
    {
        id: 'demo-information-requested',
        requestedAmount: 60000,
        termMonths: 36,
        status: 'ADDITIONAL_INFORMATION_REQUIRED',
        createdAt: '2026-01-03T00:00:00.000Z',
        officerNote: 'Please confirm the guarantor contribution and provide a recent payslip.',
        latestAssessment: null,
    },
];

const member = { firstName: 'Amina', applications };

test('dialling the code returns the main menu without ending the session', () => {
    const reply = respond({ screen: 'main' }, '', member);
    assert.match(reply.text, /Hello Amina/);
    assert.match(reply.text, /1\. Loan status/);
    assert.equal(reply.end, false);
});

test('loan status lists only the applications it is given, with their status', () => {
    const reply = respond({ screen: 'main' }, '1', member);
    assert.match(reply.text, /1\) KES 32,000 - At committee/);
    assert.match(reply.text, /2\) KES 60,000 - Needs info from you/);
});

test('choosing a listed application shows the figures from its assessment', () => {
    const list = respond({ screen: 'main' }, '1', member);
    const detail = respond(list.session, '1', member);
    assert.match(detail.text, /Status: At committee/);
    assert.match(detail.text, /Instalment: KES 2,800/);
    assert.match(detail.text, /Take-home left: 69\.0%/);
});

test('an unassessed application says the checks have not run instead of showing zero', () => {
    const list = respond({ screen: 'main' }, '1', member);
    const detail = respond(list.session, '2', member);
    assert.match(detail.text, /Policy checks: not run yet/);
    assert.doesNotMatch(detail.text, /KES 0/);
});

test('the information screen quotes the officer note only when one is waiting', () => {
    const waiting = respond({ screen: 'main' }, '3', member);
    assert.match(waiting.text, /Please confirm the guarantor contribution/);

    const clear = respond({ screen: 'main' }, '3', {
        firstName: 'Amina',
        applications: [{ ...applications[0], status: 'APPROVED' }],
    });
    assert.match(clear.text, /Nothing is waiting on you/);
});

test('the instalment screen reports the most recently created assessment', () => {
    const reply = respond({ screen: 'main' }, '2', { firstName: 'Amina', applications });
    assert.match(reply.text, /Next instalment: KES 2,800/);
    assert.match(reply.text, /Debt service ratio: 31\.0%/);
});

test('an unknown key returns to the menu with a message and keeps the session open', () => {
    const reply = respond({ screen: 'main' }, '9', member);
    assert.match(reply.text, /Invalid choice/);
    assert.equal(reply.end, false);
    assert.equal(reply.session.screen, 'main');
});

test('asking to change something over USSD ends the session instead of pretending to act', () => {
    const reply = respond({ screen: 'main' }, '4', member);
    assert.equal(reply.end, true);
    assert.match(reply.text, /cannot submit, assess or decide/);
});
