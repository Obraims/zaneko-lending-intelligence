import assert from 'node:assert/strict';
import test from 'node:test';
import { buildDemoSeedEntries, isCompleteSyntheticDemoTenant, seedDemoApplications, } from './demoSeed';
const timestamp = '2026-12-03T00:00:00.000Z';
function createEntries() {
    return buildDemoSeedEntries('reviewer-sandbox', ['synthetic-member-one', 'synthetic-member-two'], 'sandbox-v1-a1b2c3d4', timestamp);
}
class MemoryDemoSeedRepository {
    records = new Map();
    createCount = 0;
    async listApplicationsForSacco(saccoId) {
        return [...this.records.values()].filter((record) => record.saccoId === saccoId);
    }
    async createApplications(entries) {
        this.createCount += 1;
        for (const { application } of entries) {
            this.records.set(application.id, {
                id: application.id,
                saccoId: application.saccoId,
                demoSeedVersion: application.demoSeedVersion,
                demoSeedKey: application.demoSeedKey,
            });
        }
    }
}
test('builds valid synthetic loan applications with stable seed markers', () => {
    const entries = createEntries();
    assert.equal(entries.length, 2);
    assert.ok(entries.every(({ application }) => application.saccoId === 'reviewer-sandbox'));
    assert.ok(entries.every(({ application }) => application.status === 'SUBMITTED'));
    assert.ok(entries.every(({ application }) => application.latestAssessment === null));
    assert.ok(entries.every(({ application }) => application.demoSeedVersion === 1));
    assert.notEqual(entries[0].application.productId, entries[1].application.productId);
});
test('seeding is idempotent and does not overwrite existing seed records', async () => {
    const repository = new MemoryDemoSeedRepository();
    const entries = createEntries();
    assert.equal(await seedDemoApplications(repository, 'reviewer-sandbox', entries), 'created');
    assert.equal(await seedDemoApplications(repository, 'reviewer-sandbox', entries), 'already-seeded');
    assert.equal(repository.createCount, 1);
});
test('seeding refuses to mix with existing or cross-tenant records', async () => {
    const repository = new MemoryDemoSeedRepository();
    const entries = createEntries();
    repository.records.set('real-record', { id: 'real-record', saccoId: 'reviewer-sandbox' });
    await assert.rejects(seedDemoApplications(repository, 'reviewer-sandbox', entries), /unexpected or partial data/);
    await assert.rejects(seedDemoApplications(repository, 'another-sacco', entries), /must belong to the configured demo SACCO/);
    assert.equal(repository.createCount, 0);
});
test('reviewer access is limited to the complete set of marked synthetic records', () => {
    const records = createEntries().map(({ application }) => ({
        id: application.id,
        saccoId: application.saccoId,
        demoSeedVersion: application.demoSeedVersion,
        demoSeedKey: application.demoSeedKey,
    }));
    assert.equal(isCompleteSyntheticDemoTenant(records, 'reviewer-sandbox'), true);
    assert.equal(isCompleteSyntheticDemoTenant(records.slice(0, 1), 'reviewer-sandbox'), false);
    assert.equal(isCompleteSyntheticDemoTenant([...records, { id: 'real-record', saccoId: 'reviewer-sandbox' }], 'reviewer-sandbox'), false);
    assert.equal(isCompleteSyntheticDemoTenant(records, 'another-sacco'), false);
});
