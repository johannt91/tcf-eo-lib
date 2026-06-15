const CACHE_NAME = "tcf-practice-v1";

const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./questions.js",
  "./manifest.json",
  "./culture.json",
  "./economie.json",
  "./education.json",
  "./environnement.json",
  "./famille.json",
  "./sante.json",
  "./technologie.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES_TO_CACHE))
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return cached || fetch(event.request);
    })
  );
});