import { DEMO_APPLICATION_SAMPLES } from './demoSamples';
import { LOAN_PRODUCTS, getLoanProduct } from './products';
import { assessUnderwriting } from './underwriting';
export function buildAnonymousDemoPreview(createdAt = new Date().toISOString()) {
    if (!Number.isFinite(Date.parse(createdAt))) {
        throw new Error('A valid demo preview timestamp is required.');
    }
    const session = {
        uid: 'anonymous-demo-viewer',
        role: 'DEMO_VIEWER',
        saccoId: 'zaneko-demo-preview',
    };
    const applications = [];
    const history = [];
    for (const sample of DEMO_APPLICATION_SAMPLES) {
        const product = getLoanProduct(sample.productId);
        if (!product || !product.termOptions.includes(sample.input.termMonths)) {
            throw new Error(`The demo preview references an unavailable product: ${sample.productId}.`);
        }
        const id = `demo-preview-${sample.key}`;
        const memberUid = `synthetic-member-${sample.key}`;
        const assessment = assessUnderwriting(sample.input, product.policy, product.annualRate);
        applications.push({
            ...sample.input,
            id,
            memberUid,
            saccoId: session.saccoId,
            productId: product.id,
            status: 'UNDER_REVIEW',
            memberMessage: sample.memberMessage,
            latestAssessment: {
                ...assessment,
                id: `${id}-assessment`,
                createdAt,
                officerUid: 'synthetic-credit-officer',
            },
            officerNote: null,
            createdAt,
            updatedAt: createdAt,
        });
        history.push({
            id: `${id}-submitted`,
            applicationId: id,
            actorUid: memberUid,
            action: 'APPLICATION_SUBMITTED',
            fromStatus: null,
            toStatus: 'SUBMITTED',
            note: sample.memberMessage,
            createdAt,
        }, {
            id: `${id}-assessed`,
            applicationId: id,
            actorUid: 'synthetic-credit-officer',
            action: 'SYNTHETIC_ASSESSMENT',
            fromStatus: 'SUBMITTED',
            toStatus: 'UNDER_REVIEW',
            note: 'Illustrative deterministic assessment only; no real lending decision was made.',
            createdAt,
        });
    }
    return { session, products: LOAN_PRODUCTS, applications, history };
}
