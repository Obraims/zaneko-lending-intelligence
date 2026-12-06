import 'dotenv/config';
import { createHash } from 'node:crypto';
import { adminFirestore, firebaseAdminConfiguration, getAdminAuth, } from '../src/server/firebaseAdmin.js';
import { assertDemoSaccoIsolation } from '../src/server/demoSessionRoute.js';
import { buildDemoSeedEntries, seedDemoApplications, } from '../src/server/demoSeed.js';
class FirestoreDemoSeedRepository {
    async listApplicationsForSacco(saccoId) {
        const snapshot = await adminFirestore
            .collection('loan_applications')
            .where('saccoId', '==', saccoId)
            .limit(3)
            .get();
        return snapshot.docs.map((document) => {
            const data = document.data();
            return {
                id: document.id,
                ...(typeof data.saccoId === 'string' ? { saccoId: data.saccoId } : {}),
                ...(typeof data.demoSeedVersion === 'number' ? { demoSeedVersion: data.demoSeedVersion } : {}),
                ...(typeof data.demoSeedKey === 'string' ? { demoSeedKey: data.demoSeedKey } : {}),
            };
        });
    }
    async createApplications(entries) {
        const batch = adminFirestore.batch();
        for (const { application, history } of entries) {
            const applicationRef = adminFirestore.collection('loan_applications').doc(application.id);
            const historyRef = applicationRef.collection('status_history').doc(history.id);
            batch.create(applicationRef, application);
            batch.create(historyRef, history);
        }
        await batch.commit();
    }
}
async function verifyUser(uid, role, saccoId) {
    const user = await getAdminAuth().getUser(uid);
    if (user.disabled || user.customClaims?.role !== role || user.customClaims?.saccoId !== saccoId) {
        throw new Error(`Configured Firebase user is not an enabled ${role} assigned to the demo SACCO.`);
    }
}
async function main() {
    const [confirmedProjectId, confirmedDatabaseId, confirmedSaccoId, ...memberUids] = process.argv.slice(2);
    const viewerUid = process.env.DEMO_VIEWER_UID;
    const demoSaccoId = process.env.DEMO_VIEWER_SACCO_ID;
    if (!confirmedProjectId ||
        !confirmedDatabaseId ||
        !confirmedSaccoId ||
        memberUids.length !== 2 ||
        memberUids.some((uid) => !uid)) {
        throw new Error('Usage: npm run seed:demo -- <confirm-project-id> <confirm-database-id> <confirm-demo-sacco-id> <synthetic-member-uid-1> <synthetic-member-uid-2>');
    }
    if (confirmedProjectId !== firebaseAdminConfiguration.projectId) {
        throw new Error('Project confirmation does not match the configured Firebase project.');
    }
    if (confirmedDatabaseId !== firebaseAdminConfiguration.databaseId) {
        throw new Error('Database confirmation does not match the configured Firestore database.');
    }
    if (!viewerUid || !demoSaccoId || confirmedSaccoId !== demoSaccoId) {
        throw new Error('Set DEMO_VIEWER_UID and confirm the configured DEMO_VIEWER_SACCO_ID.');
    }
    assertDemoSaccoIsolation(demoSaccoId, process.env.DEMO_SACCO_ID || 'zaneko-demo');
    if (new Set([viewerUid, ...memberUids]).size !== 3) {
        throw new Error('Use distinct Firebase users for the demo viewer and synthetic members.');
    }
    await verifyUser(viewerUid, 'DEMO_VIEWER', demoSaccoId);
    for (const uid of memberUids)
        await verifyUser(uid, 'MEMBER', demoSaccoId);
    const prefix = `sandbox-v1-${createHash('sha256').update(demoSaccoId).digest('hex').slice(0, 12)}`;
    const entries = buildDemoSeedEntries(demoSaccoId, memberUids, prefix, new Date().toISOString());
    const result = await seedDemoApplications(new FirestoreDemoSeedRepository(), demoSaccoId, entries);
    console.log(result === 'created'
        ? `Seeded ${entries.length} synthetic applications in Firebase project ${firebaseAdminConfiguration.projectId}, database ${firebaseAdminConfiguration.databaseId}.`
        : `Sandbox data is already seeded in Firebase project ${firebaseAdminConfiguration.projectId}, database ${firebaseAdminConfiguration.databaseId}; no records changed.`);
}
void main().catch((error) => {
    console.error('Could not seed sandbox demo data:', error instanceof Error ? error.message : 'Unexpected seeding error.');
    process.exitCode = 1;
});
