import assert from 'node:assert/strict';
import test from 'node:test';
import { buildAnonymousDemoPreview } from './demoPreview';
test('anonymous demo preview contains only synthetic read-only sample applications', () => {
    const preview = buildAnonymousDemoPreview('2026-01-02T03:04:05.000Z');
    assert.equal(preview.session.role, 'DEMO_VIEWER');
    assert.equal(preview.applications.length, 2);
    assert.ok(preview.applications.every((application) => application.saccoId === preview.session.saccoId &&
        application.status === 'UNDER_REVIEW' &&
        application.latestAssessment !== null &&
        application.memberMessage.startsWith('Synthetic sample:')));
    assert.equal(preview.history.length, 4);
    assert.ok(preview.history.every((entry) => entry.action === 'APPLICATION_SUBMITTED' || entry.action === 'SYNTHETIC_ASSESSMENT'));
});
test('anonymous demo preview rejects an invalid timestamp', () => {
    assert.throws(() => buildAnonymousDemoPreview('not-a-date'), /valid demo preview timestamp/);
});
