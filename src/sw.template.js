// Service worker của KaiEconomic. Tệp này là khuôn mẫu: lúc build, vite.config.ts
// điền mã phiên bản và danh sách tệp rồi xuất ra dist/sw.js.
const VERSION = '__VERSION__'
const ASSETS = '__ASSETS__'
const PREFIX = 'kaieconomic-'
const CACHE = PREFIX + VERSION

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return

  // Mở trang: ưu tiên mạng để nhận bản mới, mất mạng thì dùng bản đã lưu.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone()
            caches.open(CACHE).then((cache) => cache.put('./index.html', copy))
          }
          return response
        })
        .catch(() => caches.match('./index.html', { cacheName: CACHE, ignoreVary: true }).then((hit) => hit ?? Response.error())),
    )
    return
  }

  // Tệp tĩnh: lấy từ bộ nhớ đệm trước, chưa có thì tải rồi lưu lại.
  event.respondWith(
    caches.match(request, { cacheName: CACHE, ignoreVary: true }).then((hit) => {
      if (hit) return hit
      return fetch(request).then((response) => {
        if (response.ok) {
          const copy = response.clone()
          caches.open(CACHE).then((cache) => cache.put(request, copy))
        }
        return response
      })
    }),
  )
})
