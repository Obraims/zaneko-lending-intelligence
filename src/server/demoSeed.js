import { assessUnderwriting } from '../domain/underwriting.js';
import { DEMO_APPLICATION_SAMPLES } from '../domain/demoSamples.js';
import { getLoanProduct } from '../domain/products.js';
export function isCompleteSyntheticDemoTenant(records, saccoId) {
    const expectedKeys = new Set(['working-capital', 'education-costs']);
    return records.length === expectedKeys.size &&
        records.every((record) => record.saccoId === saccoId &&
            record.demoSeedVersion === 1 &&
            typeof record.demoSeedKey === 'string' &&
            expectedKeys.has(record.demoSeedKey)) &&
        new Set(records.map((record) => record.demoSeedKey)).size === expectedKeys.size;
}
export function buildDemoSeedEntries(saccoId, memberUids, idPrefix, createdAt) {
    if (!saccoId.trim())
        throw new Error('A demo SACCO ID is required.');
    if (memberUids.length !== DEMO_APPLICATION_SAMPLES.length ||
        memberUids.some((uid) => !uid.trim()) ||
        new Set(memberUids).size !== memberUids.length) {
        throw new Error('Provide exactly two distinct synthetic member UIDs.');
    }
    if (!/^[a-z0-9-]{8,40}$/i.test(idPrefix)) {
        throw new Error('The seed ID prefix must be 8–40 letters, numbers, or hyphens.');
    }
    if (!Number.isFinite(Date.parse(createdAt))) {
        throw new Error('A valid seed timestamp is required.');
    }
    return DEMO_APPLICATION_SAMPLES.map((sample, index) => {
        const product = getLoanProduct(sample.productId);
        if (!product || !product.termOptions.includes(sample.input.termMonths)) {
            throw new Error(`The demo seed references an unavailable product: ${sample.productId}.`);
        }
        assessUnderwriting(sample.input, product.policy, product.annualRate);
        const id = `${idPrefix}-${sample.key}`;
        const application = {
            ...sample.input,
            id,
            memberUid: memberUids[index],
            saccoId,
            productId: product.id,
            status: 'SUBMITTED',
            memberMessage: sample.memberMessage,
            latestAssessment: null,
            officerNote: null,
            createdAt,
            updatedAt: createdAt,
            demoSeedVersion: 1,
            demoSeedKey: sample.key,
        };
        const history = {
            id: 'submitted',
            applicationId: id,
            actorUid: memberUids[index],
            action: 'APPLICATION_SUBMITTED',
            fromStatus: null,
            toStatus: 'SUBMITTED',
            note: sample.memberMessage,
            createdAt,
        };
        return { application, history };
    });
}
export async function seedDemoApplications(repository, saccoId, entries) {
    if (entries.length === 0 || entries.some((entry) => entry.application.saccoId !== saccoId)) {
        throw new Error('Seed records must belong to the configured demo SACCO.');
    }
    const existing = await repository.listApplicationsForSacco(saccoId);
    if (existing.length === 0) {
        await repository.createApplications(entries);
        return 'created';
    }
    const expectedRecordsMatch = existing.length === entries.length && entries.every(({ application }) => existing.some((record) => record.id === application.id &&
        record.saccoId === saccoId &&
        record.demoSeedVersion === application.demoSeedVersion &&
        record.demoSeedKey === application.demoSeedKey));
    if (expectedRecordsMatch)
        return 'already-seeded';
    throw new Error('The demo SACCO already contains unexpected or partial data; no records were changed.');
}
