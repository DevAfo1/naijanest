import { getApp, getApps, initializeApp } from "firebase/app";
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

export function getFirebaseServices() {
  const config = {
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
  };

  const app = getApps().length ? getApp() : initializeApp(config);

  return {
    auth: getAuth(app),
    db: getFirestore(app),
  };
}
