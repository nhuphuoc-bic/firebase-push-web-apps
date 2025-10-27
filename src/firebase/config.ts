import { FirebaseOptions, initializeApp, type FirebaseApp } from 'firebase/app';
import { getMessaging, type Messaging } from 'firebase/messaging';

let app: FirebaseApp;
let messaging: Messaging | null = null;

export function initializeFirebase(): FirebaseApp {
  if (app) {
    return app;
  }

  const firebaseConfig: FirebaseOptions = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
  };

  app = initializeApp(firebaseConfig);
  return app;
}

export function getFirebaseMessaging(): Messaging {
  if (messaging) {
    return messaging;
  }

  const app = initializeFirebase();
  messaging = getMessaging(app);
  return messaging;
}

