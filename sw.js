// Guarda as ilustrações dos exercícios no celular para abrirem rápido e sem internet.
const CACHE = "treino-v7";
self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin || !(url.pathname.includes("/ex/") || url.pathname.includes("/vid/") || url.pathname.includes("/anims-vfe/") || url.pathname.includes("/thumbs/"))) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request);
    if (hit) return hit;
    const res = await fetch(e.request);
    if (res.ok) c.put(e.request, res.clone());
    return res;
  }));
});
