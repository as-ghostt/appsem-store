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
| `/privacy` | `src/pages/Privacy.jsx` | Datos tratados, finalidades, base legal, conservación, destinatarios, transferencias y derechos |
| `/cookies` | `src/pages/Cookies.jsx` | Tabla de almacenamiento y cookies, consentimiento y cómo revocarlo |
| `/terms` | `src/pages/Terms.jsx` | Uso permitido, contenido de usuarios, moderación, descargas (Play y APK), responsabilidad y jurisdicción |
| `/seguridad` | `src/pages/Security.jsx` | Alcance del programa, cómo reportar, plazos y divulgación coordinada |
| `/about`, `/contact` | `src/pages/About.jsx`, `Contact.jsx` | Información institucional y canales de atención |

La fecha y la versión se definen una sola vez en `src/config/site.js`
(`LEGAL_DOC_VERSION`, `LEGAL_UPDATED`). Al modificar cualquier documento hay que
subir ambos valores.

### Identificación del titular

Los documentos muestran **nombre comercial (AppsMart Technology), país (Perú) y
correo oficial**. No se publican RUC ni domicilio:

- Google Play no los exige para publicar una aplicación; solo pide la URL de la
  política de privacidad y, si la app crea cuentas, una URL de eliminación de
  datos.
- La tienda es gratuita y no vende bienes ni servicios: no hay facturación,
  checkout ni contratación en el sitio.
- Publicar un domicilio personal de un desarrollador independiente expone datos
  que no son necesarios para operar la web.

Si en el futuro se venden licencias o suscripciones directamente en el sitio,
habrá que revisar esta decisión (y, con ella, los términos y los canales de
atención al consumidor).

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
| screenpro | Sí | Sí | Sí | No aplica (sin cuentas) | Enlace a `/seguridad` |
| una-palabra | Sí | Sí | Sí | Sí | Sí |
| verdad-o-reto | Sí | Sí | Sí | No aplica (sin cuentas) | — |
| lisom-play | Sí | No | No | Sí | No |

### Qué ofrece cada aplicación y qué declaran sus documentos

| App | Qué es | Cuenta | Monetización | Dónde están los datos | Paquete en los documentos |
| --- | --- | --- | --- | --- | --- |
| authpro | Autenticador 2FA con códigos TOTP locales | No | Sin anuncios | Dispositivo y Google Drive opcional | `com.appsmarttechnology.authpro` |
| biblia-universal | Biblia con planes, favoritos y sincronización | Sí | Anuncios, suscripción y donaciones | Google Drive, Firebase y GitHub | No declarado |
| biblia-universal-lite | Versión ligera de la biblia | Sí | Anuncios, suscripción y donaciones | Google Drive, Firebase y GitHub | No declarado |
| botshow | Automatización de LIVE, TTS y estadísticas | Sí (Google) | Licencia/suscripción | Dispositivo, Firebase y Cloudflare | `com.appsmarttechnology.botshow` |
| screenpro | Grabador de pantalla con audio, facecam, controles flotantes y anotaciones | No | Google AdMob (versión con publicidad) | Solo dispositivo (`DCIM/ScreenPro` y preferencias); la publicidad usa Internet | `com.appsmarttechnology.screenpro` |
| una-palabra | Reto bíblico con progreso, estrellas y diamantes | No | Anuncios | Solo dispositivo | No declarado |
| verdad-o-reto | Juego para mayores de 18 años con contenido entre amigos | No | AdMob/Firebase | Solo dispositivo | `com.appsmarttechnology.verdadoreto` |
| lisom-play | Reproductor de música, biblioteca local y escucha en grupo | Sí, opcional (Google/Firebase) | Sin anuncios | Dispositivo, Firebase Authentication y proveedores externos de música/letras/voz | `com.appsmarttechnology.lisomplay` |

### Verificación de ScreenPro+ contra el proyecto Android

Los documentos de `screenpro` se contrastaron con el proyecto
`D:\Android\Proyectos\ScreenPro_Android` (revisado el 13 de diciembre de 2026):

- `applicationId` y `namespace`: `com.appsmarttechnology.screenpro`.
- `versionName` 1.0, `versionCode` 1, `minSdk` 26 (Android 8.0), `targetSdk` 37.
- En el código revisado no había SDK de Firebase, AdMob, Crashlytics ni
  facturación, y el manifiesto no declaraba `INTERNET`. El titular confirmó que
  la versión publicada **sí incluirá publicidad de AdMob**, por lo que los
  documentos describen la versión con anuncios: permiso de Internet, datos
  publicitarios y consentimiento.
- Preferencias en `SharedPreferences("screen_pro_prefs")`; grabaciones y capturas
  en `DCIM/ScreenPro` mediante `MediaStore`; archivo temporal en la caché.
- `allowBackup=true` con reglas vacías: Android puede incluir las preferencias en
  la copia de seguridad de la cuenta Google del usuario.
- Nombre visible: **ScreenPro+** (`strings.xml`), no "ScreenPro".

Antes de publicar con publicidad hay que añadir el SDK de AdMob y el permiso
`INTERNET`, y declarar en Play Console (Data safety) la recogida de
identificadores del dispositivo con fines publicitarios.

Los documentos anteriores describían AdMob, anuncios personalizados, UMP e
identificadores como algo condicional; se reescribieron para que coincidan con la
versión que se va a publicar.

### Huecos conocidos por aplicación

- **screenpro**: no tiene página propia de reporte de seguridad; enlaza a
  `/seguridad`. La página independiente de eliminación de datos se retiró: Play
  solo exige esa URL cuando la app permite crear cuentas, y las instrucciones de
  borrado viven ahora en la privacidad (§11).
- **verdad-o-reto**: sin página índice ni reporte de seguridad propio.
- **authpro** y **botshow**: no tienen página de reporte de seguridad; el canal
  disponible es la página `/seguridad` de la tienda.
- **Cuatro apps sin índice** (`biblia-universal`, `biblia-universal-lite`,
  `una-palabra`, `verdad-o-reto`): se llega a sus documentos desde la ficha o
  desde los enlaces internos, pero no hay una URL única que los agrupe.
- Las fechas de los documentos por app van de junio a diciembre de 2026; cada
  app mantiene su propia versión y no hay un versionado común.
- Las apps con APK en el repositorio (`biblia-universal-lite`, BotShow) deben
  actualizar versión, tamaño y SHA-256 en la ficha cuando publiquen un archivo
  nuevo.


Reglas:

- La página de eliminación solo es obligatoria si la app permite crear cuenta.
- Los enlaces entre documentos deben ser rutas absolutas
  (`/apps/<slug>/<documento>/`) para que funcionen desde cualquier profundidad.
- Cada documento lleva `canonical`, `meta description`, `robots` y un único
  `<h1>`. Los índices que redirigen (por ejemplo el nombre con tilde) llevan
  `noindex`.
- Los enlaces legales que ve el usuario en la ficha salen de Firestore
  (`privacyPolicyUrl`, `termsUrl`, `legalNoticeUrl`, `accountDeletionUrl`,
  `securityReportUrl`). Si el campo está vacío, la ficha muestra un aviso.

## 3. Descarga directa de APK

La tienda no solo enlaza a Google Play: también puede alojar el archivo APK
(`public/apps/<slug>/...apk` o un release de GitHub) y ofrecer descarga directa.

Implicaciones que ya cubren los documentos:

- **Términos** (§2 y §8) describen la descarga directa, la verificación por
  tamaño/versión/SHA-256 y la ausencia de garantía comercial.
- **Aviso legal** (§1 y §2) aclara que la tienda es gratuita, que puede alojar
  APK y que no vende aplicaciones.
- **Seguridad** pide verificar la huella y descargar solo desde los enlaces
  oficiales.
- **Privacidad** explica que el clic de descarga se registra como estadística
  agregada (destino y fecha), sin identificar a la persona.

Al publicar una APK nueva conviene actualizar versión, tamaño y SHA-256 en la
ficha de Firestore; si el hash no coincide, el usuario pierde la verificación.

## 4. Consentimiento de cookies

- Lógica y almacenamiento: `src/services/consent.js`.
- Interfaz: `src/components/CookieConsent.jsx`.
- Firebase Analytics solo se descarga si `analytics === true`
  (`enableAnalytics()` en `src/firebase.js`).
- La decisión se guarda en `localStorage` con la clave `appsem_consent_v1` y la
  versión `CONSENT_VERSION`. Si se cambia la versión, se vuelve a preguntar.
- El footer y la política de cookies pueden reabrir el panel
  (`openConsentSettings()`).

Si se activa Google AdSense o cualquier otro script de terceros:

1. Añadir la categoría de consentimiento correspondiente al panel.
2. No cargar el script hasta que el usuario la acepte.
3. Actualizar la tabla de cookies de `src/pages/Cookies.jsx`.
4. Revisar la CSP en `public/_headers` y `vercel.json`.

## 5. Checklist al publicar cambios legales

1. Actualizar `LEGAL_DOC_VERSION` y `LEGAL_UPDATED` si cambia el contenido.
2. Verificar que ninguna página usa un correo distinto del oficial.
3. Comprobar que los enlaces internos de los documentos por app resuelven.
4. `npm run lint` y `npm run build` (el build prerenderiza las rutas legales y
   regenera `sitemap.xml`).
5. Revisar que el footer muestra: aviso legal, privacidad, cookies, términos y
   preferencias de cookies.

## 6. Aviso

Esta guía describe cómo está implementada la documentación; no sustituye la
revisión de un abogado. Los textos están redactados para la actividad real del
sitio (catálogo informativo, valoraciones, comentarios, enlaces de descarga y
APK alojados) y deben revisarse si cambia el modelo de negocio o se activan
pagos.
