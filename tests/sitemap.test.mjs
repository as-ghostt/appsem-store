import test from "node:test";
import assert from "node:assert/strict";
import { buildSitemap, onRequest } from "../functions/sitemap.xml.js";

function firestoreDocument(slug, status = "published", updatedAt = "2026-12-14T10:00:00Z") {
  return {
    document: {
      fields: {
        slug: { stringValue: slug },
        status: { stringValue: status },
        updatedAt: { timestampValue: updatedAt }
      }
    }
  };
}

test("sitemap contains only valid published app slugs and escapes XML", () => {
  const xml = buildSitemap({
    siteUrl: "https://appsem-store.pages.dev",
    today: "2026-12-14",
    apps: [
      { slug: "biblia-universal-lite", updatedAt: "2026-12-13T00:00:00Z" },
      { slug: "nueva-app", updatedAt: "2026-12-14T00:00:00Z" },
      { slug: "../private", updatedAt: "2026-12-14T00:00:00Z" },
      { slug: "Mayusculas", updatedAt: "2026-12-14T00:00:00Z" }
    ]
  });

  assert.match(xml, /https:\/\/appsem-store\.pages\.dev\/app\/biblia-universal-lite/);
  assert.match(xml, /https:\/\/appsem-store\.pages\.dev\/app\/nueva-app/);
  assert.doesNotMatch(xml, /\.\.\/private|Mayusculas/);
  assert.match(xml, /<lastmod>2026-12-13<\/lastmod>/);
  assert.match(xml, /<loc>https:\/\/appsem-store\.pages\.dev\/<\/loc>/);
});

test("dynamic endpoint queries Firestore for published apps on every request", async () => {
  const previousFetch = globalThis.fetch;
  let requestBody;
  globalThis.fetch = async (_url, options) => {
    requestBody = JSON.parse(options.body);
    return Response.json([
      firestoreDocument("new-public-app", "published"),
      firestoreDocument("draft-app", "draft")
    ]);
  };

  try {
    const response = await onRequest({
      request: new Request("https://appsem-store.pages.dev/sitemap.xml"),
      env: { PUBLIC_SITE_ORIGIN: "https://appsem-store.pages.dev" }
    });
    const xml = await response.text();

    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type"), /application\/xml/);
    assert.match(response.headers.get("cache-control"), /s-maxage=60/);
    assert.match(xml, /\/app\/new-public-app/);
    assert.doesNotMatch(xml, /draft-app/);
    assert.equal(requestBody.structuredQuery.where.fieldFilter.field.fieldPath, "status");
    assert.equal(requestBody.structuredQuery.where.fieldFilter.value.stringValue, "published");
  } finally {
    globalThis.fetch = previousFetch;
  }
});

test("dynamic endpoint supports HEAD without a response body", async () => {
  const previousFetch = globalThis.fetch;
  globalThis.fetch = async () => Response.json([]);
  try {
    const response = await onRequest({
      request: new Request("https://appsem-store.pages.dev/sitemap.xml", { method: "HEAD" }),
      env: {}
    });
    assert.equal(response.status, 200);
    assert.equal(await response.text(), "");
  } finally {
    globalThis.fetch = previousFetch;
  }
});

test("dynamic endpoint returns a controlled 503 when Firestore is unavailable", async () => {
  const previousFetch = globalThis.fetch;
  globalThis.fetch = async () => new Response("unavailable", { status: 503 });
  try {
    const response = await onRequest({
      request: new Request("https://appsem-store.pages.dev/sitemap.xml"),
      env: {}
    });
    assert.equal(response.status, 503);
    assert.equal(response.headers.get("cache-control"), "no-store");
  } finally {
    globalThis.fetch = previousFetch;
  }
});

test("dynamic sitemap rejects unsupported HTTP methods", async () => {
  const response = await onRequest({
    request: new Request("https://appsem-store.pages.dev/sitemap.xml", { method: "POST" }),
    env: {}
  });
  assert.equal(response.status, 405);
  assert.equal(response.headers.get("allow"), "GET, HEAD");
});
