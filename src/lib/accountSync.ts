"use client";

import {
  createUserWithEmailAndPassword,
  FacebookAuthProvider,
  getRedirectResult,
  GithubAuthProvider,
  GoogleAuthProvider,
  isSignInWithEmailLink,
  linkWithPopup,
  OAuthProvider,
  onAuthStateChanged,
  sendSignInLinkToEmail,
  signInWithEmailAndPassword,
  signInWithEmailLink,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  TwitterAuthProvider,
  type AuthProvider,
  type User,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { getFirebaseAuth, getFirebaseDb, isFirebaseConfigured } from "./firebaseClient";

export type SocialProviderKind =
  | "google"
  | "apple"
  | "microsoft"
  | "github"
  | "twitter"
  | "facebook"
  | "yahoo";

export type AuthProviderKind = SocialProviderKind | "sso" | "magic-link" | "email";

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

const MAGIC_EMAIL_KEY = "pp_magic_link_email";

function buildProvider(kind: SocialProviderKind): AuthProvider {
  switch (kind) {
    case "google": {
      const p = new GoogleAuthProvider();
      p.setCustomParameters({ prompt: "select_account" });
      return p;
    }
    case "apple": {
      const p = new OAuthProvider("apple.com");
      p.addScope("email");
      p.addScope("name");
      return p;
    }
    case "microsoft": {
      const p = new OAuthProvider("microsoft.com");
      p.setCustomParameters({ prompt: "select_account" });
      return p;
    }
    case "github":
      return new GithubAuthProvider();
    case "twitter":
      return new TwitterAuthProvider();
    case "facebook":
      return new FacebookAuthProvider();
    case "yahoo": {
      const p = new OAuthProvider("yahoo.com");
      p.addScope("email");
      return p;
    }
  }
}

export function formatAuthError(err: unknown): string {
  const code = (err as { code?: string })?.code || "";
  if (code === "auth/unauthorized-domain") {
    return "This domain isn't authorized yet in Firebase Console → Authentication → Settings → Authorized domains.";
  }
  if (code === "auth/operation-not-allowed") {
    return "This sign-in provider isn't enabled yet in Firebase Console → Authentication → Sign-in method.";
  }
  if (code === "auth/account-exists-with-different-credential") {
    return "An account already exists with this email using a different provider. Sign in with that provider first, then link this one.";
  }
  if (code === "auth/popup-closed-by-user") {
    return "Sign-in popup was closed before completing authentication.";
  }
  if (code === "auth/invalid-credential" || code === "auth/wrong-password") {
    return "Invalid email or password.";
  }
  if (code === "auth/email-already-in-use") {
    return "An account with this email already exists. Switch to Sign In instead.";
  }
  if (code === "auth/weak-password") {
    return "Password must be at least 6 characters.";
  }
  if (err instanceof Error) return err.message;
  return "Authentication failed. Please try again.";
}

export function subscribeAuth(cb: (user: User | null) => void): () => void {
  const auth = getFirebaseAuth();
  if (!auth) {
    cb(null);
    return () => {};
  }
  return onAuthStateChanged(auth, cb);
}

/**
 * Completes any pending OAuth redirect OR passwordless email magic-link sign-in on page load.
 */
export async function completePendingAuthFlows(): Promise<User | null> {
  const auth = getFirebaseAuth();
  if (!auth) return null;

  try {
    const redirectRes = await getRedirectResult(auth);
    if (redirectRes?.user) return redirectRes.user;
  } catch {
    // Ignore empty/cancelled redirect state
  }

  try {
    if (typeof window !== "undefined" && isSignInWithEmailLink(auth, window.location.href)) {
      let email = window.localStorage.getItem(MAGIC_EMAIL_KEY) || "";
      if (!email) email = window.prompt("Confirm your email to complete sign-in:") || "";
      if (email) {
        const res = await signInWithEmailLink(auth, email, window.location.href);
        window.localStorage.removeItem(MAGIC_EMAIL_KEY);
        return res.user;
      }
    }
  } catch {
    // Handled gracefully
  }

  return null;
}

/**
 * Federated social login with automatic redirect fallback if browser blocks popups.
 */
export async function signInWithSocial(kind: SocialProviderKind): Promise<User | "redirect"> {
  const auth = getFirebaseAuth();
  if (!auth) {
    throw new Error("Cloud SSO is waiting for Firebase Auth configuration.");
  }
  const provider = buildProvider(kind);
  try {
    const cred = await signInWithPopup(auth, provider);
    return cred.user;
  } catch (err) {
    const code = (err as { code?: string })?.code || "";
    if (code === "auth/popup-blocked" || code === "auth/cancelled-popup-request") {
      await signInWithRedirect(auth, provider);
      return "redirect";
    }
    throw err;
  }
}

/**
 * Enterprise SSO login via any SAML 2.0 ("saml.<id>") or OpenID Connect ("oidc.<id>") provider configured in Firebase.
 */
export async function signInWithEnterpriseSSO(providerId: string): Promise<User | "redirect"> {
  const auth = getFirebaseAuth();
  if (!auth) {
    throw new Error("Enterprise SSO requires Firebase Auth configuration.");
  }
  const trimmed = providerId.trim();
  if (!/^(saml|oidc)\.[a-z0-9._-]+$/i.test(trimmed)) {
    throw new Error('Enter a valid SSO provider ID (e.g. "saml.company-okta" or "oidc.azure-ad").');
  }
  const provider = new OAuthProvider(trimmed);
  try {
    const cred = await signInWithPopup(auth, provider);
    return cred.user;
  } catch (err) {
    const code = (err as { code?: string })?.code || "";
    if (code === "auth/popup-blocked") {
      await signInWithRedirect(auth, provider);
      return "redirect";
    }
    throw err;
  }
}

/**
 * Links an additional social provider to the currently signed-in account (multi-provider federated identity).
 */
export async function linkSocialProvider(kind: SocialProviderKind): Promise<User> {
  const auth = getFirebaseAuth();
  if (!auth || !auth.currentUser) {
    throw new Error("Sign in first before linking another identity provider.");
  }
  const cred = await linkWithPopup(auth.currentUser, buildProvider(kind));
  return cred.user;
}

/**
 * Passwordless Magic Link sign-in sent straight to the user's inbox.
 */
export async function sendMagicLink(email: string): Promise<void> {
  const auth = getFirebaseAuth();
  if (!auth) {
    throw new Error("Magic Link sign-in requires Firebase Auth configuration.");
  }
  const url = typeof window !== "undefined" ? `${window.location.origin}/` : "https://pulsepitch-live.vercel.app/";
  await sendSignInLinkToEmail(auth, email, { url, handleCodeInApp: true });
  if (typeof window !== "undefined") {
    window.localStorage.setItem(MAGIC_EMAIL_KEY, email);
  }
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
