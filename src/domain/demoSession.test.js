import assert from 'node:assert/strict';
import test from 'node:test';
import { createDemoWorkspace, DEMO_ROLES } from './demoSession.js';

const MEMBER = DEMO_ROLES.find(({ role }) => role === 'MEMBER').role;
const OFFICER = DEMO_ROLES.find(({ role }) => role === 'CREDIT_OFFICER').role;
const COMMITTEE = DEMO_ROLES.find(({ role }) => role === 'LOAN_COMMITTEE').role;

function workspaceWithRole(role) {
    const workspace = createDemoWorkspace();
    workspace.setRole(role);
    return workspace;
}

test('the demo seeds a pipeline with a recommended application for the committee', async () => {
    const workspace = workspaceWithRole(MEMBER);
    const { applications } = await workspace.request('/applications');

    assert.equal(applications.length, 3);
    assert.ok(applications.some(({ status }) => status === 'UNDER_REVIEW'));
    assert.ok(applications.some(({ status }) => status === 'RECOMMENDED'));
    assert.ok(applications.some(({ status }) => status === 'ADDITIONAL_INFORMATION_REQUIRED'));
});

test('the USSD channel reads the member records whatever role is selected', async () => {
    const workspace = workspaceWithRole(OFFICER);
    const menu = workspace.ussd({});
    assert.match(menu.text, /Hello Amina/);

    const list = workspace.ussd({ session: menu.session, input: '1' });
    assert.match(list.text, /Your applications/);
    assert.match(list.text, /At committee/);
    assert.equal(list.end, false);

    const ended = workspace.ussd({ session: menu.session, input: '4' });
    assert.equal(ended.end, true);
});

test('a member only sees their own applications', async () => {
    const workspace = workspaceWithRole(MEMBER);
    const session = await workspace.request('/session');
    const { applications } = await workspace.request('/applications');

    assert.ok(applications.every(({ memberUid }) => memberUid === session.uid));
});

test('a member submission runs the deterministic engine and starts at SUBMITTED', async () => {
    const workspace = workspaceWithRole(MEMBER);
    const { application } = await workspace.request('/applications', {
        method: 'POST',
        body: JSON.stringify({
            productId: 'development',
            requestedAmount: 50000,
            memberSavings: 30000,
            monthlyIncome: 60000,
            existingDeductions: 10000,
            guarantorContribution: 40000,
            termMonths: 24,
            memberMessage: 'Test submission.',
        }),
    });

    assert.equal(application.status, 'SUBMITTED');
    assert.equal(application.latestAssessment, null);
    assert.equal(application.memberMessage, 'Test submission.');
});

test('an officer can assess and recommend, then the committee decides', async () => {
    const workspace = workspaceWithRole(OFFICER);
    const { applications } = await workspace.request('/applications');
    const target = applications.find(({ status }) => status === 'UNDER_REVIEW');

    await workspace.request(`/applications/${target.id}/assess`, { method: 'POST' });
    const recommended = await workspace.request(`/applications/${target.id}/recommendation`, {
        method: 'POST',
        body: JSON.stringify({ action: 'RECOMMEND', note: 'Affordability checks pass.' }),
    });
    assert.equal(recommended.application.status, 'RECOMMENDED');

    workspace.setRole(COMMITTEE);
    const decided = await workspace.request(`/applications/${target.id}/decision`, {
        method: 'POST',
        body: JSON.stringify({ decision: 'APPROVED', note: 'Approved by committee.' }),
    });
    assert.equal(decided.application.status, 'APPROVED');

    const { history } = await workspace.request(`/applications/${target.id}/history`);
    const actions = history.map(({ action }) => action);
    assert.ok(actions.includes('RECOMMENDED_TO_COMMITTEE'));
    assert.ok(actions.includes('COMMITTEE_APPROVED'));
});

test('a decision requires a recorded recommendation', async () => {
    const workspace = workspaceWithRole(COMMITTEE);
    const { applications } = await workspace.request('/applications');
    const target = applications.find(({ status }) => status === 'UNDER_REVIEW');

    await assert.rejects(
        workspace.request(`/applications/${target.id}/decision`, {
            method: 'POST',
            body: JSON.stringify({ decision: 'APPROVED', note: 'Skipped review.' }),
        }),
        /officer recommendation/,
    );
});

test('a member cannot perform officer or committee actions', async () => {
    const workspace = workspaceWithRole(MEMBER);
    const { applications } = await workspace.request('/applications');
    const target = applications.find(({ status }) => status === 'UNDER_REVIEW');

    await assert.rejects(
        workspace.request(`/applications/${target.id}/assess`, { method: 'POST' }),
        /demo role cannot perform/,
    );
    await assert.rejects(
        workspace.request(`/applications/${target.id}/decision`, {
            method: 'POST',
            body: JSON.stringify({ decision: 'APPROVED', note: 'Not allowed.' }),
        }),
        /demo role cannot perform/,
    );
});

test('a member can answer an information request', async () => {
    const workspace = workspaceWithRole(MEMBER);
    const { applications } = await workspace.request('/applications');
    const target = applications.find(({ status }) => status === 'ADDITIONAL_INFORMATION_REQUIRED');

    const updated = await workspace.request(`/applications/${target.id}/additional-information`, {
        method: 'POST',
        body: JSON.stringify({ note: 'Payslip attached and guarantor confirmed.' }),
    });
    assert.equal(updated.application.status, 'SUBMITTED');
});
