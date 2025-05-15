
import { initializeApp, getApp, getApps, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth, initializeAuth, browserLocalPersistence } from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

let app: FirebaseApp;
let authInstance: Auth;

// Check for critical Firebase configuration
if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
  console.error(
    "CRITICAL FIREBASE CONFIG ERROR: Firebase API Key or Project ID is missing. " +
    "Please ensure NEXT_PUBLIC_FIREBASE_API_KEY and NEXT_PUBLIC_FIREBASE_PROJECT_ID are correctly set in your .env file. " +
    "Then, restart your Next.js development server. Firebase features will not work without these."
  );
  // Note: Firebase will still attempt to initialize below and will likely throw its own more specific error in the browser.
  // This console message provides an earlier, server-side warning.
}

if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

// Initialize Auth, ensuring it's client-side for browser persistence
if (typeof window !== "undefined") {
  // Use initializeAuth for client-side to explicitly set persistence
  authInstance = initializeAuth(app, {
    persistence: browserLocalPersistence,
  });
} else {
  // Fallback for server-side (auth operations are primarily client-side in this app)
  // This branch might be less common for typical auth flows in Next.js App Router.
  authInstance = getAuth(app);
}

export { app, authInstance as auth };
