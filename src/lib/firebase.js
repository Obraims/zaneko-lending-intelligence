import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';
const apiKey = import.meta.env.VITE_FIREBASE_API_KEY?.trim();
if (!apiKey) {
    throw new Error('Missing VITE_FIREBASE_API_KEY. Set it in the local or deployment environment.');
}
// The browser only uses Firebase Authentication. All Firestore access goes
// through the Express API (the Admin SDK), and firestore.rules denies every
// direct client read and write, so the Firestore client SDK is deliberately not bundled.
const app = initializeApp({ ...firebaseConfig, apiKey });
export const auth = getAuth(app);
