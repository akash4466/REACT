import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { firebaseConfig } from './config';

const ENV_MAP = {
  apiKey: 'VITE_FIREBASE_API_KEY',
  authDomain: 'VITE_FIREBASE_AUTH_DOMAIN',
  projectId: 'VITE_FIREBASE_PROJECT_ID',
  storageBucket: 'VITE_FIREBASE_STORAGE_BUCKET',
  messagingSenderId: 'VITE_FIREBASE_MESSAGING_SENDER_ID',
  appId: 'VITE_FIREBASE_APP_ID',
};

export function getMissingConfig() {
  return Object.entries(ENV_MAP)
    .filter(([key]) => !firebaseConfig[key])
    .map(([, envName]) => envName);
}

let app = null;
let db = null;

if (getMissingConfig().length === 0) {
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
}

export { app, db };
