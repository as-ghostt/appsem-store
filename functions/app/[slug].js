const PROJECT_ID = "webs-8b1bf";
const DEFAULT_SITE_URL = "https://appsem-store.pages.dev";
const CACHE_CONTROL = "public, max-age=0, s-maxage=60, stale-while-revalidate=300, stale-if-error=86400";

function fieldValue(field) {
  if (!field) return undefined;
  if (Object.hasOwn(field, "stringValue")) return field.stringValue;
  if (Object.hasOwn(field, "booleanValue")) return field.booleanValue;
  if (Object.hasOwn(field, "integerValue")) return Number(field.integerValue);
  if (Object.hasOwn(field, "doubleValue")) return Number(field.doubleValue);
  if (Object.hasOwn(field, "timestampValue")) return field.timestampValue;
  if (Object.hasOwn(field, "arrayValue")) return (field.arrayValue.values || []).map(fieldValue);
  return undefined;
}

function parseApp(document) {
  const app = {};
  for (const [key, value] of Object.entries(document.fields || {})) app[key] = fieldValue(value);
  app.id = document.name?.split("/").pop();
  return app;
}

function escapeHtml(value = "") {
  return String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("'", "&#39;");
}

function safeText(value, fallback = "", max = 5000) {
  return typeof value === "string" && value.trim() ? value.trim().slice(0, max) : fallback;
}

function safeUrl(value, fallback = "") {
  try {
    const url = new URL(String(value || ""));
    return url.protocol === "https:" ? url.href : fallback;
  } catch {
    return fallback;
  }
}

function siteUrl(env) {
  try {
    const url = new URL(env.PUBLIC_SITE_ORIGIN || DEFAULT_SITE_URL);
    return url.protocol === "https:" && !url.username && !url.password && !url.search && !url.hash
      ? url.origin : DEFAULT_SITE_URL;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

async function findPublishedApp(slug) {
  const endpoint = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents:runQuery`;
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: "apps" }],
        where: {
          compositeFilter: {
            op: "AND",
            filters: [
              { fieldFilter: { field: { fieldPath: "status" }, op: "EQUAL", value: { stringValue: "published" } } },
              { fieldFilter: { field: { fieldPath: "slug" }, op: "EQUAL", value: { stringValue: slug } } }
            ]
          }
        },
        limit: 1
      }
    }),
    signal: AbortSignal.timeout(8000)
  });
  if (!response.ok) throw new Error(`Firestore app lookup failed: ${response.status}`);
  const result = await response.json();
  return Array.isArray(result) ? parseApp(result.find((item) => item.document)?.document || {}) : null;
}

function updateMeta(html, { title, description, canonical, image, robots = "index, follow, max-image-preview:large", schema }) {
  let output = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  const tags = [
    [/<meta name="description" content="[^"]*"\s*\/>/i, `<meta name="description" content="${escapeHtml(description)}" />`],
    [/<meta name="robots" content="[^"]*"\s*\/>/i, `<meta name="robots" content="${robots}" />`],
    [/<meta property="og:type" content="[^"]*"\s*\/>/i, '<meta property="og:type" content="product" />'],
    [/<meta property="og:title" content="[^"]*"\s*\/>/i, `<meta property="og:title" content="${escapeHtml(title)}" />`],
    [/<meta property="og:description" content="[^"]*"\s*\/>/i, `<meta property="og:description" content="${escapeHtml(description)}" />`],
    [/<meta property="og:url" content="[^"]*"\s*\/>/i, `<meta property="og:url" content="${escapeHtml(canonical)}" />`],
    [/<meta property="og:image" content="[^"]*"\s*\/>/i, `<meta property="og:image" content="${escapeHtml(image)}" />`],
    [/<meta name="twitter:card" content="[^"]*"\s*\/>/i, '<meta name="twitter:card" content="summary_large_image" />'],
    [/<meta name="twitter:title" content="[^"]*"\s*\/>/i, `<meta name="twitter:title" content="${escapeHtml(title)}" />`],
    [/<meta name="twitter:description" content="[^"]*"\s*\/>/i, `<meta name="twitter:description" content="${escapeHtml(description)}" />`],
    [/<meta name="twitter:image" content="[^"]*"\s*\/>/i, `<meta name="twitter:image" content="${escapeHtml(image)}" />`],
    [/<link rel="canonical" href="[^"]*"\s*\/>/i, `<link rel="canonical" href="${escapeHtml(canonical)}" />`]
  ];
  for (const [regex, replacement] of tags) {
    output = regex.test(output) ? output.replace(regex, replacement) : output.replace("</head>", `${replacement}\n</head>`);
  }
  if (schema) {
    output = output.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, "");
    output = output.replace("</head>", `<script type="application/ld+json">${JSON.stringify(schema).replaceAll("<", "\\u003c")}</script>\n</head>`);
  }
  return output;
}

function appContent(app) {
  const title = safeText(app.title, "Aplicación");
  const description = safeText(app.seoDescription || app.shortDescription || app.fullDescription, `Descubre ${title} en Appsem Store.`);
  const icon = safeUrl(app.iconUrl, "");
  const banner = safeUrl(app.bannerUrl, "");
  const screenshots = Array.isArray(app.screenshots)
    ? app.screenshots.slice(0, 8).map((url) => safeUrl(url, "")).filter(Boolean)
    : [];
  const details = [
    ["Desarrollador", safeText(app.developer, "AppsMart Technology", 160)],
    ["Categoría", safeText(app.category, "Aplicación", 120)],
    ["Sistema operativo", safeText(app.operatingSystem, "Android", 100)],
    ["Versión", safeText(app.currentVersion, "No especificada", 80)],
    ["Tamaño", safeText(app.appSize, "No especificado", 80)]
  ];
  return `
    <main id="contenido" class="container page-pad">
      <article>
        <header>
          ${icon ? `<img src="${escapeHtml(icon)}" alt="Icono de ${escapeHtml(title)}" width="112" height="112" />` : ""}
          <h1>${escapeHtml(title)}</h1>
          <p>${escapeHtml(description)}</p>
          ${banner ? `<img src="${escapeHtml(banner)}" alt="Imagen de ${escapeHtml(title)}" loading="lazy" />` : ""}
        </header>
        <section><h2>Información de la aplicación</h2><dl>
          ${details.map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("")}
        </dl></section>
        ${app.fullDescription ? `<section><h2>Acerca de ${escapeHtml(title)}</h2><p>${escapeHtml(safeText(app.fullDescription))}</p></section>` : ""}
        ${screenshots.length ? `<section aria-label="Capturas de pantalla"><h2>Capturas de pantalla</h2>${screenshots.map((src, index) => `<img src="${escapeHtml(src)}" alt="Captura ${index + 1} de ${escapeHtml(title)}" loading="lazy" />`).join("")}</section>` : ""}
        <p><a href="/">Volver a Appsem Store</a></p>
      </article>
    </main>`;
}

function htmlResponse(body, status, method, cache = "no-store") {
  return new Response(method === "HEAD" ? null : body, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": cache,
      "X-Content-Type-Options": "nosniff"
    }
  });
}

export async function onRequest({ request, params, env }) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response("Method Not Allowed", { status: 405, headers: { Allow: "GET, HEAD" } });
  }

  const slug = String(params?.slug || "");
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return htmlResponse("<!doctype html><html lang=\"es\"><meta charset=\"utf-8\"><meta name=\"robots\" content=\"noindex, follow\"><title>App no encontrada | Appsem Store</title><h1>App no encontrada</h1><a href=\"/\">Volver a la tienda</a></html>", 404, request.method);
  }

  try {
    const app = await findPublishedApp(slug);
    if (!app || !app.title || app.slug !== slug || app.status !== "published") {
      return htmlResponse("<!doctype html><html lang=\"es\"><meta charset=\"utf-8\"><meta name=\"robots\" content=\"noindex, follow\"><title>App no encontrada | Appsem Store</title><h1>App no encontrada</h1><a href=\"/\">Volver a la tienda</a></html>", 404, request.method);
    }

    const asset = await env.ASSETS.fetch(new URL("/", request.url));
    if (!asset.ok) throw new Error("Could not load the Appsem Store HTML shell.");
    const template = await asset.text();
    const origin = siteUrl(env);
    const title = `${safeText(app.title, "Aplicación")} | Appsem Store`;
    const description = safeText(app.seoDescription || app.shortDescription || app.fullDescription, `Descubre ${app.title} en Appsem Store.`);
    const canonical = `${origin}/app/${slug}`;
    const image = safeUrl(app.bannerUrl || app.iconUrl, `${origin}/images/web/appsem-store-icon-512.png`);
    const schema = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: app.title,
      description,
      url: canonical,
      image,
      operatingSystem: safeText(app.operatingSystem, "Android", 100),
      applicationCategory: safeText(app.category, "Application", 120),
      softwareVersion: safeText(app.currentVersion, "", 80) || undefined,
      author: { "@type": "Organization", name: safeText(app.developer, "AppsMart Technology", 160) },
      offers: (!app.price || String(app.price).toLowerCase().includes("gratis") || String(app.price) === "0")
        ? { "@type": "Offer", price: "0", priceCurrency: "USD" }
        : undefined
    };
    const html = updateMeta(template, { title, description, canonical, image, schema })
      .replace(/<!--APPSEM_PRERENDER_START-->[\\s\\S]*?<!--APPSEM_PRERENDER_END-->/,
        `<!--APPSEM_PRERENDER_START-->${appContent(app)}<!--APPSEM_PRERENDER_END-->`)
      .replace('<div id="root"></div>', `<div id="root"><!--APPSEM_PRERENDER_START-->${appContent(app)}<!--APPSEM_PRERENDER_END--></div>`);
    return htmlResponse(html, 200, request.method, CACHE_CONTROL);
  } catch (error) {
    console.error("App detail rendering unavailable:", error?.message || "unknown error");
    return new Response("Ficha temporalmente no disponible.", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "Retry-After": "60" }
    });
  }
}
