export function resolveFirebaseAdminConfiguration(environment, webConfiguration) {
    const projectId = environment.FIREBASE_PROJECT_ID?.trim() || webConfiguration.projectId;
    const databaseId = environment.FIREBASE_DATABASE_ID?.trim() || webConfiguration.firestoreDatabaseId;
    if (!projectId || projectId !== webConfiguration.projectId) {
        throw new Error('FIREBASE_PROJECT_ID must match firebase-applet-config.json.');
    }
    if (!databaseId || databaseId !== webConfiguration.firestoreDatabaseId) {
        throw new Error('FIREBASE_DATABASE_ID must match firebase-applet-config.json.');
    }
    return { projectId, databaseId };
}
