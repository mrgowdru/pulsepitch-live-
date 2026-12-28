"use client";

import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  OAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { getFirebaseAuth, getFirebaseDb, isFirebaseConfigured } from "./firebaseClient";

export type AuthProviderKind = "google" | "apple" | "microsoft" | "email";

export interface CloudUserPayload {
  profile?: Record<string, unknown>;
  appearance?: Record<string, unknown>;
  myCricketTeam?: unknown[];
  myFootballTeam?: unknown[];
  favorites?: string[];
  timeZone?: string;
  physicsMode?: string;
  updatedAt: string;
}

export function subscribeAuth(cb: (user: User | null) => void): () => void {
  const auth = getFirebaseAuth();
  if (!auth) {
    cb(null);
    return () => {};
  }
  return onAuthStateChanged(auth, cb);
}

export async function signInWithProvider(kind: Exclude<AuthProviderKind, "email">): Promise<User> {
  const auth = getFirebaseAuth();
  if (!auth) throw new Error("Firebase Auth is not configured yet on this deployment.");
  const provider =
    kind === "google"
      ? new GoogleAuthProvider()
      : kind === "apple"
        ? new OAuthProvider("apple.com")
        : new OAuthProvider("microsoft.com");
  const cred = await signInWithPopup(auth, provider);
  return cred.user;
}

export async function signInEmail(email: string, password: string, createAccount: boolean): Promise<User> {
  const auth = getFirebaseAuth();
  if (!auth) throw new Error("Firebase Auth is not configured yet on this deployment.");
  const cred = createAccount
    ? await createUserWithEmailAndPassword(auth, email, password)
    : await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

export async function signOutAccount(): Promise<void> {
  const auth = getFirebaseAuth();
  if (auth) await signOut(auth);
}

export async function saveCloudUserData(uid: string, payload: CloudUserPayload): Promise<boolean> {
  const db = getFirebaseDb();
  if (!db) return false;
  await setDoc(doc(db, "users", uid), payload, { merge: true });
  return true;
}

export async function loadCloudUserData(uid: string): Promise<CloudUserPayload | null> {
  const db = getFirebaseDb();
  if (!db) return null;
  const snap = await getDoc(doc(db, "users", uid));
  return snap.exists() ? (snap.data() as CloudUserPayload) : null;
}

export { isFirebaseConfigured };
