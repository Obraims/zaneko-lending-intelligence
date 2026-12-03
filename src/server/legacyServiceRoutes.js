import { randomInt } from 'node:crypto';
import express from 'express';
import nodemailer from 'nodemailer';
import { assessUnderwriting } from '../domain/underwriting.js';
import { LOAN_PRODUCTS } from '../domain/products.js';
import { workflowDependencies } from './firebaseAdmin.js';
import { InvalidAuthTokenError } from './workflowRoutes.js';
const VALID_ROLES = ['MEMBER', 'CREDIT_OFFICER', 'LOAN_COMMITTEE', 'SACCO_ADMIN', 'DEMO_VIEWER'];
const SERVICE_ROLES = VALID_ROLES;
function isRecord(value) {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}
function readText(value, field, maximumLength) {
    if (typeof value !== 'string' || !value.trim() || value.trim().length > maximumLength) {
        throw Object.assign(new Error(`${field} is required and must be at most ${maximumLength} characters.`), { statusCode: 400 });
    }
    return value.trim();
}
function identityFrom(response) {
    return response.locals.identity;
}
function requireRoles(...roles) {
    return (_request, response, next) => {
        const identity = identityFrom(response);
        if (!identity.role || !roles.includes(identity.role) || !identity.saccoId) {
            response.status(403).json({ error: 'Your assigned role cannot perform this action.' });
            return;
        }
        next();
    };
}
function productPolicySummary() {
    return LOAN_PRODUCTS.map((product) => `${product.name}: up to ${product.policy.savingsMultiplier}× the member's savings, ${Math.round(product.annualRate * 100)}% annual rate, terms of ${product.termOptions.join(', ')} months`).join('; ');
}

/**
 * Facts the assistant may state about the signed-in person. Read from the same
 * store the workflow routes use, so the answer matches what the screens show.
 * Any failure here must not break the chat reply, so callers fall back to ''.
 */
async function describeSignInPosition(identity, store) {
    if (identity.role !== 'MEMBER') {
        return `Signed-in role: ${identity.role}. This person works the queue rather than applying for a loan.`;
    }
    const applications = (await store.listApplications(identity.saccoId))
        .filter((application) => application.memberUid === identity.uid);
    if (applications.length === 0) {
        return 'Signed-in role: MEMBER. They have not submitted an application yet.';
    }
    const lines = applications.slice(0, 5).map((application) => {
        const facts = [
            `status ${application.status.replaceAll('_', ' ').toLowerCase()}`,
            `requested KES ${application.requestedAmount}`,
            `${application.termMonths}-month term`,
        ];
        if (application.latestAssessment) {
            const assessment = application.latestAssessment;
            facts.push(`estimated instalment KES ${Math.round(assessment.monthlyInstallment)}`);
            facts.push(`debt-service ratio ${(assessment.debtServiceRatio * 100).toFixed(1)}%`);
            facts.push(`policy result ${assessment.recommendation.replaceAll('_', ' ').toLowerCase()}`);
        }
        if (application.status === 'ADDITIONAL_INFORMATION_REQUIRED' && application.officerNote) {
            facts.push(`officer asked for: ${application.officerNote}`);
        }
        return `- ${facts.join(', ')}`;
    });
    return ['Signed-in role: MEMBER. Their applications:', ...lines].join('\n');
}

function chatInstructions(position) {
    return [
        'You are Ask Zaneko, the in-app assistant inside the Zaneko SACCO loan review portal.',
        'Explain how this portal works, what its numbers mean, and what the person should do next.',
        '',
        'How the workflow works:',
        '1. A member submits a request with the amount, their savings, gross monthly income, existing deductions, guarantor contribution, and a repayment term.',
        '2. A credit officer runs three deterministic policy checks: the savings multiplier (the loan must stay within the product limit relative to savings), the take-home floor (at least 30% of income must remain after existing deductions and the new instalment), and guarantor cover (the guarantor contribution must cover any shortfall).',
        `3. Illustrative products: ${productPolicySummary()}.`,
        '4. The officer either recommends the application to the loan committee or asks the member for more information. The member can answer that request in the portal.',
        '5. A committee member records the approval or rejection with a reason. Maker-checker means the person who recommended an application cannot decide it.',
        '',
        'Rules:',
        '- You cannot approve, reject, disburse, or promise a loan outcome. Only the loan committee decides, and a positive check only makes an application eligible for human review.',
        '- Never invent figures, dates, rates, policy values, or people. Use only the facts below and the product limits above.',
        '- The portal does not do payments, statements, balances, or phone verification. Say plainly that a feature is not implemented rather than describing it as available.',
        '- Do not give legal, tax, or investment advice.',
        '- Answer in the language the person used, in at most 140 words, as plain sentences: no markdown, no asterisks, no headings or bullet symbols.',
        '',
        'Current facts for this person:',
        position || 'No application data is available.',
    ].join('\n');
}

async function generateText(contents, systemInstruction) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey)
        throw new Error('GEMINI_API_KEY is not configured.');
    const { GoogleGenAI } = await import('@google/genai');
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
        model: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
        contents,
        config: { systemInstruction, temperature: 0.3 },
    });
    const text = response.text?.trim();
    if (!text)
        throw new Error('Gemini returned an empty response.');
    return text;
}
function createAuthenticationMiddleware(verifyIdToken) {
    return (request, response, next) => {
        void (async () => {
            const match = request.header('authorization')?.match(/^Bearer\s+(.+)$/i);
            if (!match) {
                response.status(401).json({ error: 'A Firebase ID token is required.' });
                return;
            }
            const identity = await verifyIdToken(match[1]);
            if (!identity.uid || !identity.role || !VALID_ROLES.includes(identity.role) || !identity.saccoId) {
                response.status(403).json({ error: 'A valid assigned account role and SACCO are required.' });
                return;
            }
            response.locals.identity = identity;
            next();
        })().catch((error) => {
            if (error instanceof InvalidAuthTokenError) {
                response.status(401).json({ error: 'The Firebase ID token is invalid or expired.' });
                return;
            }
            next(error);
        });
    };
}
export function createLegacyServiceRouter(verifyIdToken = workflowDependencies.verifyIdToken, store = workflowDependencies.store) {
    const router = express.Router();
    router.use((request, response, next) => {
        if (request.method === 'POST' && (request.path === '/book-call' || request.path === '/demo-request')) {
            next();
            return;
        }
        createAuthenticationMiddleware(verifyIdToken)(request, response, next);
    });
    router.post('/chat', requireRoles(...SERVICE_ROLES), async (request, response, next) => {
        try {
            if (!isRecord(request.body) || !Array.isArray(request.body.messages) || request.body.messages.length === 0 || request.body.messages.length > 20) {
                response.status(400).json({ error: 'Provide between 1 and 20 chat messages.' });
                return;
            }
            const messages = request.body.messages.map((item) => {
                if (!isRecord(item) || !['user', 'assistant'].includes(String(item.role))) {
                    throw Object.assign(new Error('Each chat message must have a user or assistant role.'), { statusCode: 400 });
                }
                return `${item.role === 'user' ? 'User' : 'Assistant'}: ${readText(item.content, 'Message', 2000)}`;
            });
            if (!process.env.GEMINI_API_KEY) {
                response.status(503).json({ error: 'Chat assistance is unavailable because GEMINI_API_KEY is not configured.' });
                return;
            }
            const position = await describeSignInPosition(identityFrom(response), store)
                .catch(() => '');
            const reply = await generateText(messages.join('\n'), chatInstructions(position));
            response.json({ reply });
        }
        catch (error) {
            next(error);
        }
    });
    router.post('/underwrite-agent', requireRoles('CREDIT_OFFICER', 'SACCO_ADMIN', 'DEMO_VIEWER'), async (request, response, next) => {
        try {
            const body = request.body;
            if (!isRecord(body)) {
                response.status(400).json({ error: 'A JSON underwriting request is required.' });
                return;
            }
            const requestedAmount = Number(body.requestedAmount);
            const memberSavings = Number(body.memberDeposits);
            const monthlyIncome = Number(body.basicSalary);
            const existingDeductions = Number(body.existingDeductions);
            const termMonths = body.termMonths === undefined ? 36 : Number(body.termMonths);
            const multiplier = body.maxMultiplier === undefined ? 3 : Number(body.maxMultiplier);
            const guarantors = Array.isArray(body.guarantors) ? body.guarantors : [];
            const guarantorContribution = guarantors.reduce((total, guarantor) => {
                if (!isRecord(guarantor))
                    return total;
                const available = Number(guarantor.availableDeposits);
                return Number.isFinite(available) && available > 0 ? total + available : total;
            }, 0);
            const numericValues = [requestedAmount, memberSavings, monthlyIncome, existingDeductions, termMonths, multiplier, guarantorContribution];
            if (numericValues.some((value) => !Number.isFinite(value)) || multiplier < 0 || multiplier > 10) {
                response.status(400).json({ error: 'Underwriting values must be finite and the savings multiplier must be between 0 and 10.' });
                return;
            }
            const policy = {
                savingsMultiplier: multiplier,
                minimumRetainedIncomeRatio: 1 / 3,
                guarantorCoverageRatio: 1,
            };
            const assessment = assessUnderwriting({
                requestedAmount,
                memberSavings,
                monthlyIncome,
                existingDeductions,
                guarantorContribution,
                termMonths,
            }, policy, 0.12);
            const complianceOk = assessment.recommendation === 'ELIGIBLE_FOR_FURTHER_REVIEW';
            const multiplierRatio = memberSavings > 0 ? requestedAmount / memberSavings : 0;
            const takeHomePct = assessment.retainedIncomeRatio === null ? 0 : assessment.retainedIncomeRatio * 100;
            const memoFacts = {
                recommendation: assessment.recommendation,
                checks: assessment.checks,
                requestedAmount,
                maximumLoanFromSavings: assessment.maximumLoanFromSavings,
                monthlyInstallment: assessment.monthlyInstallment,
                debtServiceRatio: assessment.debtServiceRatio,
                retainedIncomeRatio: assessment.retainedIncomeRatio,
                guarantorShortfall: assessment.guarantorShortfall,
                riskIndicators: assessment.riskIndicators,
            };
            let creditMemo = `Deterministic assessment: ${assessment.explanation}`;
            let memoSource = 'DETERMINISTIC';
            if (process.env.GEMINI_API_KEY) {
                try {
                    creditMemo = await generateText(JSON.stringify(memoFacts), 'Write a concise human-readable credit memo using only the supplied deterministic figures and checks. Do not change the recommendation, calculate different values, add legal claims, or approve the loan. State that any positive result is eligible for human review, not an approval.');
                    memoSource = 'GEMINI';
                }
                catch (error) {
                    console.warn('Gemini credit memo unavailable; returning deterministic assessment text.', error);
                }
            }
            response.json({
                complianceOk,
                multiplier: multiplierRatio,
                multiplierStatus: assessment.checks.savings === 'PASS' ? 'PASS' : 'VIOLATION',
                takeHomePct,
                takeHomeStatus: assessment.checks.affordability === 'PASS' ? 'PASS' : 'VIOLATION',
                guarantorStatus: assessment.checks.guarantorCoverage === 'PASS' ? 'PASS' : 'VIOLATION_DEFICIT',
                scoutReport: creditMemo,
                guardianReport: assessment.explanation,
                ethicsReport: 'The numeric outcome is produced by deterministic policy checks. A staff member must review the application before any decision.',
                officerDashboardHelp: 'Review the saved figures, supporting evidence, and risk indicators before recording a recommendation.',
                finalRecommendation: assessment.recommendation,
                creditMemo,
                memoSource,
                logs: [
                    `Deterministic recommendation: ${assessment.recommendation}.`,
                    ...assessment.riskIndicators,
                ],
            });
        }
        catch (error) {
            next(error);
        }
    });
    const submitDemoRequest = async (request, response, next) => {
        try {
            if (!isRecord(request.body)) {
                response.status(400).json({ error: 'A JSON demo request is required.' });
                return;
            }
            const name = readText(request.body.name, 'Name', 120);
            const email = readText(request.body.email, 'Email', 254);
            const bank = readText(request.body.bank, 'Institution', 160);
            const specialty = typeof request.body.specialty === 'string' ? request.body.specialty.slice(0, 100) : 'SACCO underwriting';
            const volume = typeof request.body.volume === 'string' ? request.body.volume.slice(0, 40) : 'unspecified';
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                response.status(400).json({ error: 'Enter a valid contact email address.' });
                return;
            }
            if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
                response.status(503).json({ error: 'Demo email delivery is unavailable because SMTP is not configured.' });
                return;
            }
            const referenceId = `ZAN-${randomInt(100000, 1000000)}`;
            let aiEmailBody = `Dear ${name},\n\nThank you for requesting a Zaneko systems demonstration for ${bank}. Our team will follow up about ${specialty} workflows and your stated loan volume (${volume}).\n\nReference: ${referenceId}\n\nBest regards,\nZaneko.ai Onboarding Systems\nNairobi, Kenya`;
            if (process.env.GEMINI_API_KEY) {
                try {
                    aiEmailBody = await generateText(JSON.stringify({ name, institution: bank, specialty, volume, referenceId }), 'Draft a concise plain-text acknowledgement for a requested product demonstration using only the supplied details. Do not claim that a meeting time is confirmed or invent follow-up arrangements.');
                }
                catch (error) {
                    console.warn('Gemini demo acknowledgement unavailable; using the standard confirmation text.', error);
                }
            }
            const transport = nodemailer.createTransport({
                host: process.env.SMTP_HOST || 'smtp.gmail.com',
                port: Number(process.env.SMTP_PORT) || 587,
                secure: process.env.SMTP_SECURE === 'true',
                auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
            });
            const from = process.env.SMTP_FROM || process.env.SMTP_USER;
            await transport.sendMail({
                from,
                to: email,
                subject: `Zaneko demonstration request ${referenceId}`,
                text: aiEmailBody,
            });
            if (process.env.DEMO_NOTIFICATION_EMAIL) {
                await transport.sendMail({
                    from,
                    to: process.env.DEMO_NOTIFICATION_EMAIL,
                    subject: `New Zaneko demo request: ${bank}`,
                    text: `Name: ${name}\nEmail: ${email}\nInstitution: ${bank}\nSpecialty: ${specialty}\nVolume: ${volume}\nReference: ${referenceId}`,
                });
            }
            response.json({
                success: true,
                mailSent: true,
                transportMessage: 'The demo request confirmation was emailed to the supplied address.',
                aiEmailBody,
                referenceId,
            });
        }
        catch (error) {
            next(error);
        }
    };
    router.post('/book-call', submitDemoRequest);
    router.post('/demo-request', submitDemoRequest);
    router.get('/gateway-status', requireRoles(...SERVICE_ROLES), (_request, response) => {
        response.json({
            africastalkingSet: Boolean(process.env.AFRICASTALKING_API_KEY && process.env.AFRICASTALKING_USERNAME),
            twilioSet: Boolean(process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_PHONE_NUMBER),
            smtpSet: Boolean(process.env.SMTP_USER && process.env.SMTP_PASS),
        });
    });
    return router;
}
