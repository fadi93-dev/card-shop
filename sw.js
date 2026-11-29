/* global clients */

self.addEventListener("push", function (event) {
  const data = event.data ? event.data.json() : {};
  const title = data.title || "إشعار جديد";
  const options = {
    body: data.body || "لديك طلب جديد في التطبيق.",
    icon: "/android-chrome-512x512.png",
    badge: "/android-chrome-512x512.png",
    vibrate: [200, 100, 200],
    tag: "new-order-" + Date.now(),
    renotify: true,
    data: { url: data.url || "/" },
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  event.waitUntil(clients.openWindow(event.notification.data.url));
});
