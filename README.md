# Appsem Store Public

Página pública profesional para Appsem Store, hecha con React + Vite + Firebase Firestore.

## Funciones incluidas

- Página principal con catálogo de apps publicadas.
- Categorías tipo tienda de apps.
- Búsqueda por nombre, descripción o categoría.
- Tarjetas modernas de cada app.
- Página detallada por app: descripción, capturas, información técnica y política individual.
- Me gusta por app.
- Valoración por estrellas.
- Comentarios con moderación: se envían como `approved: false`.
- Conteo de clics de descarga antes de abrir Google Play o el APK alojado.
- Descarga directa de APK cuando la ficha la ofrece, con verificación de tamaño y SHA-256.
- Páginas legales: aviso legal, privacidad, cookies, términos y seguridad.
- Aviso de cookies con consentimiento previo: Firebase Analytics solo se carga si el usuario lo acepta.
- Documentos legales estáticos por aplicación para poder enlazarlos desde Google Play.
- Despliegue en Cloudflare Pages con prerenderizado SEO, sitemap dinámico desde Firestore y Pages Functions para fichas publicadas.

## Comandos

```bash
npm install
npm run dev
```

Para producción:

```bash
npm run build
```

## SEO dinámico y publicación de aplicaciones

- `/sitemap.xml` se genera en tiempo de solicitud desde Firestore: incluye solo documentos de `apps` con `status: "published"` y un `slug` válido. No requiere recompilar la tienda al publicar o retirar una app.
- El sitemap se mantiene en caché de borde durante 60 segundos; los cambios de publicación se reflejan automáticamente después de ese intervalo.
- `functions/app/[slug].js` sirve fichas SEO para cualquier app publicada, incluso si se creó después del último despliegue. Comprueba el estado en Firestore, entrega metadatos canónicos, Open Graph, Twitter Cards y datos estructurados `SoftwareApplication`, y devuelve HTTP 404 con `noindex` para apps no publicadas o inexistentes.
- `scripts/postbuild.mjs` genera contenido HTML inicial para la portada, las fichas existentes y las páginas institucionales. No genera un sitemap estático ni un `404.html` raíz que bloquee el fallback de rutas nuevas.
- `public/_routes.json` limita las invocaciones de Pages Functions a `/api/*`, `/sitemap.xml` y `/app/*`; el resto del sitio se sirve como contenido estático.
- `public/robots.txt` declara el sitemap en `https://appsem-store.pages.dev/sitemap.xml`.

La publicación en Firestore es el origen de verdad: cambiar una app a `published` la incorpora al sitemap y habilita su ficha; cambiarla a otro estado la excluye y su ficha devuelve 404. La caché del sitemap y de las fichas puede tardar hasta 60 segundos en reflejar cambios.

## Documentación legal

Los datos institucionales (correo oficial, versión y fecha de los documentos) se
editan en `src/config/site.js`. El correo de atención es único:
`support.apps.amt@gmail.com`. No se publican RUC ni domicilio: Google Play no los
exige y la tienda no vende bienes ni servicios.

| Ruta | Documento |
| --- | --- |
| `/aviso-legal` | Aviso legal e identificación del titular |
| `/privacy` | Política de privacidad |
| `/cookies` | Política de cookies y preferencias |
| `/terms` | Términos y condiciones (incluye descarga directa de APK) |
| `/seguridad` | Seguridad y reporte de vulnerabilidades |

Los documentos de cada aplicación viven en `public/apps/<slug>/` y se generan de
forma estática. La guía de mantenimiento e inventario por aplicación está en
[`docs/DOCUMENTOS_LEGALES.md`](docs/DOCUMENTOS_LEGALES.md).

## Estructura Firestore esperada

Colección:

```txt
apps
```

Documento ejemplo:

```js
{
  title: "Biblia Universal",
  slug: "biblia-universal",
  category: "Libros y referencias",
  categoryKey: "libros-referencias",
  shortDescription: "Biblia completa con lectura, favoritos y temas bíblicos.",
  fullDescription: "Descripción completa de la app...",
  iconUrl: "https://raw.githubusercontent.com/...",
  bannerUrl: "https://raw.githubusercontent.com/...",
  screenshots: [
    "https://raw.githubusercontent.com/...",
    "https://raw.githubusercontent.com/..."
  ],
  playStoreUrl: "https://play.google.com/store/apps/details?id=com...",
  privacyPolicyUrl: "https://...",
  appSize: "25 MB",
  operatingSystem: "Android",
  minAndroidVersion: "Android 7.0",
  currentVersion: "1.0.0",
  developer: "AppsMart Technology",
  status: "published",
  likesCount: 0,
  downloadsCount: 0,
  ratingAverage: 0,
  ratingCount: 0,
  commentsCount: 0
}
```

Subcolecciones automáticas:

```txt
apps/{appId}/likes
apps/{appId}/ratings
apps/{appId}/comments
apps/{appId}/downloadClicks
```

## Reglas y seguridad

La tienda utiliza Cloudflare Pages Functions en `/api/interaction` para registrar me gusta, valoraciones, clics de descarga y comentarios mediante Turnstile y transacciones Firestore.

**No copies `firestore.rules` de este repositorio a producción:** es una versión heredada, distinta de la candidata reforzada que mantiene Appsem Admin en `docs/fase-02/firestore.hardened.rules`. La auditoría anónima confirmó que las reglas reales ya bloquean el acceso directo del público a likes y ratings, y conservan la lectura del catálogo publicado.

El navegador utiliza `VITE_METRICS_BACKEND=server` en el despliegue de Cloudflare y el backend `METRICS_BACKEND_ENABLED=true`. Las claves privadas se guardan cifradas solo en Cloudflare, nunca en `VITE_*`.

La compilación en Cloudflare ejecuta pruebas de seguridad, lint, auditoría de permisos reales de solo lectura y una prueba HTTP negativa con token Turnstile falso, antes de publicar. La prueba positiva completa de interacción con visitantes sigue pendiente de validación manual.
