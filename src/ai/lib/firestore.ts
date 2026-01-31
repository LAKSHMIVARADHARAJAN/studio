/**
 * @fileoverview Server-side Firestore access.
 *
 * This file provides a server-side instance of the Firestore database.
 * It uses the Firebase client SDK, as per project constraints, but is
 * intended for use in server environments like Genkit flows and tools.
 *
 * It initializes the Firebase app if it hasn't been initialized already.
 */

import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getFirestore, Firestore } from 'firebase/firestore';
import { firebaseConfig } from '@/firebase/config';

let app: FirebaseApp;
let db: Firestore;

// Ensure Firebase is initialized, but only once.
if (!getApps().length) {
  // In a server or local development environment, we initialize with the config.
  app = initializeApp(firebaseConfig);
} else {
  // If already initialized, get the existing app instance.
  app = getApp();
}

db = getFirestore(app);

export { db };
