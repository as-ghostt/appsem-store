import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const SITE_URL = (process.env.PUBLIC_SITE_ORIGIN || "https://appsem-store.pages.dev").replace(/\/$/, "");
if (process.env.CF_PAGES === "1" && !process.env.PUBLIC_SITE_ORIGIN) {
  throw new Error("PUBLIC_SITE_ORIGIN es obligatorio para Cloudflare Pages.");
}
const PROJECT_ID = "webs-8b1bf";
const DIST = "dist";
const DEFAULT_IMAGE = `${SITE_URL}/images/web/appsem-store-icon-512.png`;

const STATIC_ROUTES = {
  "/": {
    title: "Appsem Store | Tienda de apps",
    description: "Descubre aplicaciones oficiales desarrolladas por AppsMart Technology en Appsem Store.",
    priority: "1.0"
  },
  "/about": {
    title: "Sobre Appsem Store | Appsem Store",
    description: "Conoce Appsem Store, la tienda oficial de aplicaciones desarrolladas por AppsMart Technology.",
    priority: "0.6"
  },
  "/contact": {
    title: "Contacto y soporte | Appsem Store",
    description: "Canales oficiales de contacto, soporte y reporte de seguridad de Appsem Store.",
    priority: "0.6"
  },
  "/privacy": {
    title: "Política de privacidad | Appsem Store",
    description: "Cómo Appsem Store trata los datos de quienes visitan la tienda, valoran, comentan o descargan aplicaciones.",
    priority: "0.5"
  },
  "/cookies": {
    title: "Política de cookies | Appsem Store",
    description: "Qué almacenamiento usa Appsem Store, para qué sirve, cuánto dura y cómo aceptar o rechazar la analítica.",
    priority: "0.5"
  },
  "/terms": {
    title: "Términos y condiciones | Appsem Store",
    description: "Condiciones de uso de Appsem Store: acceso, contenido de usuarios, descargas, responsabilidad y ley aplicable.",
    priority: "0.5"
  },
  "/aviso-legal": {
    title: "Aviso legal | Appsem Store",
    description: "Identificación del titular de Appsem Store, condiciones de acceso, propiedad intelectual y responsabilidad sobre los contenidos.",
    priority: "0.4"
  },
  "/seguridad": {
    title: "Seguridad y vulnerabilidades | Appsem Store",
    description: "Cómo reportar una vulnerabilidad en Appsem Store, qué incluimos en el alcance y qué plazos de respuesta ofrecemos.",
    priority: "0.4"
  }
};

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("'", "&#39;");
}

function safeText(value, fallback = "", max = 5000) {
  return typeof value === "string" && value.trim() ? value.trim().slice(0, max) : fallback;
}

function safeImage(value) {
  try {
    const url = new URL(String(value || ""));
    return url.protocol === "https:" ? url.href : DEFAULT_IMAGE;
  } catch {
    return DEFAULT_IMAGE;
  }
}

function fieldValue(field) {
  if (!field) return undefined;
  if ("stringValue" in field) return field.stringValue;
  if ("booleanValue" in field) return field.booleanValue;
  if ("integerValue" in field) return Number(field.integerValue);
  if ("doubleValue" in field) return Number(field.doubleValue);
  if ("timestampValue" in field) return field.timestampValue;
  if ("arrayValue" in field) return (field.arrayValue.values || []).map(fieldValue);
  return undefined;
}

function parseDocument(document) {
  const app = {};
  for (const [key, value] of Object.entries(document.fields || {})) app[key] = fieldValue(value);
  app.id = document.name?.split("/").pop();
  return app;
}

async function fetchPublishedApps() {
  const endpoint = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents:runQuery`;
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: "apps" }],
        where: {
          fieldFilter: {
            field: { fieldPath: "status" },
            op: "EQUAL",
            value: { stringValue: "published" }
          }
        },
        limit: 10000
      }
    })
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Firestore respondió ${response.status}: ${detail.slice(0, 300)}`);
  }

  const payload = await response.json();
  return payload
    .map((item) => item.document)
    .filter(Boolean)
    .map(parseDocument)
    .filter((app) =>
      typeof app.slug === "string" &&
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(app.slug) &&
      typeof app.title === "string" &&
      app.title.trim()
    );
}


function escapeXml(value = "") {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;");
}

function sitemapXml(apps) {
  const today = new Date().toISOString().slice(0, 10);
  const routes = [
    ["/", "1.0"], ["/about", "0.6"], ["/contact", "0.6"],
    ["/privacy", "0.5"], ["/cookies", "0.5"], ["/terms", "0.5"],
    ["/aviso-legal", "0.4"], ["/seguridad", "0.4"],
    ...apps.map((app) => ["/app/" + app.slug, "0.8"])
  ];
  const entries = routes.map(([path, priority]) => {
    const loc = path === "/" ? SITE_URL + "/" : SITE_URL + path;
    return `  <url><loc>${escapeXml(loc)}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>${priority}</priority></url>`;
  }).join("\\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\\n${entries}\\n</urlset>\\n`;
}

function replaceOrInsert(html, regex, replacement) {
  return regex.test(html) ? html.replace(regex, replacement) : html.replace("</head>", `  ${replacement}\n</head>`);
}

function replaceMeta(html, { title, description, url, image, type = "website", schema, noindex = false }) {
  let output = html.replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(title)}</title>`);
  const meta = [
    [/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${escapeHtml(description)}" />`],
    [/<meta name="robots" content="[^"]*"\s*\/>/, `<meta name="robots" content="${noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}" />`],
    [/<meta property="og:type" content="[^"]*"\s*\/>/, `<meta property="og:type" content="${escapeHtml(type)}" />`],
    [/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${escapeHtml(title)}" />`],
    [/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${escapeHtml(description)}" />`],
    [/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${escapeHtml(url)}" />`],
    [/<meta property="og:image" content="[^"]*"\s*\/>/, `<meta property="og:image" content="${escapeHtml(image)}" />`],
    [/<meta name="twitter:card" content="[^"]*"\s*\/>/, `<meta name="twitter:card" content="summary_large_image" />`],
    [/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${escapeHtml(title)}" />`],
    [/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${escapeHtml(description)}" />`],
    [/<meta name="twitter:image" content="[^"]*"\s*\/>/, `<meta name="twitter:image" content="${escapeHtml(image)}" />`],
    [/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${escapeHtml(url)}" />`]
  ];
  for (const [regex, replacement] of meta) output = replaceOrInsert(output, regex, replacement);
  if (schema) {
    output = output.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, "");
    output = output.replace("</head>", `<script type="application/ld+json">${JSON.stringify(schema).replaceAll("<", "\\u003c")}</script>\n</head>`);
  }
  return output;
}

function withRootContent(html, content) {
  return html.replace('<div id="root"></div>',
    `<div id="root"><!--APPSEM_PRERENDER_START-->${content}<!--APPSEM_PRERENDER_END--></div>`);
}

function appHtml(template, app) {
  const title = `${safeText(app.title, "Aplicación")} | Appsem Store`;
  const description = safeText(app.seoDescription || app.shortDescription || app.fullDescription, `Descubre ${app.title} en Appsem Store.`);
  const url = `${SITE_URL}/app/${app.slug}`;
  const image = safeImage(app.bannerUrl || app.iconUrl);
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: app.title,
    description,
    url,
    image,
    operatingSystem: safeText(app.operatingSystem, "Android", 100),
    applicationCategory: safeText(app.category, "Application", 120),
    softwareVersion: safeText(app.currentVersion, "", 80) || undefined,
    author: { "@type": "Organization", name: safeText(app.developer, "AppsMart Technology", 160) },
    offers: (!app.price || String(app.price).toLowerCase().includes("gratis") || String(app.price) === "0")
      ? { "@type": "Offer", price: "0", priceCurrency: "USD" }
      : undefined
  };
  const screenshots = Array.isArray(app.screenshots)
    ? app.screenshots.slice(0, 8).map(safeImage)
    : [];
  const content = `
    <main id="contenido" class="container page-pad" aria-label="Ficha de aplicación">
      <article>
        <header>
          <img src="${escapeHtml(safeImage(app.iconUrl || image))}" alt="Icono de ${escapeHtml(app.title)}" width="112" height="112" />
          <h1>${escapeHtml(app.title)}</h1>
          <p>${escapeHtml(description)}</p>
        </header>
        <section aria-labelledby="app-info-title">
          <h2 id="app-info-title">Información de la aplicación</h2>
          <dl>
            <div><dt>Desarrollador</dt><dd>${escapeHtml(safeText(app.developer, "AppsMart Technology"))}</dd></div>
            <div><dt>Categoría</dt><dd>${escapeHtml(safeText(app.category, "Aplicación"))}</dd></div>
            <div><dt>Sistema operativo</dt><dd>${escapeHtml(safeText(app.operatingSystem, "Android"))}</dd></div>
            <div><dt>Versión</dt><dd>${escapeHtml(safeText(app.currentVersion, "No especificada"))}</dd></div>
            <div><dt>Tamaño</dt><dd>${escapeHtml(safeText(app.appSize, "No especificado"))}</dd></div>
          </dl>
        </section>
        ${app.fullDescription ? `<section><h2>Acerca de ${escapeHtml(app.title)}</h2><p>${escapeHtml(safeText(app.fullDescription))}</p></section>` : ""}
        ${screenshots.length ? `<section aria-label="Capturas de pantalla"><h2>Capturas de pantalla</h2>${screenshots.map((src, index) => `<img src="${escapeHtml(src)}" alt="Captura ${index + 1} de ${escapeHtml(app.title)}" loading="lazy" />`).join("")}</section>` : ""}
        <p><a href="/">Volver a Appsem Store</a></p>
      </article>
    </main>`;
  return withRootContent(replaceMeta(template, { title, description, url, image, type: "product", schema }), content);
}

function homeHtml(template, apps) {
  const meta = STATIC_ROUTES["/"];
  const cards = apps.map((app) => {
    const description = safeText(app.seoDescription || app.shortDescription || app.fullDescription, `Descubre ${app.title}.`, 300);
    return `<article><a href="/app/${escapeHtml(app.slug)}"><img src="${escapeHtml(safeImage(app.iconUrl))}" alt="" width="72" height="72" loading="lazy" /><h2>${escapeHtml(app.title)}</h2></a><p>${escapeHtml(description)}</p></article>`;
  }).join("");
  const content = `
    <main id="contenido" class="container page-pad">
      <h1>Appsem Store</h1>
      <p>${escapeHtml(meta.description)}</p>
      <section aria-label="Aplicaciones publicadas"><h2>Aplicaciones disponibles</h2>${cards || "<p>Próximamente encontrarás nuevas aplicaciones.</p>"}</section>
    </main>`;
  return withRootContent(replaceMeta(template, {
    title: meta.title,
    description: meta.description,
    url: SITE_URL + "/",
    image: DEFAULT_IMAGE
  }), content);
}

function staticHtml(template, path, meta) {
  const heading = meta.title.replace(/\s*\|\s*Appsem Store$/, "");
  const content = `
    <main id="contenido" class="container page-pad">
      <h1>${escapeHtml(heading)}</h1>
      <p>${escapeHtml(meta.description)}</p>
      <p><a href="/">Volver a Appsem Store</a></p>
    </main>`;
  return withRootContent(replaceMeta(template, {
    title: meta.title,
    description: meta.description,
    url: `${SITE_URL}${path}`,
    image: DEFAULT_IMAGE
  }), content);
}

async function writeRoute(path, html) {
  const target = path === "/" ? join(DIST, "index.html") : join(DIST, path, "index.html");
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html, "utf8");
}

async function versionServiceWorker() {
  const file = join(DIST, "service-worker.js");
  const source = await readFile(file, "utf8");
  const assets = await readdir(join(DIST, "assets"));
  const buildId = assets.sort().join("-").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 80) || Date.now().toString();
  await writeFile(file, source.replaceAll("__BUILD_ID__", buildId), "utf8");
}

async function main() {
  const template = await readFile(join(DIST, "index.html"), "utf8");
  const apps = await fetchPublishedApps();

  await writeRoute("/", homeHtml(template, apps));
  for (const [path, meta] of Object.entries(STATIC_ROUTES)) {
    if (path !== "/") await writeRoute(path, staticHtml(template, path, meta));
  }
  for (const app of apps) await writeRoute(`/app/${app.slug}`, appHtml(template, app));
  await writeFile(join(DIST, "sitemap.xml"), sitemapXml(apps), "utf8");

  // No se genera un 404.html raíz: en Pages bloquearía el fallback SPA
  // para aplicaciones que se publiquen después del último build.
  await rm(join(DIST, "404.html"), { force: true });
  await versionServiceWorker();

  process.stdout.write(`Prerender completado: ${apps.length} fichas de apps y ${Object.keys(STATIC_ROUTES).length} rutas institucionales. El sitemap se sirve dinámicamente desde Firestore.\n`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
