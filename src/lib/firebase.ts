import {
  getApp,
  getApps,
  initializeApp,
  type FirebaseOptions,
} from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore/lite";

const defaultFirebaseConfig: FirebaseOptions = {
  apiKey: "AIzaSyB77FxL-gULNMra9tRTAnb4Zg1cGWk6AZc",
  authDomain: "naijanest-a5a18.firebaseapp.com",
  projectId: "naijanest-a5a18",
  storageBucket: "naijanest-a5a18.firebasestorage.app",
  messagingSenderId: "189341727756",
  appId: "1:189341727756:web:972a50bb977e0b48d34229",
  measurementId: "G-RC83385N3E",
};

function getFirebaseConfig(): FirebaseOptions {
  return {
    apiKey:
      import.meta.env.VITE_FIREBASE_API_KEY?.trim() ||
      defaultFirebaseConfig.apiKey,
    authDomain:
      import.meta.env.VITE_FIREBASE_AUTH_DOMAIN?.trim() ||
      defaultFirebaseConfig.authDomain,
    projectId:
      import.meta.env.VITE_FIREBASE_PROJECT_ID?.trim() ||
      defaultFirebaseConfig.projectId,
    storageBucket:
      import.meta.env.VITE_FIREBASE_STORAGE_BUCKET?.trim() ||
      defaultFirebaseConfig.storageBucket,
    messagingSenderId:
      import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID?.trim() ||
      defaultFirebaseConfig.messagingSenderId,
    appId:
      import.meta.env.VITE_FIREBASE_APP_ID?.trim() || defaultFirebaseConfig.appId,
    measurementId:
      import.meta.env.VITE_FIREBASE_MEASUREMENT_ID?.trim() ||
      defaultFirebaseConfig.measurementId,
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
  if (!(await isSupported())) {
    return false;
  }

  getAnalytics(getFirebaseApp());
  return true;
}
