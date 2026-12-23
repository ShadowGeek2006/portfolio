const CACHE = "portfolio-v2-3";
const PAGES = [
  "/",
  "/now",
  "/failure-room",
  "/writing/offline-portfolio",
  "/work/furniture-web-service",
  "/work/securescan",
  "/work/hyperdrop",
  "/work/setu",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      const assets = new Set();

      await Promise.all(
        PAGES.map(async (p) => {
          try {
            const res = await fetch(p, { cache: "reload" });
            if (!res.ok) return;
            await cache.put(p, res.clone());
            const html = await res.text();
            (html.match(/\/_next\/static\/[^"'\s\\)]+/g) || []).forEach((u) => assets.add(u));
          } catch {
            // Ignore unreachable route during install.
          }
        })
      );

      await Promise.all([...assets].map((u) => cache.add(u).catch(() => {})));
      self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const k of await caches.keys()) {
        if (k !== CACHE) await caches.delete(k);
      }
      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || req.headers.has("range")) return;

  const url = new URL(req.url);
  if (url.origin !== location.origin || url.pathname.startsWith("/api/")) return;

  if (req.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const res = await fetch(req);
          if (res.ok) (await caches.open(CACHE)).put(req, res.clone());
          return res;
        } catch {
          return (
            (await caches.match(req, { ignoreSearch: true })) ||
            (await caches.match("/")) ||
            Response.error()
          );
        }
      })()
    );
    return;
  }

  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(
      (async () => {
        const hit = await caches.match(req);
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok) (await caches.open(CACHE)).put(req, res.clone());
        return res;
      })()
    );
    return;
  }

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      const hit = await cache.match(req);
      const net = fetch(req)
        .then((res) => {
          if (res.ok) cache.put(req, res.clone());
          return res;
        })
        .catch(() => hit || Response.error());
      return hit || net;
    })()
  );
});
