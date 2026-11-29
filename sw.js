/* global clients */

self.addEventListener("push", function (event) {
  const data = event.data ? event.data.json() : {};
  const title = data.title || "إشعار جديد";
  const options = {
    body: data.body || "لديك تحديث جديد في التطبيق.",
    icon: "/vite.svg", // استبدله بشعار تطبيقك داخل مجلد public
    data: { url: data.url || "/" },
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  event.waitUntil(clients.openWindow(event.notification.data.url));
});
