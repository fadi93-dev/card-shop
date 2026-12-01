/* global clients */

const CACHE_NAME = "aleppocart-push-assets-v3";
const ICON_URL = "/android-chrome-192x192.png";
const BADGE_URL = "/badge-icon-96x96.png?v=2";

// 1. حفظ الصورتين في ذاكرة الجهاز فور تثبيت الـ Service Worker
self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll([ICON_URL, BADGE_URL]).catch(() => {});
    }),
  );

  self.skipWaiting();
});

// 2. تفعيل التحديث فوراً على جميع الصفحات المفتوحة
self.addEventListener("activate", function (event) {
  event.waitUntil(self.clients.claim());
});

// 3. عرض الإشعار مع الشعار الملون والشارة الشفافة
// self.addEventListener("push", function (event) {
//   const data = event.data ? event.data.json() : {};
//   const title = data.title || "إشعار جديد";
//   const options = {
//     body: data.body || "لديك طلب جديد في التطبيق.",
//     icon: ICON_URL,
//     badge: BADGE_URL,
//     vibrate: [200, 100, 200],
//     tag: "new-order-" + Date.now(),
//     renotify: true,
//     data: { url: data.url || "/" },
//   };

//   event.waitUntil(self.registration.showNotification(title, options));
// });
self.addEventListener("push", function (event) {
  let data;
  try {
    data = event.data ? event.data.json() : {};
  } catch {
    data = {
      body: event.data ? event.data.text() : "لديك طلب جديد في التطبيق.",
    };
  }

  const title = data.title || "إشعار جديد";
  const options = {
    body: data.body || "لديك طلب جديد في التطبيق.",
    icon: ICON_URL,
    badge: BADGE_URL,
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
