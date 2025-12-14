// Import the functions you need from the SDKs you need
// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Your web app's Firebase configuration (provided)
const firebaseConfig = {
  apiKey: "AIzaSyCdxQQUHUgApdW2HK9M5jDREtSxITerYWg",
  authDomain: "recipe-4fef5.firebaseapp.com",
  projectId: "recipe-4fef5",
  storageBucket: "recipe-4fef5.firebasestorage.app",
  messagingSenderId: "868163684024",
  appId: "1:868163684024:web:33a91773feca988f05964d",
  measurementId: "G-X5NHM5DFXZ"
};

// Initialize Firebase app and common services
export const app = initializeApp(firebaseConfig);

// Analytics is browser-only; guard for environments without window
export let analytics = null;
try {
  if (typeof window !== 'undefined') {
    analytics = getAnalytics(app);
  }
} catch (e) {
  // Analytics may fail in some environments (e.g., disabled or SSR)
  // Keep the app functional even if analytics isn't available
  // eslint-disable-next-line no-console
  console.warn('Firebase analytics not initialized:', e?.message || e);
}

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;