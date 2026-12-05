import assert from 'node:assert/strict';
import { once } from 'node:events';
import express from 'express';
import test from 'node:test';
import { createLegacyServiceRouter, } from './legacyServiceRoutes';
import { createWorkflowRouter, InvalidAuthTokenError, workflowErrorHandler, } from './workflowRoutes';
const identities = {
    member: { uid: 'member-1', role: 'MEMBER', saccoId: 'demo-sacco' },
    officer: { uid: 'officer-1', role: 'CREDIT_OFFICER', saccoId: 'demo-sacco' },
    demo: { uid: 'demo-viewer', role: 'DEMO_VIEWER', saccoId: 'demo-sacco' },
};
const store = {
    createApplication: async () => undefined,
    getApplication: async () => null,
    listApplications: async () => [],
    saveAssessment: async () => { throw new Error('No test assessment should be saved.'); },
    transition: async () => { throw new Error('No test transition should be saved.'); },
    getHistory: async () => [],
    getMemberProfile: async () => null,
    saveMemberProfile: async () => undefined,
};
async function withApi(callback) {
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
    }));
    app.use('/api', createLegacyServiceRouter(async (token) => {
        const identity = identities[token];
        if (!identity)
            throw new InvalidAuthTokenError();
        return identity;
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
test('legacy service routes require Firebase identity and enforce officer permissions', async () => {
    await withApi(async (request) => {
        assert.equal((await request('/api/gateway-status')).status, 401);
        assert.equal((await request('/api/gateway-status', 'invalid')).status, 401);
        assert.equal((await request('/api/gateway-status', 'member')).status, 200);
        assert.equal((await request('/api/underwrite-agent', 'member', 'POST', {})).status, 403);
    });
});
test('underwriting endpoint returns deterministic calculations and rejects invalid figures', async () => {
    const previousGeminiKey = process.env.GEMINI_API_KEY;
    process.env.GEMINI_API_KEY = '';
    try {
        await withApi(async (request) => {
            const body = {
                name: 'Synthetic Applicant',
                requestedAmount: 240_000,
                memberDeposits: 100_000,
                basicSalary: 100_000,
                existingDeductions: 20_000,
                guarantors: [{ availableDeposits: 140_000 }],
                maxMultiplier: 3,
            };
            const response = await request('/api/underwrite-agent', 'officer', 'POST', body);
            assert.equal(response.status, 200);
            const result = await response.json();
            assert.equal(result.complianceOk, true);
            assert.equal(result.multiplier, 2.4);
            assert.ok(result.takeHomePct > 33.33);
            assert.match(result.creditMemo, /eligible for human review/i);
            assert.equal(result.memoSource, 'DETERMINISTIC');
            const invalid = await request('/api/underwrite-agent', 'officer', 'POST', {
                ...body,
                requestedAmount: -1,
            });
            assert.equal(invalid.status, 400);
            const demoPreview = await request('/api/underwrite-agent', 'demo', 'POST', body);
            assert.equal(demoPreview.status, 200);
        });
    }
    finally {
        if (previousGeminiKey === undefined)
            delete process.env.GEMINI_API_KEY;
        else
            process.env.GEMINI_API_KEY = previousGeminiKey;
    }
});
test('public demo booking clearly reports unconfigured email delivery', async () => {
    const previousSmtpUser = process.env.SMTP_USER;
    const previousSmtpPass = process.env.SMTP_PASS;
    delete process.env.SMTP_USER;
    delete process.env.SMTP_PASS;
    try {
        await withApi(async (request) => {
            const response = await request('/api/book-call', undefined, 'POST', {
                name: 'Public Visitor',
                email: 'visitor@example.test',
                bank: 'Example SACCO',
            });
            assert.equal(response.status, 503);
            assert.match((await response.json()).error, /SMTP is not configured/);
        });
    }
    finally {
        if (previousSmtpUser === undefined)
            delete process.env.SMTP_USER;
        else
            process.env.SMTP_USER = previousSmtpUser;
        if (previousSmtpPass === undefined)
            delete process.env.SMTP_PASS;
        else
            process.env.SMTP_PASS = previousSmtpPass;
    }
});
test('chat endpoint reports missing Gemini configuration instead of fabricating an AI response', async () => {
    const previousGeminiKey = process.env.GEMINI_API_KEY;
    process.env.GEMINI_API_KEY = '';
    try {
        await withApi(async (request) => {
            const response = await request('/api/chat', 'member', 'POST', {
                messages: [{ role: 'user', content: 'How does the workflow operate?' }],
            });
            assert.equal(response.status, 503);
            assert.match((await response.json()).error, /GEMINI_API_KEY/);
        });
    }
    finally {
        if (previousGeminiKey === undefined)
            delete process.env.GEMINI_API_KEY;
        else
            process.env.GEMINI_API_KEY = previousGeminiKey;
    }
});
