const CACHE = "english-path-v5";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./manifest.webmanifest",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-32.png",
  "./data/a1_part1.js",
  "./data/a1_part2.js",
  "./data/a2_part1.js",
  "./data/a2_part2.js",
  "./data/b1_part1.js",
  "./data/b1_part2.js",
  "./data/b2_part1.js",
  "./data/b2_part2.js",
  "./data/c1_part1.js",
  "./data/c1_part2.js",
  "./data/preloaded-backup.js",
  "./js/util.js",
  "./js/store.js",
  "./js/speech.js",
  "./js/ai.js",
  "./js/app.js"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = e.request.url;
  if (
    e.request.method !== "GET" ||
    url.includes("pollinations.ai") ||
    url.includes("mymemory.translated.net") ||
    url.includes("languagetool.org") ||
    url.includes("/api/")
  ) {
    return;
  }

  /* Network-first con fallback immediato alla cache offline:
     riceve subito ogni aggiornamento da GitHub Pages e funziona anche senza rete. */
  e.respondWith(
    fetch(e.request, { cache: "no-cache" })
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() =>
        caches.match(e.request, { ignoreSearch: true }).then((cached) => {
          if (cached) return cached;
          if (e.request.mode === "navigate") return caches.match("./index.html");
          return new Response("Offline", { status: 503 });
        })
      )
  );
});
