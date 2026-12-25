"use strict";
/* Service worker: caché offline básico de Combina tu Menú */
const CACHE = "combina-tu-menu-v4";
const ARCHIVOS = [
  ".",
  "index.html",
  "styles.css",
  "recipes.js",
  "recipes-en.js",
  "substitutions.js",
  "app.js",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/apple-touch-icon.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) { return cache.addAll(ARCHIVOS); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (claves) {
      return Promise.all(claves.map(function (c) {
        return c === CACHE ? null : caches.delete(c);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(function (enCache) {
      const red = fetch(event.request).then(function (respuesta) {
        if (respuesta && respuesta.ok && new URL(event.request.url).origin === self.location.origin) {
          const copia = respuesta.clone();
          caches.open(CACHE).then(function (cache) { cache.put(event.request, copia); });
        }
        return respuesta;
      }).catch(function () { return enCache; });
      return enCache || red;
    })
  );
});
