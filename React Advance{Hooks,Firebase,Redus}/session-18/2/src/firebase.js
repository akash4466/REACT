import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { firebaseConfig } from './config';

const keys = ['apiKey', 'authDomain', 'projectId', 'storageBucket', 'messagingSenderId', 'appId'];
let app = null;
let db = null;
if (keys.every((k) => Boolean(firebaseConfig[k]))) {
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
}
export { app, db };
