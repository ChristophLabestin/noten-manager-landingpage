import type { Analytics } from "firebase/analytics";
import type { FirebaseApp } from "firebase/app";

type FirebaseAnalyticsConfig = {
  apiKey?: string;
  authDomain?: string;
  projectId?: string;
  storageBucket?: string;
  messagingSenderId?: string;
  appId?: string;
  measurementId?: string;
};
type AnalyticsModule = typeof import("firebase/analytics");
type AppModule = typeof import("firebase/app");

const requiredConfigKeys: Array<keyof FirebaseAnalyticsConfig> = [
  "apiKey",
  "projectId",
  "appId",
  "measurementId",
];

let firebaseConfig: FirebaseAnalyticsConfig | null = null;
let configPromise: Promise<FirebaseAnalyticsConfig | null> | null = null;

let firebaseApp: FirebaseApp | null = null;
let analyticsInstance: Analytics | null = null;
let analyticsPromise: Promise<Analytics | null> | null = null;
let warnedConfigMissing = false;
let analyticsModule: AnalyticsModule | null = null;

const isBrowser = typeof window !== "undefined";
let appModulePromise: Promise<AppModule | null> | null = null;
let analyticsModulePromise: Promise<AnalyticsModule | null> | null = null;

async function loadAppModule(): Promise<AppModule | null> {
  if (appModulePromise) return appModulePromise;
  appModulePromise = import("firebase/app").catch(() => null);
  return appModulePromise;
}

async function loadAnalyticsModule(): Promise<AnalyticsModule | null> {
  if (analyticsModulePromise) return analyticsModulePromise;
  analyticsModulePromise = import("firebase/analytics").catch(() => null);
  return analyticsModulePromise;
}

function readEnvConfig(): FirebaseAnalyticsConfig {
  return {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
    measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
  };
}

function hasAnalyticsConfig(cfg: FirebaseAnalyticsConfig | null | undefined) {
  if (!cfg) return false;
  return requiredConfigKeys.every((key) => Boolean(cfg[key]));
}

async function loadRemoteConfig(): Promise<FirebaseAnalyticsConfig | null> {
  if (!isBrowser) return null;
  try {
    const res = await fetch("/__/firebase/init.json", { cache: "no-store" });
    if (!res.ok) return null;
    const json = await res.json();
    return json || null;
  } catch {
    return null;
  }
}

async function resolveConfig(): Promise<FirebaseAnalyticsConfig | null> {
  if (firebaseConfig && hasAnalyticsConfig(firebaseConfig)) return firebaseConfig;
  if (configPromise) return configPromise;

  configPromise = (async () => {
    const envCfg = readEnvConfig();
    if (hasAnalyticsConfig(envCfg)) {
      firebaseConfig = envCfg;
      return firebaseConfig;
    }

    const remoteCfg = await loadRemoteConfig();
    if (hasAnalyticsConfig(remoteCfg)) {
      firebaseConfig = remoteCfg;
      return firebaseConfig;
    }

    if (!warnedConfigMissing) {
      console.warn("[analytics] Firebase-Konfiguration unvollständig. Setze VITE_FIREBASE_* oder stelle /__/firebase/init.json bereit.");
      warnedConfigMissing = true;
    }
    firebaseConfig = null;
    return null;
  })();

  return configPromise;
}

async function ensureApp(): Promise<FirebaseApp | null> {
  if (firebaseApp) return firebaseApp;
  const appMod = await loadAppModule();
  if (!appMod) return null;
  const cfg = await resolveConfig();
  if (!cfg) return null;
  firebaseApp = appMod.getApps()[0] ?? appMod.initializeApp(cfg);
  return firebaseApp;
}

export async function startAnalytics(): Promise<Analytics | null> {
  if (!isBrowser) return null;

  const app = await ensureApp();
  if (!app) return null;

  if (analyticsPromise) {
    if (analyticsInstance && analyticsModule) {
      analyticsModule.setAnalyticsCollectionEnabled(analyticsInstance, true);
    }
    return analyticsPromise;
  }

  analyticsPromise = (async () => {
    const analyticsMod = await loadAnalyticsModule();
    if (!analyticsMod) return null;
    analyticsModule = analyticsMod;

    const supported = await analyticsMod.isSupported().catch(() => false);
    if (!supported) return null;

    const analytics = analyticsMod.getAnalytics(app);
    analyticsMod.setAnalyticsCollectionEnabled(analytics, true);
    analyticsInstance = analytics;
    return analytics;
  })();

  return analyticsPromise;
}

export function disableAnalytics() {
  if (analyticsInstance && analyticsModule) {
    analyticsModule.setAnalyticsCollectionEnabled(analyticsInstance, false);
  }
}

export async function trackPageView(path: string, title?: string, analyticsRef?: Analytics | null) {
  if (!isBrowser) return;

  const analytics = analyticsRef ?? analyticsInstance ?? (analyticsPromise ? await analyticsPromise : null);
  if (!analytics || !analyticsModule) return;

  analyticsModule.logEvent(analytics, "page_view", {
    page_path: path,
    page_title: title ?? document.title,
    page_location: window.location.href,
  });
}
