import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  initializeAuth,
  getAuth,
  Auth,
  // @ts-expect-error - getReactNativePersistence exists at runtime (RN build of firebase/auth) but is missing from the published types
  getReactNativePersistence,
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';

const extra = (Constants.expoConfig?.extra ?? {}) as Record<string, string | undefined>;

const rawApiKey = process.env.EXPO_PUBLIC_FIREBASE_API_KEY || extra.firebaseApiKey;
const rawProjectId = process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || extra.firebaseProjectId;

export const isFirebaseConfigured = Boolean(rawApiKey && rawProjectId);

// Firebase's SDK can throw on `undefined` config fields (vs. a plain string), so when the app
// hasn't been configured yet (.env not filled in) we fall back to harmless placeholder strings.
// This keeps app startup crash-free; any actual network calls will just fail silently, which the
// rest of the app already handles via onSnapshot/catch error callbacks.
const firebaseConfig = {
  apiKey: rawApiKey || 'not-configured',
  authDomain: (process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || extra.firebaseAuthDomain) ?? 'not-configured',
  projectId: rawProjectId || 'not-configured',
  storageBucket: (process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || extra.firebaseStorageBucket) ?? 'not-configured',
  messagingSenderId:
    (process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || extra.firebaseMessagingSenderId) ?? 'not-configured',
  appId: (process.env.EXPO_PUBLIC_FIREBASE_APP_ID || extra.firebaseAppId) ?? 'not-configured',
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

let auth: Auth;
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage),
  });
} catch {
  // initializeAuth throws if it was already called (e.g. fast refresh) - fall back to the existing instance
  auth = getAuth(app);
}

export const firebaseAuth = auth;
export const firestore = getFirestore(app);
export const storage = getStorage(app);
export default app;
