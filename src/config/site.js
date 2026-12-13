/**
 * Datos institucionales y legales de la tienda.
 *
 * Punto único de verdad: si cambia el correo de soporte, la versión de los
 * documentos o los datos del titular, se actualiza aquí y todas las páginas
 * legales, el footer y el formulario de reclamaciones quedan alineados.
 */

export const SITE_NAME = "Appsem Store";

export const SITE_URL = (
  import.meta.env.VITE_PUBLIC_SITE_ORIGIN || "https://appsem-store.pages.dev"
).replace(/\/$/, "");

/** Correo oficial único de soporte, privacidad y reclamaciones. */
export const SUPPORT_EMAIL = "support.apps.amt@gmail.com";

/** Tiempo habitual de primera respuesta que se comunica al público. */
export const SUPPORT_RESPONSE_TIME = "1 a 3 días hábiles";

/** Plazo legal máximo para responder un reclamo del Libro de Reclamaciones. */
export const CLAIM_RESPONSE_DAYS = 30;

/** Titular del sitio (nombre comercial). */
export const LEGAL_OWNER = "AppsMart Technology";

/** Descripción del titular que se muestra en los documentos legales. */
export const LEGAL_OWNER_DESCRIPTION =
  "marca de un desarrollador independiente con actividad en Perú";

/**
 * Datos de identificación formal del titular.
 * Complétalos cuando estén disponibles: al rellenarlos aparecen automáticamente
 * en el aviso legal y en el Libro de Reclamaciones. Si se dejan vacíos, los
 * documentos indican que se facilitan por escrito a quien los solicite.
 */
export const LEGAL_TAX_ID = ""; // RUC o documento de identificación fiscal
export const LEGAL_ADDRESS = ""; // Domicilio legal
export const LEGAL_COUNTRY = "Perú";

/** Versión y fecha comunes a todos los documentos legales. */
export const LEGAL_DOC_VERSION = "2.0";
export const LEGAL_UPDATED = "13 de diciembre de 2026";
export const LEGAL_UPDATED_ISO = "2026-12-13";

/** Sitio del desarrollador. */
export const DEVELOPER_WEBSITE = "https://appsmart-technology.vercel.app";

/** URL pública del correo oficial. */
export const SUPPORT_EMAIL_HREF = `mailto:${SUPPORT_EMAIL}`;

/** Destinatario de Cloudflare Turnstile y de los registros técnicos. */
export const HOSTING_PROVIDER = "Cloudflare Pages";
