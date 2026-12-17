/* Service worker de Todah: guarda la guía para usarla sin internet.
   Solo guarda algo después de que el huésped toca "Descargar para usar sin internet". */
var V = "todah-v1";
function KEY() { return new URL("./", self.registration.scope).href; }

self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener("fetch", function (e) {
  var r = e.request;
  if (r.method !== "GET" || r.mode !== "navigate") return;
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(function (m) {
    if (!m) return fetch(r);                       // no descargada: comportamiento normal
    e.waitUntil(fetch(KEY(), { cache: "reload" })   // si hay internet, actualiza para la próxima vez
      .then(function (res) { return res.ok ? caches.open(V).then(function (c) { return c.put(KEY(), res); }) : 0; })
      .catch(function () {}));
    return m;                                      // abre al instante desde el teléfono
  }));
});
