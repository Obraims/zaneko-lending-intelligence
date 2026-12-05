import assert from 'node:assert/strict';
import { once } from 'node:events';
import express from 'express';
import test from 'node:test';
import { createWorkflowRouter, InvalidAuthTokenError, workflowErrorHandler, } from './workflowRoutes';
class MemoryStore {
    applications = new Map();
    history = new Map();
    memberProfiles = new Map();
    async createApplication(application) {
        this.applications.set(application.id, application);
        this.history.set(application.id, [{
                id: 'initial',
                applicationId: application.id,
                actorUid: application.memberUid,
                action: 'APPLICATION_SUBMITTED',
                fromStatus: null,
                toStatus: 'SUBMITTED',
                note: application.memberMessage,
                createdAt: application.createdAt,
            }]);
    }
    async getApplication(id) {
        return this.applications.get(id) || null;
    }
    async listApplications(saccoId) {
        return [...this.applications.values()].filter((application) => application.saccoId === saccoId);
    }
    async saveAssessment(id, assessment, actorUid) {
        const application = this.applications.get(id);
        if (!application || !assessment)
            throw new Error('Application or assessment missing.');
        if (!['SUBMITTED', 'UNDER_REVIEW'].includes(application.status)) {
            throw Object.assign(new Error('Invalid transition.'), { statusCode: 409 });
        }
        const updated = { ...application, status: 'UNDER_REVIEW', latestAssessment: assessment };
        this.applications.set(id, updated);
        this.addHistory(id, actorUid, 'UNDERWRITING_ASSESSMENT_RECORDED', application.status, updated.status, assessment.explanation);
        return updated;
    }
    async transition(id, expectedStatuses, status, actorUid, note) {
        const application = this.applications.get(id);
        if (!application || !expectedStatuses.includes(application.status)) {
            throw Object.assign(new Error('Invalid transition.'), { statusCode: 409 });
        }
        const updated = {
            ...application,
            status,
            ...(status === 'RECOMMENDED'
                ? { recommendedByUid: actorUid }
                : status === 'SUBMITTED'
                    ? { recommendedByUid: null }
                    : {}),
            ...(actorUid === application.memberUid
                ? { memberMessage: `${application.memberMessage}\n\nAdditional information: ${note}`.trim() }
                : { officerNote: note }),
        };
        this.applications.set(id, updated);
        this.addHistory(id, actorUid, 'STATUS_CHANGED', application.status, status, note);
        return updated;
    }
    async getHistory(id) {
        return this.history.get(id) || [];
    }
    async getMemberProfile(uid) {
        return this.memberProfiles.get(uid) || null;
    }
    async saveMemberProfile(profile) {
        this.memberProfiles.set(profile.uid, profile);
    }
    addHistory(id, actorUid, action, fromStatus, toStatus, note) {
        const record = {
            id: `history-${(this.history.get(id) || []).length}`,
            applicationId: id,
            actorUid,
            action,
            fromStatus,
            toStatus,
            note,
            createdAt: new Date().toISOString(),
        };
        this.history.set(id, [...(this.history.get(id) || []), record]);
    }
}
const identities = {
    memberA: { uid: 'member-a', role: 'MEMBER', saccoId: 'demo-sacco' },
    memberB: { uid: 'member-b', role: 'MEMBER', saccoId: 'demo-sacco' },
    officer: { uid: 'officer-1', role: 'CREDIT_OFFICER', saccoId: 'demo-sacco' },
    committee: { uid: 'committee-1', role: 'LOAN_COMMITTEE', saccoId: 'demo-sacco' },
    admin: { uid: 'admin-1', role: 'SACCO_ADMIN', saccoId: 'demo-sacco' },
    demo: { uid: 'demo-viewer', role: 'DEMO_VIEWER', saccoId: 'demo-sacco' },
    newMember: { uid: 'new-member' },
    otherSacco: { uid: 'officer-2', role: 'CREDIT_OFFICER', saccoId: 'other-sacco' },
};
const applicationBody = {
    productId: 'development',
    requestedAmount: 240_000,
    memberSavings: 100_000,
    monthlyIncome: 100_000,
    existingDeductions: 20_000,
    guarantorContribution: 140_000,
    termMonths: 36,
    memberMessage: 'Synthetic demonstration application.',
};
async function withApi(callback) {
    const store = new MemoryStore();
    const app = express();
    app.use(express.json());
    app.use('/api', createWorkflowRouter({
        verifyIdToken: async (token) => {
            const identity = identities[token];
            if (!identity)
                throw new InvalidAuthTokenError();
            return identity;
        },
        ensureMemberRole: async () => undefined,
        store,
        explainAssessment: async (assessment) => assessment.explanation,
    }));
    app.use(workflowErrorHandler);
    const server = app.listen(0);
    await once(server, 'listening');
    const address = server.address();
    if (!address || typeof address === 'string')
        throw new Error('Test server did not bind a TCP port.');
    const origin = `http://127.0.0.1:${address.port}`;
    const request = async (path, token, method = 'GET', body) => {
        /** @type {Record<string, string>} */
        const headers = {};
        if (token)
            headers.Authorization = `Bearer ${token}`;
        if (body !== undefined)
            headers['Content-Type'] = 'application/json';
        return fetch(`${origin}${path}`, {
            method,
            headers,
            ...(body === undefined ? {} : { body: JSON.stringify(body) }),
        });
    };
    try {
        await callback(request);
    }
    finally {
        server.close();
        await once(server, 'close');
    }
}
test('requires a verified ID token and protects officer operations by role', async () => {
    await withApi(async (request) => {
        assert.equal((await request('/api/applications')).status, 401);
        assert.equal((await request('/api/applications', 'memberA')).status, 200);
        assert.equal((await request('/api/applications', 'not-a-token')).status, 401);
        assert.equal((await request('/api/applications/any/assess', 'memberA', 'POST')).status, 403);
        assert.equal((await request('/api/applications', 'admin', 'POST', applicationBody)).status, 403);
        assert.equal((await request('/api/auth/ensure-member-role', 'admin', 'POST')).status, 403);
        assert.equal((await request('/api/auth/ensure-member-role', 'newMember', 'POST')).status, 200);
    });
});
test('demo viewer can read the sandbox queue but cannot mutate applications', async () => {
    await withApi(async (request) => {
        const created = await request('/api/applications', 'memberA', 'POST', applicationBody);
        const { application } = await created.json();
        assert.equal((await request('/api/session', 'demo')).status, 200);
        assert.equal((await request('/api/applications', 'demo')).status, 200);
        assert.equal((await request(`/api/applications/${application.id}/history`, 'demo')).status, 200);
        assert.equal((await request('/api/applications', 'demo', 'POST', applicationBody)).status, 403);
        assert.equal((await request(`/api/applications/${application.id}/assess`, 'demo', 'POST')).status, 403);
        assert.equal((await request(`/api/applications/${application.id}/decision`, 'demo', 'POST', {
            decision: 'APPROVED',
            note: 'Must not be accepted for a demo role.',
        })).status, 403);
    });
});
test('member submission validates input and members only see their own records', async () => {
    await withApi(async (request) => {
        const invalid = await request('/api/applications', 'memberA', 'POST', {
            ...applicationBody,
            requestedAmount: -50,
        });
        assert.equal(invalid.status, 400);
        const created = await request('/api/applications', 'memberA', 'POST', applicationBody);
        assert.equal(created.status, 201);
        const { application } = await created.json();
        assert.equal(application.status, 'SUBMITTED');
        assert.equal(application.memberUid, 'member-a');
        const ownList = await request('/api/applications', 'memberA');
        assert.equal((await ownList.json()).applications.length, 1);
        const otherList = await request('/api/applications', 'memberB');
        assert.equal((await otherList.json()).applications.length, 0);
        assert.equal((await request(`/api/applications/${application.id}`, 'memberB')).status, 404);
    });
});
test('member profile onboarding is authenticated, validates answers, and uses token identity', async () => {
    await withApi(async (request) => {
        assert.equal((await request('/api/member-profile', 'officer')).status, 403);
        assert.equal((await request('/api/member-profile')).status, 401);
        const incomplete = await request('/api/member-profile', 'memberA', 'POST', {
            fullName: 'Member One',
            phoneNumber: '+254712345678',
            membershipConfirmed: false,
        });
        assert.equal(incomplete.status, 400);
        const invalidPhone = await request('/api/member-profile', 'memberA', 'POST', {
            fullName: 'Member One',
            phoneNumber: '0712345678',
            membershipConfirmed: true,
        });
        assert.equal(invalidPhone.status, 400);
        const saved = await request('/api/member-profile', 'memberA', 'POST', {
            uid: 'attacker-uid',
            saccoId: 'other-sacco',
            fullName: ' Member One ',
            phoneNumber: '+254 712-345-678',
            membershipConfirmed: true,
        });
        assert.equal(saved.status, 201);
        const { profile } = await saved.json();
        assert.equal(profile.uid, 'member-a');
        assert.equal(profile.saccoId, 'demo-sacco');
        assert.equal(profile.fullName, 'Member One');
        assert.equal(profile.phoneNumber, '+254712345678');
        assert.equal(profile.phoneNumberVerified, false);
        const ownProfile = await request('/api/member-profile', 'memberA');
        assert.deepEqual((await ownProfile.json()).profile, profile);
        const otherMemberProfile = await request('/api/member-profile', 'memberB');
        assert.equal(otherMemberProfile.status, 200);
        assert.equal((await otherMemberProfile.json()).profile, null);
    });
});
test('officer assessment and recommendation connect to committee decision with history', async () => {
    await withApi(async (request) => {
        const created = await request('/api/applications', 'memberA', 'POST', applicationBody);
        const { application } = await created.json();
        const assessmentResponse = await request(`/api/applications/${application.id}/assess`, 'officer', 'POST');
        assert.equal(assessmentResponse.status, 200);
        const assessed = await assessmentResponse.json();
        assert.equal(assessed.application.status, 'UNDER_REVIEW');
        assert.equal(assessed.application.latestAssessment?.recommendation, 'ELIGIBLE_FOR_FURTHER_REVIEW');
        const officerDecision = await request(`/api/applications/${application.id}/decision`, 'officer', 'POST', { decision: 'APPROVED', note: 'Not permitted for credit officers.' });
        assert.equal(officerDecision.status, 403);
        const recommended = await request(`/api/applications/${application.id}/recommendation`, 'officer', 'POST', { action: 'RECOMMEND', note: 'Forward to committee for review.' });
        assert.equal(recommended.status, 200);
        assert.equal((await recommended.json()).application.status, 'RECOMMENDED');
        const decided = await request(`/api/applications/${application.id}/decision`, 'committee', 'POST', { decision: 'APPROVED', note: 'Approved by demo committee.' });
        assert.equal(decided.status, 200);
        assert.equal((await decided.json()).application.status, 'APPROVED');
        const historyResponse = await request(`/api/applications/${application.id}/history`, 'memberA');
        const history = (await historyResponse.json()).history;
        assert.deepEqual(history.map((item) => item.toStatus), [
            'SUBMITTED',
            'UNDER_REVIEW',
            'RECOMMENDED',
            'APPROVED',
        ]);
    });
});
test('prevents an administrator from deciding an application they recommended', async () => {
    await withApi(async (request) => {
        const created = await request('/api/applications', 'memberA', 'POST', applicationBody);
        const { application } = await created.json();
        assert.equal((await request(`/api/applications/${application.id}/assess`, 'admin', 'POST')).status, 200);
        assert.equal((await request(`/api/applications/${application.id}/recommendation`, 'admin', 'POST', { action: 'RECOMMEND', note: 'Recommend for committee consideration.' })).status, 200);
        const samePersonDecision = await request(`/api/applications/${application.id}/decision`, 'admin', 'POST', { decision: 'APPROVED', note: 'The recommender must not decide.' });
        assert.equal(samePersonDecision.status, 409);
        const committeeDecision = await request(`/api/applications/${application.id}/decision`, 'committee', 'POST', { decision: 'APPROVED', note: 'Decision recorded by a different person.' });
        assert.equal(committeeDecision.status, 200);
    });
});
test('prevents cross-SACCO access and invalid status transitions', async () => {
    await withApi(async (request) => {
        const created = await request('/api/applications', 'memberA', 'POST', applicationBody);
        const { application } = await created.json();
        assert.equal((await request(`/api/applications/${application.id}`, 'otherSacco')).status, 404);
        const decision = await request(`/api/applications/${application.id}/decision`, 'committee', 'POST', { decision: 'APPROVED', note: 'Cannot skip the recommendation stage.' });
        assert.equal(decision.status, 409);
    });
});
test('allows a member to respond only after an officer requests information', async () => {
    await withApi(async (request) => {
        const created = await request('/api/applications', 'memberA', 'POST', applicationBody);
        const { application } = await created.json();
        await request(`/api/applications/${application.id}/assess`, 'officer', 'POST');
        const requested = await request(`/api/applications/${application.id}/recommendation`, 'officer', 'POST', { action: 'REQUEST_INFORMATION', note: 'Please confirm your current monthly deductions.' });
        assert.equal(requested.status, 200);
        const unauthorized = await request(`/api/applications/${application.id}/additional-information`, 'memberB', 'POST', { note: 'A different member cannot respond.' });
        assert.equal(unauthorized.status, 404);
        const response = await request(`/api/applications/${application.id}/additional-information`, 'memberA', 'POST', { note: 'My deductions are KES 20,000 per month.' });
        assert.equal(response.status, 200);
        const { application: updated } = await response.json();
        assert.equal(updated.status, 'SUBMITTED');
        assert.match(updated.memberMessage, /KES 20,000/);
        assert.match(updated.officerNote || '', /Please confirm/);
    });
});
