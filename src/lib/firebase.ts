import {
  getApp,
  getApps,
  initializeApp,
  type FirebaseOptions,
} from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore/lite";

function requireConfigValue(value: string | undefined, key: string) {
  if (!value?.trim()) {
    throw new Error(
      `Firebase is not configured. Set ${key} and the other VITE_FIREBASE_* values.`,
    );
  }

  return value.trim();
}

function getFirebaseConfig(): FirebaseOptions {
  const optionalConfig: Partial<FirebaseOptions> = {};
  const storageBucket = import.meta.env.VITE_FIREBASE_STORAGE_BUCKET?.trim();
  const messagingSenderId =
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID?.trim();
  const measurementId = import.meta.env.VITE_FIREBASE_MEASUREMENT_ID?.trim();

  if (storageBucket) optionalConfig.storageBucket = storageBucket;
  if (messagingSenderId) optionalConfig.messagingSenderId = messagingSenderId;
  if (measurementId) optionalConfig.measurementId = measurementId;

  return {
    apiKey: requireConfigValue(
      import.meta.env.VITE_FIREBASE_API_KEY,
      "VITE_FIREBASE_API_KEY",
    ),
    authDomain: requireConfigValue(
      import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
      "VITE_FIREBASE_AUTH_DOMAIN",
    ),
    projectId: requireConfigValue(
      import.meta.env.VITE_FIREBASE_PROJECT_ID,
      "VITE_FIREBASE_PROJECT_ID",
    ),
    appId: requireConfigValue(
      import.meta.env.VITE_FIREBASE_APP_ID,
      "VITE_FIREBASE_APP_ID",
    ),
    ...optionalConfig,
  };
}

function getFirebaseApp() {
  const config = getFirebaseConfig();
  return getApps().length ? getApp() : initializeApp(config);
}

export function getFirebaseServices() {
  const app = getFirebaseApp();
  return {
    auth: getAuth(app),
    db: getFirestore(app),
  };
}

export async function initializeFirebaseAnalytics() {
  if (!import.meta.env.VITE_FIREBASE_MEASUREMENT_ID?.trim()) {
    return false;
  }

  if (!(await isSupported())) {
    return false;
  }

  getAnalytics(getFirebaseApp());
  return true;
}
