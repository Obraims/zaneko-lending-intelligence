import { randomUUID } from 'node:crypto';
import express from 'express';
import { getLoanProduct, LOAN_PRODUCTS } from '../domain/products.js';
import { assessUnderwriting, UnderwritingInputError, } from '../domain/underwriting.js';
export class InvalidAuthTokenError extends Error {
}
function asyncHandler(handler) {
    return (req, res, next) => {
        void handler(req, res, next).catch(next);
    };
}
function identityFrom(response) {
    return response.locals.identity;
}
function hasRole(identity, role) {
    return identity.role === role;
}
function requireRoles(...roles) {
    return (_request, response, next) => {
        const identity = identityFrom(response);
        if (!identity.role || !roles.some((role) => hasRole(identity, role))) {
            response.status(403).json({ error: 'Your assigned role cannot perform this action.' });
            return;
        }
        if (!identity.saccoId) {
            response.status(403).json({ error: 'Your account is not assigned to a SACCO.' });
            return;
        }
        next();
    };
}
function isRecord(value) {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}
function readApplicationInput(body) {
    if (!isRecord(body))
        throw new UnderwritingInputError('A JSON application body is required.');
    const { productId, memberMessage = '' } = body;
    if (typeof productId !== 'string' || !getLoanProduct(productId)) {
        throw new UnderwritingInputError('Choose an available demonstration loan product.');
    }
    if (typeof memberMessage !== 'string' || memberMessage.length > 1000) {
        throw new UnderwritingInputError('Application message must be 1,000 characters or fewer.');
    }
    const fields = [
        'requestedAmount',
        'memberSavings',
        'monthlyIncome',
        'existingDeductions',
        'guarantorContribution',
        'termMonths',
    ];
    const input = {};
    for (const field of fields) {
        const value = body[field];
        if (typeof value !== 'number' || !Number.isFinite(value)) {
            throw new UnderwritingInputError(`${field} must be provided as a finite number.`);
        }
        input[field] = value;
    }
    const product = getLoanProduct(productId);
    if (!product || !product.termOptions.includes(input.termMonths)) {
        throw new UnderwritingInputError('Choose a supported repayment term for this product.');
    }
    assessUnderwriting(input, product.policy, product.annualRate);
    return { productId, input, memberMessage };
}
function assertCanAccess(identity, application) {
    if (application.saccoId !== identity.saccoId) {
        const error = new Error('Application not found.');
        Object.assign(error, { statusCode: 404 });
        throw error;
    }
    if (identity.role === 'MEMBER' && application.memberUid !== identity.uid) {
        const error = new Error('Application not found.');
        Object.assign(error, { statusCode: 404 });
        throw error;
    }
}
function readNote(body, required) {
    if (!isRecord(body) || typeof body.note !== 'string') {
        throw new UnderwritingInputError('A decision note is required.');
    }
    const note = body.note.trim();
    if ((required && !note) || note.length > 2000) {
        throw new UnderwritingInputError('Decision note must contain 1–2,000 characters.');
    }
    return note;
}
function readMemberProfile(body) {
    if (!isRecord(body))
        throw new UnderwritingInputError('A member profile is required.');
    if (body.membershipConfirmed !== true) {
        throw new UnderwritingInputError('Confirm that you are already a member of the configured SACCO.');
    }
    if (typeof body.fullName !== 'string' || body.fullName.trim().length < 2 || body.fullName.trim().length > 120) {
        throw new UnderwritingInputError('Full name must be between 2 and 120 characters.');
    }
    if (typeof body.phoneNumber !== 'string' || body.phoneNumber.length > 40) {
        throw new UnderwritingInputError('Enter a valid phone number in international format.');
    }
    const phoneNumber = body.phoneNumber.trim().replace(/[\s()-]/g, '');
    if (!/^\+[1-9]\d{7,14}$/.test(phoneNumber)) {
        throw new UnderwritingInputError('Enter a valid phone number in international format, for example +254712345678.');
    }
    return { fullName: body.fullName.trim(), phoneNumber };
}
export function createWorkflowRouter(dependencies) {
    const router = express.Router();
    router.get('/loan-products', (_request, response) => {
        response.json({ products: LOAN_PRODUCTS });
    });
    router.use(asyncHandler(async (request, response, next) => {
        if (request.method === 'POST' && (request.path === '/book-call' || request.path === '/demo-request')) {
            next();
            return;
        }
        const authorization = request.header('authorization');
        const match = authorization?.match(/^Bearer\s+(.+)$/i);
        if (!match) {
            response.status(401).json({ error: 'A Firebase ID token is required.' });
            return;
        }
        try {
            const identity = await dependencies.verifyIdToken(match[1]);
            if (!identity.uid) {
                response.status(401).json({ error: 'The Firebase ID token is invalid.' });
                return;
            }
            response.locals.identity = identity;
            next();
        }
        catch (error) {
            if (error instanceof InvalidAuthTokenError) {
                response.status(401).json({ error: 'The Firebase ID token is invalid or expired.' });
                return;
            }
            next(error);
        }
    }));
    router.post('/auth/ensure-member-role', asyncHandler(async (_request, response) => {
        const identity = identityFrom(response);
        if (identity.role && identity.role !== 'MEMBER') {
            response.status(403).json({ error: 'Only member accounts can use member self-provisioning.' });
            return;
        }
        await dependencies.ensureMemberRole(identity.uid);
        response.json({ role: 'MEMBER', refreshToken: true });
    }));
    router.get('/session', asyncHandler(async (_request, response) => {
        const identity = identityFrom(response);
        const roles = ['MEMBER', 'CREDIT_OFFICER', 'LOAN_COMMITTEE', 'SACCO_ADMIN', 'DEMO_VIEWER'];
        if (!identity.role || !roles.includes(identity.role) || !identity.saccoId) {
            await dependencies.ensureMemberRole(identity.uid);
            response.json({
                uid: identity.uid,
                role: 'MEMBER',
                saccoId: process.env.DEMO_SACCO_ID || 'zaneko-demo',
            });
            return;
        }
        response.json({ uid: identity.uid, role: identity.role, saccoId: identity.saccoId });
    }));
    router.get('/member-profile', requireRoles('MEMBER'), asyncHandler(async (_request, response) => {
        const identity = identityFrom(response);
        response.json({ profile: await dependencies.store.getMemberProfile(identity.uid) });
    }));
    router.post('/member-profile', requireRoles('MEMBER'), asyncHandler(async (request, response) => {
        const identity = identityFrom(response);
        const { fullName, phoneNumber } = readMemberProfile(request.body);
        const existing = await dependencies.store.getMemberProfile(identity.uid);
        const now = new Date().toISOString();
        const profile = {
            uid: identity.uid,
            saccoId: identity.saccoId,
            fullName,
            phoneNumber,
            membershipConfirmed: true,
            phoneNumberVerified: false,
            createdAt: existing?.createdAt ?? now,
            updatedAt: now,
        };
        await dependencies.store.saveMemberProfile(profile);
        response.status(existing ? 200 : 201).json({ profile });
    }));
    router.post('/applications', requireRoles('MEMBER'), asyncHandler(async (request, response) => {
        const identity = identityFrom(response);
        const { productId, input, memberMessage } = readApplicationInput(request.body);
        const now = new Date().toISOString();
        const application = {
            ...input,
            id: randomUUID(),
            memberUid: identity.uid,
            saccoId: identity.saccoId,
            productId,
            status: 'SUBMITTED',
            memberMessage,
            latestAssessment: null,
            officerNote: null,
            recommendedByUid: null,
            createdAt: now,
            updatedAt: now,
        };
        await dependencies.store.createApplication(application);
        response.status(201).json({ application });
    }));
    router.get('/applications', requireRoles('MEMBER', 'CREDIT_OFFICER', 'LOAN_COMMITTEE', 'SACCO_ADMIN', 'DEMO_VIEWER'), asyncHandler(async (_request, response) => {
        const identity = identityFrom(response);
        const applications = await dependencies.store.listApplications(identity.saccoId);
        response.json({
            applications: identity.role === 'MEMBER'
                ? applications.filter((application) => application.memberUid === identity.uid)
                : applications,
        });
    }));
    router.get('/applications/:id', requireRoles('MEMBER', 'CREDIT_OFFICER', 'LOAN_COMMITTEE', 'SACCO_ADMIN', 'DEMO_VIEWER'), asyncHandler(async (request, response) => {
        const identity = identityFrom(response);
        const application = await dependencies.store.getApplication(request.params.id);
        if (!application) {
            response.status(404).json({ error: 'Application not found.' });
            return;
        }
        assertCanAccess(identity, application);
        response.json({ application });
    }));
    router.get('/applications/:id/history', requireRoles('MEMBER', 'CREDIT_OFFICER', 'LOAN_COMMITTEE', 'SACCO_ADMIN', 'DEMO_VIEWER'), asyncHandler(async (request, response) => {
        const identity = identityFrom(response);
        const application = await dependencies.store.getApplication(request.params.id);
        if (!application) {
            response.status(404).json({ error: 'Application not found.' });
            return;
        }
        assertCanAccess(identity, application);
        response.json({ history: await dependencies.store.getHistory(application.id) });
    }));
    router.post('/applications/:id/assess', requireRoles('CREDIT_OFFICER', 'SACCO_ADMIN'), asyncHandler(async (request, response) => {
        const identity = identityFrom(response);
        const application = await dependencies.store.getApplication(request.params.id);
        if (!application) {
            response.status(404).json({ error: 'Application not found.' });
            return;
        }
        assertCanAccess(identity, application);
        if (!['SUBMITTED', 'UNDER_REVIEW'].includes(application.status)) {
            response.status(409).json({ error: 'This application cannot be assessed in its current status.' });
            return;
        }
        const product = getLoanProduct(application.productId);
        if (!product) {
            response.status(409).json({ error: 'The application references an unavailable loan product.' });
            return;
        }
        const result = assessUnderwriting(application, product.policy, product.annualRate);
        const assessment = {
            ...result,
            id: randomUUID(),
            createdAt: new Date().toISOString(),
            officerUid: identity.uid,
        };
        const saved = await dependencies.store.saveAssessment(application.id, assessment, identity.uid);
        response.json({ application: saved, assessment });
    }));
    router.post('/applications/:id/explanation', requireRoles('MEMBER', 'CREDIT_OFFICER', 'LOAN_COMMITTEE', 'SACCO_ADMIN', 'DEMO_VIEWER'), asyncHandler(async (request, response) => {
        const identity = identityFrom(response);
        const application = await dependencies.store.getApplication(request.params.id);
        if (!application) {
            response.status(404).json({ error: 'Application not found.' });
            return;
        }
        assertCanAccess(identity, application);
        if (!application.latestAssessment) {
            response.status(409).json({ error: 'Run an underwriting assessment before requesting an explanation.' });
            return;
        }
        if (!dependencies.explainAssessment) {
            response.json({ explanation: application.latestAssessment.explanation, source: 'DETERMINISTIC_FALLBACK' });
            return;
        }
        try {
            const explanation = await dependencies.explainAssessment(application.latestAssessment, application);
            response.json({ explanation, source: 'AI' });
        }
        catch (error) {
            console.warn('AI explanation unavailable; returning deterministic explanation:', error);
            response.json({ explanation: application.latestAssessment.explanation, source: 'DETERMINISTIC_FALLBACK' });
        }
    }));
    router.post('/applications/:id/recommendation', requireRoles('CREDIT_OFFICER', 'SACCO_ADMIN'), asyncHandler(async (request, response) => {
        const identity = identityFrom(response);
        const application = await dependencies.store.getApplication(request.params.id);
        if (!application) {
            response.status(404).json({ error: 'Application not found.' });
            return;
        }
        assertCanAccess(identity, application);
        const note = readNote(request.body, true);
        if (!isRecord(request.body) || !['RECOMMEND', 'REQUEST_INFORMATION'].includes(String(request.body.action))) {
            throw new UnderwritingInputError('Choose RECOMMEND or REQUEST_INFORMATION.');
        }
        const status = request.body.action === 'RECOMMEND' ? 'RECOMMENDED' : 'ADDITIONAL_INFORMATION_REQUIRED';
        const saved = await dependencies.store.transition(application.id, ['UNDER_REVIEW'], status, identity.uid, note);
        response.json({ application: saved });
    }));
    router.post('/applications/:id/additional-information', requireRoles('MEMBER'), asyncHandler(async (request, response) => {
        const identity = identityFrom(response);
        const application = await dependencies.store.getApplication(request.params.id);
        if (!application) {
            response.status(404).json({ error: 'Application not found.' });
            return;
        }
        assertCanAccess(identity, application);
        const note = readNote(request.body, true);
        const saved = await dependencies.store.transition(application.id, ['ADDITIONAL_INFORMATION_REQUIRED'], 'SUBMITTED', identity.uid, note);
        response.json({ application: saved });
    }));
    router.post('/applications/:id/decision', requireRoles('LOAN_COMMITTEE', 'SACCO_ADMIN'), asyncHandler(async (request, response) => {
        const identity = identityFrom(response);
        const application = await dependencies.store.getApplication(request.params.id);
        if (!application) {
            response.status(404).json({ error: 'Application not found.' });
            return;
        }
        assertCanAccess(identity, application);
        const note = readNote(request.body, true);
        if (!isRecord(request.body) || !['APPROVED', 'REJECTED'].includes(String(request.body.decision))) {
            throw new UnderwritingInputError('Choose APPROVED or REJECTED.');
        }
        const history = await dependencies.store.getHistory(application.id);
        const latestRecommendation = history
            .slice()
            .reverse()
            .find((entry) => entry.toStatus === 'RECOMMENDED');
        const recommenderUid = application.recommendedByUid ?? latestRecommendation?.actorUid;
        if (!recommenderUid) {
            response.status(409).json({ error: 'A committee decision requires a recorded officer recommendation.' });
            return;
        }
        if (recommenderUid === identity.uid) {
            response.status(409).json({ error: 'The person who recommended this application cannot record its committee decision.' });
            return;
        }
        const saved = await dependencies.store.transition(application.id, ['RECOMMENDED'], request.body.decision, identity.uid, note);
        response.json({ application: saved });
    }));
    return router;
}
export function workflowErrorHandler(error, _request, response, _next) {
    if (error instanceof UnderwritingInputError) {
        response.status(400).json({ error: error.message });
        return;
    }
    if (error instanceof SyntaxError) {
        response.status(400).json({ error: 'Request body must be valid JSON.' });
        return;
    }
    const rawStatus = isRecord(error)
        ? typeof error.statusCode === 'number' ? error.statusCode : error.status
        : undefined;
    const statusCode = typeof rawStatus === 'number' && [400, 403, 404, 409, 413].includes(rawStatus)
        ? rawStatus
        : 500;
    if (statusCode === 500)
        console.error('Workflow API error:', error);
    response.status(statusCode).json({
        error: statusCode === 404
            ? 'Application not found.'
            : statusCode === 403
                ? 'This account is not permitted to perform the requested action.'
                : statusCode === 409
                    ? error instanceof Error ? error.message : 'The application status has changed.'
                    : statusCode === 413
                        ? 'Request body exceeds the allowed size.'
                        : 'The application service could not complete the request.',
    });
}
