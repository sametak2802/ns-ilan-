/* NS İlan service worker: uygulama kabuğu önbellekte, veri her zaman önce ağdan. */
const SURUM = "ns-ilan-v1";
const KABUK = ["./", "index.html", "app.css", "app.js", "manifest.webmanifest", "icons/icon-192.png", "icons/apple-touch-icon.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(SURUM).then((c) => c.addAll(KABUK)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== SURUM).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;

  // Veri ve uygulama dosyaları: önce ağ, olmazsa önbellek
  e.respondWith(
    fetch(e.request)
      .then((r) => {
        if (r.ok) {
          const kopya = r.clone();
          const anahtar = url.pathname.includes("/data/") ? new Request(url.pathname) : e.request;
          caches.open(SURUM).then((c) => c.put(anahtar, kopya));
        }
        return r;
      })
      .catch(() => caches.match(url.pathname.includes("/data/") ? new Request(url.pathname) : e.request)
        .then((r) => r || caches.match("index.html")))
  );
});
