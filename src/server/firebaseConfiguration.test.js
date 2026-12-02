import assert from 'node:assert/strict';
import test from 'node:test';
import { resolveFirebaseAdminConfiguration } from './firebaseConfiguration';
const webConfiguration = {
    projectId: 'zaneko-test-project',
    firestoreDatabaseId: 'zaneko-test-database',
};
test('Firebase Admin defaults to the browser project and database IDs', () => {
    assert.deepEqual(resolveFirebaseAdminConfiguration({}, webConfiguration), { projectId: webConfiguration.projectId, databaseId: webConfiguration.firestoreDatabaseId });
});
test('Firebase Admin rejects project or database IDs that differ from browser configuration', () => {
    assert.throws(() => resolveFirebaseAdminConfiguration({ FIREBASE_PROJECT_ID: 'other-project' }, webConfiguration), /must match firebase-applet-config\.json/);
    assert.throws(() => resolveFirebaseAdminConfiguration({ FIREBASE_DATABASE_ID: 'other-database' }, webConfiguration), /must match firebase-applet-config\.json/);
});
