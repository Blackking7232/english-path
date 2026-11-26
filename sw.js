const CACHE = "english-path-v4";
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
    url.includes("/api/")
  ) {
    return;
  }

  /* Cache-first con aggiornamento in background: una volta aggiunta alla Home su iPhone,
     l'app si apre istantaneamente dalla memoria locale anche quando il server remoto va in pausa. */
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((cached) => {
      const netFetch = fetch(e.request)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => null);

      if (cached) return cached;
      return netFetch.then((res) => {
        if (res) return res;
        if (e.request.mode === "navigate") return caches.match("./index.html");
        return new Response("Offline", { status: 503 });
      });
    })
  );
});
