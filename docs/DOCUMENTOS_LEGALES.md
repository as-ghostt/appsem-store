# Documentos legales y cumplimiento

Guía de mantenimiento de la documentación legal de Appsem Store. La tienda tiene
dos niveles de documentos: los de la **tienda** (React) y los de **cada
aplicación** (HTML estático en `public/apps/`).

## 1. Documentos de la tienda

Todos usan el envoltorio `src/components/LegalPage.jsx`, que aplica el SEO, el
número de versión, la fecha común y el bloque de contacto.

| Ruta | Archivo | Contenido |
| --- | --- | --- |
| `/aviso-legal` | `src/pages/LegalNotice.jsx` | Identificación del titular, objeto, propiedad intelectual, responsabilidad y ley aplicable |
| `/privacy` | `src/pages/Privacy.jsx` | Datos tratados, finalidades, base legal, conservación, destinatarios, transferencias, derechos y eliminación |
| `/cookies` | `src/pages/Cookies.jsx` | Tabla de almacenamiento y cookies, consentimiento y cómo revocarlo |
| `/terms` | `src/pages/Terms.jsx` | Uso permitido, contenido de usuarios, moderación, descargas, responsabilidad y jurisdicción |
| `/libro-de-reclamaciones` | `src/pages/Claims.jsx` | Formulario de reclamo/queja, constancia con código y plazo de 30 días calendario |
| `/seguridad` | `src/pages/Security.jsx` | Alcance del programa, cómo reportar, plazos y divulgación coordinada |
| `/about`, `/contact` | `src/pages/About.jsx`, `Contact.jsx` | Información institucional y canales de atención |

La fecha y la versión se definen una sola vez en `src/config/site.js`
(`LEGAL_DOC_VERSION`, `LEGAL_UPDATED`). Al modificar cualquier documento hay que
subir ambos valores y actualizar la misma fecha en `docs`/README si se citan.

### Datos del titular pendientes

En `src/config/site.js`:

```js
export const LEGAL_TAX_ID = "";  // RUC
export const LEGAL_ADDRESS = ""; // domicilio legal
```

Si están vacíos, los documentos indican que se facilitan por escrito a quien los
solicite. Complétalos en cuanto estén disponibles: se mostrarán automáticamente
en el aviso legal, la privacidad y el Libro de Reclamaciones.

### Correo oficial

Único canal: **support.apps.amt@gmail.com** (`SUPPORT_EMAIL` en
`src/config/site.js`). No debe existir ningún otro correo en la tienda ni en los
documentos de las aplicaciones.

## 2. Documentos por aplicación

Cada app publica sus documentos como HTML estático para poder enlazarlos desde
Google Play sin depender del JavaScript del catálogo:

```txt
public/apps/<slug>/politica-de-privacidad/index.html
public/apps/<slug>/terminos-de-servicio/index.html
public/apps/<slug>/aviso-legal/index.html
public/apps/<slug>/eliminacion-cuenta-y-datos/index.html   (si hay cuentas)
public/apps/<slug>/reporte-seguridad-vulnerabilidades/index.html
```

| App | Privacidad | Términos | Aviso legal | Eliminación | Seguridad |
| --- | --- | --- | --- | --- | --- |
| authpro | Sí | Sí | Sí | Sí | — |
| biblia-universal | Sí | Sí | Sí | Sí | Sí |
| biblia-universal-lite | Sí | Sí | Sí | Sí | Sí |
| botshow | Sí | Sí | Sí | Sí | — |
| screenpro | Sí | Sí | Sí | No aplica (sin cuentas) | — |
| una-palabra | Sí | Sí | Sí | Sí | Sí |
| verdad-o-reto | Sí | Sí | Sí | No aplica (sin cuentas) | — |

Reglas:

- La página de eliminación solo es obligatoria si la app permite crear cuenta.
- Los enlaces entre documentos deben ser rutas absolutas
  (`/apps/<slug>/<documento>/`) para que funcionen desde cualquier profundidad.
- Cada documento lleva `canonical`, `meta description`, `robots` y un único
  `<h1>`.
- Los enlaces legales que ve el usuario en la ficha salen de Firestore
  (`privacyPolicyUrl`, `termsUrl`, `legalNoticeUrl`, `accountDeletionUrl`,
  `securityReportUrl`). Si el campo está vacío, la ficha muestra un aviso.

## 3. Consentimiento de cookies

- Lógica y almacenamiento: `src/services/consent.js`.
- Interfaz: `src/components/CookieConsent.jsx`.
- Firebase Analytics solo se descarga si `analytics === true`
  (`enableAnalytics()` en `src/firebase.js`).
- La decisión se guarda en `localStorage` con la clave `appsem_consent_v1` y la
  versión `CONSENT_VERSION`. Si se cambia la versión, se vuelve a preguntar.
- El footer y la política de cookies pueden reabrir el panel
  (`openConsentSettings()`).

Si se activa Google AdSense o se añade cualquier otro script de terceros:

1. Añadir la categoría de consentimiento correspondiente al panel.
2. No cargar el script hasta que el usuario la acepte.
3. Actualizar la tabla de cookies de `src/pages/Cookies.jsx`.
4. Revisar la CSP en `public/_headers` y `vercel.json`.

## 4. Libro de Reclamaciones

`/libro-de-reclamaciones` genera una hoja de reclamación, un código de constancia
(`AR-AAAAMMDD-XXXXXX`) y un correo listo para enviar. **No persiste datos en el
servidor**: el registro se formaliza cuando el correo llega a la bandeja oficial.

Si se requiere una constancia numerada y almacenada automáticamente, hay que
añadir una Pages Function (por ejemplo `functions/api/claims.js`) con:

- validación y límite de peticiones,
- almacenamiento en Firestore,
- envío de correo transaccional desde un proveedor externo,
- respuesta al usuario con el número de registro.

Mientras eso no exista, no debe prometerse en la página una constancia
automática.

## 5. Checklist al publicar cambios legales

1. Actualizar `LEGAL_DOC_VERSION` y `LEGAL_UPDATED` si cambia el contenido.
2. Verificar que ninguna página usa un correo distinto del oficial.
3. Comprobar que los enlaces internos de los documentos por app resuelven.
4. `npm run lint` y `npm run build` (el build prerenderiza las rutas legales y
   regenera `sitemap.xml`).
5. Revisar que el footer muestra: aviso legal, privacidad, cookies, términos,
   libro de reclamaciones y preferencias de cookies.

## 6. Aviso

Esta guía describe cómo está implementada la documentación; no sustituye la
revisión de un abogado. Los textos están redactados para la actividad real del
sitio (catálogo informativo, valoraciones, comentarios y enlaces de descarga) y
deben revisarse si cambia el modelo de negocio, se activan pagos o se publican
aplicaciones de terceros.
