const CACHE_NAME = "cybersafe-v4";
const CORE_FILES = [
  "./",
  "./index.html",
  "./password.html",
  "./phishing.html",
  "./wifi.html",
  "./quiz.html",
  "./incident.html",
  "./jour-1.html",
  "./favicon.svg",
  "./css/style.css",
  "./js/main.js",
  "./js/password.js",
  "./js/phishing.js",
  "./js/quiz.js",
  "./manifest.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((names) => Promise.all(
      names.filter((name) => name !== CACHE_NAME).map((name) => caches.delete(name)),
    )),
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request).then((response) => {
      if (response.ok && new URL(event.request.url).origin === self.location.origin) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
      }
      return response;
    }).catch(() => caches.match("./index.html"))),
  );
});
