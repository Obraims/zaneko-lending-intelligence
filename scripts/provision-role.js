import 'dotenv/config';
import { provisionUserRole } from '../src/server/firebaseAdmin.js';

const validRoles = ['MEMBER', 'CREDIT_OFFICER', 'LOAN_COMMITTEE', 'SACCO_ADMIN', 'DEMO_VIEWER'];
const [uid, role, saccoId] = process.argv.slice(2);

if (!uid || !role || !saccoId || !validRoles.includes(role)) {
    console.error(
        'Usage: npm run provision:role -- <firebase-uid> <MEMBER|CREDIT_OFFICER|LOAN_COMMITTEE|SACCO_ADMIN|DEMO_VIEWER> <sacco-id>',
    );
    process.exitCode = 1;
} else {
    void provisionUserRole(uid, role, saccoId)
        .then(() => console.log(`Assigned ${role} to ${uid} for SACCO ${saccoId}.`))
        .catch((error) => {
            console.error('Could not provision Firebase custom claims:', error);
            process.exitCode = 1;
        });
}
