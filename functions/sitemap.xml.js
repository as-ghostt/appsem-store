const PROJECT_ID = "webs-8b1bf";
const DEFAULT_SITE_URL = "https://appsem-store.pages.dev";
const CACHE_CONTROL = "public, max-age=0, s-maxage=60, stale-if-error=86400";

const STATIC_ROUTES = [
  ["/", "1.0"],
  ["/about", "0.6"],
  ["/contact", "0.6"],
  ["/privacy", "0.5"],
  ["/cookies", "0.5"],
  ["/terms", "0.5"],
  ["/aviso-legal", "0.4"],
  ["/seguridad", "0.4"]
];

function escapeXml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function readField(field) {
  if (!field) return undefined;
  if (Object.hasOwn(field, "stringValue")) return field.stringValue;
  if (Object.hasOwn(field, "timestampValue")) return field.timestampValue;
  if (Object.hasOwn(field, "integerValue")) return Number(field.integerValue);
  if (Object.hasOwn(field, "doubleValue")) return Number(field.doubleValue);
  if (Object.hasOwn(field, "booleanValue")) return field.booleanValue;
  return undefined;
}

function parseLastModified(value, fallback) {
  if (!value) return fallback;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? fallback : date.toISOString().slice(0, 10);
}

function resolveSiteUrl(value) {
  try {
    const url = new URL(value || DEFAULT_SITE_URL);
    if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash) {
      return DEFAULT_SITE_URL;
    }
    return url.origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export function buildSitemap({ apps, siteUrl = DEFAULT_SITE_URL, today = new Date().toISOString().slice(0, 10) }) {
  const urls = STATIC_ROUTES.map(([path, priority]) => ({
    loc: path === "/" ? siteUrl + "/" : siteUrl + path,
    priority,
    lastmod: today
  }));

  for (const app of apps) {
    const slug = String(app.slug || "").trim();
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) continue;
    urls.push({
      loc: siteUrl + "/app/" + slug,
      priority: "0.8",
      lastmod: parseLastModified(app.lastVersionDate || app.contentUpdatedAt || app.updatedAt, today)
    });
  }

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(({ loc, priority, lastmod }) => `  <url>\n    <loc>${escapeXml(loc)}</loc>\n    <lastmod>${escapeXml(lastmod)}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>`).join("\n")}\n</urlset>\n`;
}

export async function fetchPublishedApps(fetchImpl = fetch) {
  const endpoint = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents:runQuery`;
  const response = await fetchImpl(endpoint, {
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
    }),
    signal: AbortSignal.timeout(15000)
  });

  if (!response.ok) throw new Error(`Firestore sitemap query failed: ${response.status}`);
  const payload = await response.json();
  if (!Array.isArray(payload)) throw new Error("Firestore returned an invalid sitemap response.");

  return payload
    .map((item) => item.document)
    .filter(Boolean)
    .map((document) => {
      const fields = document.fields || {};
      return {
        slug: readField(fields.slug),
        status: readField(fields.status),
        lastVersionDate: readField(fields.lastVersionDate),
        contentUpdatedAt: readField(fields.contentUpdatedAt),
        updatedAt: readField(fields.updatedAt)
      };
    })
    .filter((app) => app.status === "published" && typeof app.slug === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(app.slug));
}

function xmlResponse(body, status = 200, method = "GET") {
  return new Response(method === "HEAD" ? null : body, {
    status,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": status === 200 ? CACHE_CONTROL : "no-store",
      "X-Content-Type-Options": "nosniff"
    }
  });
}

export async function onRequest({ request, env = {} }) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response("Method Not Allowed", {
      status: 405,
      headers: { Allow: "GET, HEAD", "Cache-Control": "no-store" }
    });
  }

  try {
    const siteUrl = resolveSiteUrl(env.PUBLIC_SITE_ORIGIN);
    const apps = await fetchPublishedApps();
    const xml = buildSitemap({ apps, siteUrl });
    return xmlResponse(xml, 200, request.method);
  } catch (error) {
    console.error("Dynamic sitemap unavailable; trying build-time XML fallback:", error?.message || "unknown error");
    try {
      const fallback = await env.ASSETS?.fetch(new URL("/sitemap.xml", request.url));
      if (fallback?.ok) {
        const xml = await fallback.text();
        if (xml.startsWith('<?xml') && xml.includes("<urlset")) {
          return xmlResponse(xml, 200, request.method);
        }
      }
    } catch (fallbackError) {
      console.error("Static sitemap fallback unavailable:", fallbackError?.message || "unknown error");
    }
    return new Response("Sitemap temporalmente no disponible.", {
      status: 503,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        "Retry-After": "60",
        "X-Content-Type-Options": "nosniff"
      }
    });
  }
}
