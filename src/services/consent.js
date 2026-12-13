/**
 * Gestión del consentimiento de cookies y almacenamiento equivalente.
 *
 * La única categoría opcional es la analítica: sin consentimiento guardado,
 * Firebase Analytics no se carga. Las tecnologías necesarias para que el
 * usuario pueda valorar, comentar o descargar no requieren consentimiento
 * porque son imprescindibles para prestar la función que el usuario pide.
 */

export const CONSENT_STORAGE_KEY = "appsem_consent_v1";
export const CONSENT_VERSION = 1;
export const CONSENT_CHANGE_EVENT = "appsem:consent-change";
export const OPEN_CONSENT_EVENT = "appsem:open-consent";

export const DEFAULT_CONSENT = Object.freeze({
  necessary: true,
  analytics: false
});

function withVersion(consent) {
  return {
    version: CONSENT_VERSION,
    necessary: true,
    analytics: Boolean(consent?.analytics),
    updatedAt: new Date().toISOString()
  };
}

/**
 * Devuelve el consentimiento guardado o `null` si el usuario aún no decide.
 * Nunca lanza excepciones: si el almacenamiento está bloqueado, se trata como
 * "sin decisión" y no se activa la analítica.
 */
export function readConsent() {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;

    const stored = JSON.parse(raw);
    if (!stored || stored.version !== CONSENT_VERSION) return null;

    return { necessary: true, analytics: Boolean(stored.analytics) };
  } catch {
    return null;
  }
}

export function hasConsentDecision() {
  return readConsent() !== null;
}

export function hasAnalyticsConsent() {
  return Boolean(readConsent()?.analytics);
}

/**
 * Guarda la decisión del usuario y notifica a la aplicación.
 * @param {{ analytics: boolean }} consent
 */
export function saveConsent(consent) {
  if (typeof window === "undefined") return DEFAULT_CONSENT;

  const stored = withVersion(consent);

  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(stored));
  } catch {
    // Sin almacenamiento disponible: la preferencia vale solo para esta visita.
  }

  try {
    window.dispatchEvent(
      new CustomEvent(CONSENT_CHANGE_EVENT, {
        detail: { necessary: true, analytics: stored.analytics }
      })
    );
  } catch {
    // Entornos sin CustomEvent: se ignora el aviso.
  }

  return { necessary: true, analytics: stored.analytics };
}

/** Abre el panel de preferencias desde cualquier enlace o botón. */
export function openConsentSettings() {
  if (typeof window === "undefined") return;

  try {
    window.dispatchEvent(new CustomEvent(OPEN_CONSENT_EVENT));
  } catch {
    // Sin soporte de eventos no se puede abrir el panel.
  }
}

/** Suscripción al cambio de consentimiento. Devuelve la función de limpieza. */
export function subscribeToConsent(listener) {
  if (typeof window === "undefined") return () => {};

  const handler = (event) => listener(event.detail);
  window.addEventListener(CONSENT_CHANGE_EVENT, handler);

  return () => window.removeEventListener(CONSENT_CHANGE_EVENT, handler);
}

/**
 * Borra, en la medida de lo posible, las cookies de Google Analytics del host
 * actual. Se usa al retirar el consentimiento después de haberlo otorgado.
 */
export function purgeAnalyticsCookies() {
  if (typeof document === "undefined") return;

  const host = window.location.hostname;
  const domains = ["", host, `.${host}`];
  const paths = ["/", "/apps"];

  document.cookie
    .split(";")
    .map((cookie) => cookie.split("=")[0].trim())
    .filter((name) => name === "_ga" || name.startsWith("_ga_"))
    .forEach((name) => {
      domains.forEach((domain) => {
        paths.forEach((path) => {
          const domainPart = domain ? `; domain=${domain}` : "";
          document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=${path}${domainPart}`;
        });
      });
    });
}
