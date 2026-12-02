import { applicationDefault, cert, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import firebaseConfig from '../../firebase-applet-config.json' with { type: 'json' };
import { InvalidAuthTokenError } from './workflowRoutes.js';
import { FirestoreWorkflowStore } from './firestoreWorkflowStore.js';
import { assertDemoSaccoIsolation, DemoSessionUnavailableError } from './demoSessionRoute.js';
import { isCompleteSyntheticDemoTenant } from './demoSeed.js';
import { resolveFirebaseAdminConfiguration } from './firebaseConfiguration.js';
export const firebaseAdminConfiguration = resolveFirebaseAdminConfiguration(process.env, firebaseConfig);
function getAdminCredential() {
    const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
    if (!serviceAccountJson)
        return applicationDefault();
    let parsed;
    try {
        parsed = JSON.parse(serviceAccountJson);
    }
    catch {
        throw new Error('FIREBASE_SERVICE_ACCOUNT_JSON must contain valid service-account JSON.');
    }
    if (typeof parsed !== 'object' ||
        parsed === null ||
        !('project_id' in parsed) ||
        !('client_email' in parsed) ||
        !('private_key' in parsed) ||
        typeof parsed.project_id !== 'string' ||
        typeof parsed.client_email !== 'string' ||
        typeof parsed.private_key !== 'string') {
        throw new Error('FIREBASE_SERVICE_ACCOUNT_JSON is missing required service-account fields.');
    }
    if (parsed.project_id !== firebaseAdminConfiguration.projectId) {
        throw new Error('FIREBASE_SERVICE_ACCOUNT_JSON project_id must match Firebase Admin and browser configuration.');
    }
    const serviceAccount = {
        projectId: parsed.project_id,
        clientEmail: parsed.client_email,
        privateKey: parsed.private_key.replace(/\\n/g, '\n'),
    };
    return cert(serviceAccount);
}
function getAdminApp() {
    const existing = getApps().find((app) => app.name === 'zaneko-api');
    if (existing)
        return existing;
    return initializeApp({
        credential: getAdminCredential(),
        projectId: firebaseAdminConfiguration.projectId,
    }, 'zaneko-api');
}
export function getAdminAuth() {
    return getAuth(getAdminApp());
}
export const adminFirestore = getFirestore(getAdminApp(), firebaseAdminConfiguration.databaseId);
async function verifyIdToken(token) {
    let decoded;
    try {
        decoded = await getAuth(getAdminApp()).verifyIdToken(token, true);
    }
    catch (error) {
        const code = typeof error === 'object' && error !== null && 'code' in error
            ? String(error.code)
            : '';
        if ([
            'auth/argument-error',
            'auth/invalid-id-token',
            'auth/id-token-expired',
            'auth/id-token-revoked',
            'auth/user-disabled',
            'auth/user-not-found',
            'auth/tenant-id-mismatch',
        ].includes(code)) {
            throw new InvalidAuthTokenError('The Firebase ID token is invalid or expired.');
        }
        throw error;
    }
    const role = decoded.role;
    const saccoId = decoded.saccoId;
    return {
        uid: decoded.uid,
        ...(typeof role === 'string' ? { role } : {}),
        ...(typeof saccoId === 'string' ? { saccoId } : {}),
    };
}
async function ensureMemberRole(uid) {
    const auth = getAuth(getAdminApp());
    const user = await auth.getUser(uid);
    const claims = user.customClaims || {};
    const role = claims.role;
    if (typeof role === 'string' && role !== 'MEMBER') {
        throw Object.assign(new Error('Staff accounts cannot be provisioned as members.'), { statusCode: 403 });
    }
    if (role === 'MEMBER' && typeof claims.saccoId === 'string')
        return;
    await auth.setCustomUserClaims(uid, {
        ...claims,
        role: 'MEMBER',
        saccoId: typeof claims.saccoId === 'string'
            ? claims.saccoId
            : process.env.DEMO_SACCO_ID || 'zaneko-demo',
    });
}
export const workflowDependencies = {
    verifyIdToken,
    ensureMemberRole,
    store: new FirestoreWorkflowStore(adminFirestore),
    explainAssessment: async (assessment, application) => {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey)
            throw new Error('GEMINI_API_KEY is not configured.');
        const { GoogleGenAI } = await import('@google/genai');
        const ai = new GoogleGenAI({ apiKey });
        const response = await ai.models.generateContent({
            model: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
            contents: JSON.stringify({
                productId: application.productId,
                recommendation: assessment.recommendation,
                checks: assessment.checks,
                numericalResults: {
                    monthlyInstallment: assessment.monthlyInstallment,
                    maximumLoanFromSavings: assessment.maximumLoanFromSavings,
                    remainingMonthlyIncome: assessment.remainingMonthlyIncome,
                    debtServiceRatio: assessment.debtServiceRatio,
                    retainedIncomeRatio: assessment.retainedIncomeRatio,
                    guarantorShortfall: assessment.guarantorShortfall,
                },
                failedChecks: assessment.failedChecks,
                riskIndicators: assessment.riskIndicators,
            }),
            config: {
                systemInstruction: 'Explain only the supplied deterministic assessment. Do not invent values, rules, legal claims, or decisions. State that the recommendation is for human review and is not an approval. Keep the explanation under 120 words.',
                temperature: 0.2,
            },
        });
        const text = response.text?.trim();
        if (!text)
            throw new Error('Gemini returned an empty explanation.');
        return text;
    },
};
export async function provisionUserRole(uid, role, saccoId) {
    const auth = getAdminAuth();
    const user = await auth.getUser(uid);
    await auth.setCustomUserClaims(uid, {
        ...user.customClaims,
        role,
        saccoId,
    });
}
export async function createDemoCustomToken() {
    if (process.env.DEMO_MODE_ENABLED !== 'true') {
        throw new DemoSessionUnavailableError('Sandbox demo access is not enabled.', 404);
    }
    const uid = process.env.DEMO_VIEWER_UID;
    const saccoId = process.env.DEMO_VIEWER_SACCO_ID;
    if (!uid || !saccoId) {
        throw new DemoSessionUnavailableError('Sandbox demo identity is not configured.');
    }
    assertDemoSaccoIsolation(saccoId, process.env.DEMO_SACCO_ID || 'zaneko-demo');
    const adminAuth = getAdminAuth();
    const demoUser = await adminAuth.getUser(uid);
    if (demoUser.disabled ||
        demoUser.customClaims?.role !== 'DEMO_VIEWER' ||
        demoUser.customClaims?.saccoId !== saccoId) {
        throw new DemoSessionUnavailableError('The configured sandbox identity is not provisioned as a read-only demo viewer.');
    }
    const demoRecords = await adminFirestore
        .collection('loan_applications')
        .where('saccoId', '==', saccoId)
        .limit(3)
        .get();
    const records = demoRecords.docs.map((document) => {
        const data = document.data();
        return {
            id: document.id,
            ...(typeof data.saccoId === 'string' ? { saccoId: data.saccoId } : {}),
            ...(typeof data.demoSeedVersion === 'number' ? { demoSeedVersion: data.demoSeedVersion } : {}),
            ...(typeof data.demoSeedKey === 'string' ? { demoSeedKey: data.demoSeedKey } : {}),
        };
    });
    if (!isCompleteSyntheticDemoTenant(records, saccoId)) {
        throw new DemoSessionUnavailableError('Sandbox data is missing or contains unverified records; reviewer access is disabled.');
    }
    return adminAuth.createCustomToken(uid, { role: 'DEMO_VIEWER', saccoId });
}
