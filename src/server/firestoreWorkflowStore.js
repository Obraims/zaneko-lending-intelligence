import { randomUUID } from 'node:crypto';
function applicationNotFound() {
    return Object.assign(new Error('Application not found.'), { statusCode: 404 });
}
function invalidTransition(current) {
    return Object.assign(new Error(`Application status ${current} does not allow this transition.`), { statusCode: 409 });
}
export class FirestoreWorkflowStore {
    database;
    constructor(database) {
        this.database = database;
    }
    async createApplication(application) {
        const applicationRef = this.database.collection('loan_applications').doc(application.id);
        const historyRef = applicationRef.collection('status_history').doc(randomUUID());
        const batch = this.database.batch();
        batch.create(applicationRef, application);
        batch.create(historyRef, {
            id: historyRef.id,
            applicationId: application.id,
            actorUid: application.memberUid,
            action: 'APPLICATION_SUBMITTED',
            fromStatus: null,
            toStatus: 'SUBMITTED',
            note: application.memberMessage,
            createdAt: application.createdAt,
        });
        await batch.commit();
    }
    async getApplication(id) {
        const snapshot = await this.database.collection('loan_applications').doc(id).get();
        return snapshot.exists ? snapshot.data() : null;
    }
    async listApplications(saccoId) {
        const snapshot = await this.database
            .collection('loan_applications')
            .where('saccoId', '==', saccoId)
            .limit(200)
            .get();
        return snapshot.docs.map((document) => document.data())
            .sort((left, right) => right.createdAt.localeCompare(left.createdAt));
    }
    async saveAssessment(id, assessment, actorUid) {
        if (!assessment)
            throw new Error('Assessment result is required.');
        const reference = this.database.collection('loan_applications').doc(id);
        return this.database.runTransaction(async (transaction) => {
            const snapshot = await transaction.get(reference);
            if (!snapshot.exists)
                throw applicationNotFound();
            const current = snapshot.data();
            if (!['SUBMITTED', 'UNDER_REVIEW'].includes(current.status)) {
                throw invalidTransition(current.status);
            }
            const updated = {
                ...current,
                latestAssessment: assessment,
                status: 'UNDER_REVIEW',
                updatedAt: new Date().toISOString(),
            };
            const now = updated.updatedAt;
            const historyRef = reference.collection('status_history').doc(randomUUID());
            const assessmentRef = reference.collection('assessments').doc(assessment.id);
            transaction.create(assessmentRef, assessment);
            transaction.update(reference, {
                latestAssessment: assessment,
                status: updated.status,
                updatedAt: now,
            });
            transaction.create(historyRef, {
                id: historyRef.id,
                applicationId: id,
                actorUid,
                action: 'UNDERWRITING_ASSESSMENT_RECORDED',
                fromStatus: current.status,
                toStatus: updated.status,
                note: assessment.explanation,
                createdAt: now,
            });
            return updated;
        });
    }
    async transition(id, expectedStatuses, status, actorUid, note) {
        const reference = this.database.collection('loan_applications').doc(id);
        return this.database.runTransaction(async (transaction) => {
            const snapshot = await transaction.get(reference);
            if (!snapshot.exists)
                throw applicationNotFound();
            const current = snapshot.data();
            if (!expectedStatuses.includes(current.status))
                throw invalidTransition(current.status);
            if ((status === 'APPROVED' || status === 'REJECTED') &&
                current.recommendedByUid === actorUid) {
                throw Object.assign(new Error('The person who recommended this application cannot record its committee decision.'), { statusCode: 409 });
            }
            const now = new Date().toISOString();
            const updated = {
                ...current,
                status,
                ...(status === 'RECOMMENDED'
                    ? { recommendedByUid: actorUid }
                    : status === 'SUBMITTED'
                        ? { recommendedByUid: null }
                        : {}),
                ...(actorUid === current.memberUid
                    ? { memberMessage: `${current.memberMessage}\n\nAdditional information: ${note}`.trim() }
                    : { officerNote: note }),
                updatedAt: now,
            };
            const historyRef = reference.collection('status_history').doc(randomUUID());
            transaction.update(reference, {
                status,
                ...(status === 'RECOMMENDED'
                    ? { recommendedByUid: actorUid }
                    : status === 'SUBMITTED'
                        ? { recommendedByUid: null }
                        : {}),
                ...(actorUid === current.memberUid
                    ? { memberMessage: updated.memberMessage }
                    : { officerNote: note }),
                updatedAt: now,
            });
            transaction.create(historyRef, {
                id: historyRef.id,
                applicationId: id,
                actorUid,
                action: 'STATUS_CHANGED',
                fromStatus: current.status,
                toStatus: status,
                note,
                createdAt: now,
            });
            return updated;
        });
    }
    async getHistory(id) {
        const snapshot = await this.database
            .collection('loan_applications')
            .doc(id)
            .collection('status_history')
            .orderBy('createdAt', 'asc')
            .get();
        return snapshot.docs.map((document) => document.data());
    }
    async getMemberProfile(uid) {
        const snapshot = await this.database.collection('member_profiles').doc(uid).get();
        return snapshot.exists ? snapshot.data() : null;
    }
    async saveMemberProfile(profile) {
        await this.database.collection('member_profiles').doc(profile.uid).set(profile);
    }
}
