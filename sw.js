/* Service worker: makes the site open fast and work offline once visited.
   When you change any file, raise VERSION so phones get the new copy. */
const VERSION = "ajay-v7";
const FILES = [
  "img/story-early-days.jpg",
  "./",
  "index.html",
  "invoice.html",
  "style.css",
  "data.js",
  "app.js",
  "img/upi-qr.png",
  "img/story-office-cake.jpg",
  "img/story-office-lift.jpg",
  "img/story-early-gym.jpg",
  "img/story-early-mirror.jpg",
  "img/story-abs.jpg",
  "img/story-changing-room.jpg",
  "img/story-r360.jpg",
  "img/story-double-biceps.jpg",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png",
  "icons/apple-touch-icon.png",
  "icons/favicon-32.png",
  "img/hero.jpg",
  "img/hero-sm.jpg",
  "img/physique.jpg",
  "img/transformation.jpg",
  "img/stage-physique.jpg",
  "img/stage-smile.jpg",
  "img/stage-back.jpg",
  "img/backstage.jpg",
  "img/mirror.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;

  // Pages: try the network first (fresh content), fall back to the saved copy offline.
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(VERSION).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || caches.match("index.html")))
    );
    return;
  }

  // Pictures, styles, scripts: saved copy first, then network.
  event.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(VERSION).then((c) => c.put(req, copy));
      }
      return res;
    }))
  );
});
