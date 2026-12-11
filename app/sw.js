/* 107 Ready service worker: works offline, and picks up new versions on its own.
   Bump VERSION (and APP_VERSION in js/app.js) every time you publish a change. */
const VERSION = "1.1.0";
const CACHE = "part107-" + VERSION;
const FILES = [
  "./", "./index.html", "./css/app.css", "./manifest.webmanifest",
  "./js/engine.js", "./js/app.js",
  "./data/meta.js", "./data/q-regulations.js", "./data/q-airspace.js", "./data/q-weather-loading.js",
  "./data/q-operations.js", "./data/q-faa-samples.js", "./data/lessons.js", "./data/facts.js", "./data/tips.js",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png",
  "./fig/fig02.jpg", "./fig/fig12.jpg", "./fig/fig15.jpg", "./fig/fig20.jpg", "./fig/fig21.jpg",
  "./fig/fig22.jpg", "./fig/fig23.jpg", "./fig/fig26.jpg", "./fig/fig59.jpg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(FILES.map((f) => new Request(f, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("part107-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return;
  // Chart figures are large and rarely change: saved copy first (a new version re-downloads them).
  if (url.pathname.includes("/fig/")) {
    event.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req)));
    return;
  }
  // Everything else: network first so the newest version shows whenever there's a connection, saved copy when offline.
  event.respondWith(
    fetch(req, { cache: "no-cache" })
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || caches.match("./index.html")))
  );
});
