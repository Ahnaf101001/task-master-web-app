import { initializeApp } from 'firebase/app';
import { connectAuthEmulator, getAuth } from 'firebase/auth';

// Firebase web config is public by design: access is controlled by Authorized
// Domains and security rules. The fallbacks let a fresh clone build and run;
// set the VITE_FIREBASE_* variables (see .env.example) to use another project.
const env = import.meta.env;

const app = initializeApp({
    apiKey: env.VITE_FIREBASE_API_KEY || 'AIzaSyCMdMXkWb5ij9aOnSQWMbLSVnXSmElNDtI',
    authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || 'task-master-web-app.firebaseapp.com',
    projectId: env.VITE_FIREBASE_PROJECT_ID || 'task-master-web-app',
    storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET || 'task-master-web-app.appspot.com',
    messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID || '130084491300',
    appId: env.VITE_FIREBASE_APP_ID || '1:130084491300:web:6773aa75a085c6c221c8b1',
});

export const auth = getAuth(app);

if (env.VITE_AUTH_EMULATOR_URL) {
    connectAuthEmulator(auth, env.VITE_AUTH_EMULATOR_URL, { disableWarnings: true });
}
