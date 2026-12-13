/**
 * Datos institucionales y legales de la tienda.
 *
 * Punto único de verdad para el correo de soporte, la versión de los
 * documentos y la identificación del titular.
 */

export const SITE_NAME = "Appsem Store";

export const SITE_URL = (
  import.meta.env.VITE_PUBLIC_SITE_ORIGIN || "https://appsem-store.pages.dev"
).replace(/\/$/, "");

/** Correo oficial único de soporte, privacidad y consultas. */
export const SUPPORT_EMAIL = "support.apps.amt@gmail.com";

/** Tiempo habitual de primera respuesta que se comunica al público. */
export const SUPPORT_RESPONSE_TIME = "1 a 3 días hábiles";

/** Titular del sitio (nombre comercial). */
export const LEGAL_OWNER = "AppsMart Technology";

/** Descripción del titular que se muestra en los documentos legales. */
export const LEGAL_OWNER_DESCRIPTION =
  "marca de un desarrollador independiente con actividad en Perú";

export const LEGAL_COUNTRY = "Perú";

/** Versión y fecha comunes a todos los documentos legales. */
export const LEGAL_DOC_VERSION = "2.1";
export const LEGAL_UPDATED = "13 de diciembre de 2026";
export const LEGAL_UPDATED_ISO = "2026-12-13";

/** Sitio del desarrollador. */
export const DEVELOPER_WEBSITE = "https://appsmart-technology.vercel.app";

/** URL pública del correo oficial. */
export const SUPPORT_EMAIL_HREF = `mailto:${SUPPORT_EMAIL}`;

/** Proveedor de alojamiento y verificación anti-bot. */
export const HOSTING_PROVIDER = "Cloudflare Pages";
