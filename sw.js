self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});

self.addEventListener("push", e => {
  e.waitUntil(self.registration.showNotification("삐삐", {
    body: "삐삐가 도착했어요. 열어서 숫자를 확인하세요.",
    icon: "icon-192.png", badge: "icon-192.png",
    vibrate: [200,100,200,100,400], tag: "pager"
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({type:"window"}).then(cs => {
    if(cs.length) return cs[0].focus();
    return clients.openWindow("./");
  }));
});
