const CACHE_NAME = "app-cache-v6";
const AUDIO_CACHE_NAME = "nour-el-quran-offline-audio-v1";

const STATIC_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS).catch(() => Promise.resolve());
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME && key !== AUDIO_CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

function isAudioRequest(request, url) {
  const dest = request.destination;
  return (
    dest === "audio" ||
    /\.(mp3|ogg|m4a|aac|wav)(\?.*)?$/i.test(url.pathname) ||
    url.hostname.includes("way2quran") ||
    url.hostname.includes("mp3quran") ||
    url.hostname.includes("everyayah") ||
    url.hostname.includes("quranicaudio")
  );
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (request.method !== "GET") return;

  if (
    url.hostname.includes("supabase.co") ||
    url.pathname.startsWith("/api/")
  ) {
    return;
  }

  // تشغيل السور: نفس الرابط والملف الصوتي بالضبط (كاش أولاً ثم الشبكة مع حفظ النسخة الكاملة)
  if (isAudioRequest(request, url)) {
    event.respondWith(
      caches.open(AUDIO_CACHE_NAME).then(async (audioCache) => {
        // نبحث أولاً عن نسخة مخزنة لنفس الرابط بالضبط
        const exactCached = await audioCache.match(request.url);
        if (exactCached) {
          return exactCached;
        }

        // احتياطاً إذا كان الرابط يحتوي باراميترات متغيرة لنفس الملف
        const flexibleCached = await audioCache.match(request.url, { ignoreSearch: true });
        if (flexibleCached) {
          return flexibleCached;
        }

        try {
          const networkResponse = await fetch(request);

          // نحفظ فقط الاستجابة الكاملة السليمة (200) حتى لا يُخزَّن مقطع ناقص أو جزئي
          if (networkResponse && networkResponse.status === 200) {
            audioCache.put(request.url, networkResponse.clone()).catch(() => {});
          }

          return networkResponse;
        } catch (err) {
          const fallback = await audioCache.match(request.url, { ignoreSearch: true });
          if (fallback) return fallback;
          throw err;
        }
      })
    );
    return;
  }

  // الملفات الثابتة والصفحات
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response && response.status === 200 && response.type === "basic") {
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(request, responseClone);
          });
        }
        return response;
      })
      .catch(() => {
        return caches.match(request).then((cached) => {
          return cached || caches.match("./index.html");
        });
      })
  );
});

// استقبال إشعار Web Push وعرضه
self.addEventListener("push", (event) => {
  let payload = {
    title: "نور القرآن | مواقيت الصلاة",
    body: "حان الآن موعد الصلاة",
    url: "./"
  };

  if (event.data) {
    try {
      const parsed = event.data.json();
      payload = { ...payload, ...parsed };
    } catch (_) {
      payload.body = event.data.text() || payload.body;
    }
  }

  event.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      icon: "https://majjoul.github.io/Nour-el-Quran/icon-512.png",
      badge: "https://majjoul.github.io/Nour-el-Quran/icon-512.png",
      dir: "rtl",
      lang: "ar",
      data: { url: payload.url || "./" }
    })
  );
});

// فتح التطبيق أو التركيز عليه عند الضغط على الإشعار
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || "./";

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
      return undefined;
    })
  );
});
