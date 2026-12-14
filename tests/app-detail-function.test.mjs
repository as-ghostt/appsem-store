import test from "node:test";
import assert from "node:assert/strict";
import { onRequest } from "../functions/app/[slug].js";

const shell = \`<!doctype html><html lang="es"><head>
<title>Appsem Store</title>
<meta name="description" content="default" />
<meta name="robots" content="index, follow" />
<meta property="og:type" content="website" />
<meta property="og:title" content="default" />
<meta property="og:description" content="default" />
<meta property="og:url" content="https://appsem-store.pages.dev/" />
<meta property="og:image" content="https://appsem-store.pages.dev/icon.png" />
<link rel="canonical" href="https://appsem-store.pages.dev/" />
</head><body><div id="root"><!--APPSEM_PRERENDER_START--><main><h1>HOME_STALE</h1></main><!--APPSEM_PRERENDER_END--></div><script type="module" src="/assets/main.js"></script></body></html>\`;

function publishedApp() {
  return {
    document: {
      name: "projects/webs-8b1bf/databases/(default)/documents/apps/app1",
      fields: {
        title: { stringValue: "Nueva aplicación" },
        slug: { stringValue: "nueva-aplicacion" },
        status: { stringValue: "published" },
        shortDescription: { stringValue: "Descripción pública de prueba." },
        fullDescription: { stringValue: "Contenido completo de prueba." },
        iconUrl: { stringValue: "https://cdn.example.com/icon.png" },
        category: { stringValue: "Productividad" },
        currentVersion: { stringValue: "1.2.0" }
      }
    }
  };
}

test("newly published app route returns SEO metadata and server-rendered content", async () => {
  const previousFetch = globalThis.fetch;
  globalThis.fetch = async (_url, options) => {
    const query = JSON.parse(options.body);
    assert.equal(query.structuredQuery.limit, 1);
    return Response.json([publishedApp()]);
  };
  try {
    const response = await onRequest({
      request: new Request("https://appsem-store.pages.dev/app/nueva-aplicacion"),
      params: { slug: "nueva-aplicacion" },
      env: {
        PUBLIC_SITE_ORIGIN: "https://appsem-store.pages.dev",
        ASSETS: { fetch: async () => new Response(shell, { status: 200 }) }
      }
    });
    const html = await response.text();
    assert.equal(response.status, 200);
    assert.match(html, /<title>Nueva aplicación \| Appsem Store<\/title>/);
    assert.match(html, /<h1>Nueva aplicación<\/h1>/);
    assert.doesNotMatch(html, /HOME_STALE/);
    assert.match(html, /Descripción pública de prueba/);
    assert.match(html, /rel="canonical" href="https:\/\/appsem-store\.pages\.dev\/app\/nueva-aplicacion"/);
    assert.match(html, /SoftwareApplication/);
  } finally {
    globalThis.fetch = previousFetch;
  }
});

test("unpublished or missing app route returns a real noindex 404", async () => {
  const previousFetch = globalThis.fetch;
  globalThis.fetch = async () => Response.json([]);
  try {
    const response = await onRequest({
      request: new Request("https://appsem-store.pages.dev/app/no-publicada"),
      params: { slug: "no-publicada" },
      env: {}
    });
    const html = await response.text();
    assert.equal(response.status, 404);
    assert.match(html, /noindex, follow/);
    assert.match(html, /App no encontrada/);
  } finally {
    globalThis.fetch = previousFetch;
  }
});

test("app detail route rejects invalid slugs without querying Firestore", async () => {
  const response = await onRequest({
    request: new Request("https://appsem-store.pages.dev/app/../private"),
    params: { slug: "../private" },
    env: {}
  });
  assert.equal(response.status, 404);
});

test("app detail route supports HEAD", async () => {
  const previousFetch = globalThis.fetch;
  globalThis.fetch = async () => Response.json([publishedApp()]);
  try {
    const response = await onRequest({
      request: new Request("https://appsem-store.pages.dev/app/nueva-aplicacion", { method: "HEAD" }),
      params: { slug: "nueva-aplicacion" },
      env: { ASSETS: { fetch: async () => new Response(shell) } }
    });
    assert.equal(response.status, 200);
    assert.equal(await response.text(), "");
  } finally {
    globalThis.fetch = previousFetch;
  }
});
