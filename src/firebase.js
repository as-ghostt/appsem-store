import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDOqThC4Cvtm_7WFBlFpkPppWN7xfqgVIc",
  authDomain: "webs-8b1bf.firebaseapp.com",
  projectId: "webs-8b1bf",
  storageBucket: "webs-8b1bf.firebasestorage.app",
  messagingSenderId: "459642066534",
  appId: "1:459642066534:web:8833cee25d4c2ee4cfffa7",
  measurementId: "G-HSFHP78TM0"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

let analyticsRequest = null;

/**
 * Firebase Analytics se carga en un chunk aparte y solo cuando el usuario dio
 * consentimiento. Sin consentimiento no se descarga el SDK de medición ni se
 * envían eventos a Google.
 */
export function enableAnalytics() {
  if (analyticsRequest) return analyticsRequest;

  analyticsRequest = import("firebase/analytics")
    .then(async ({ getAnalytics, isSupported }) => {
      const supported = await isSupported();
      if (!supported) return null;
      return getAnalytics(app);
    })
    .catch((error) => {
      console.warn("No se pudo iniciar la analítica:", error?.message || error);
      return null;
    });

  return analyticsRequest;
}

export default app;
