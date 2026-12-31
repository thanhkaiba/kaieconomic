// Service worker của KaiEconomic. Tệp này là khuôn mẫu: lúc build, vite.config.ts
// điền mã phiên bản và danh sách tệp rồi xuất ra dist/sw.js.
const VERSION = '__VERSION__'
const ASSETS = '__ASSETS__'
const PREFIX = 'kaieconomic-'
const CACHE = PREFIX + VERSION

// Đường dẫn gốc của app (ví dụ "/kaieconomic/" trên GitHub Pages).
const SCOPE = new URL('./', self.location).pathname

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      // cache: 'reload' để bỏ qua bộ nhớ đệm HTTP của trình duyệt: nếu không, bản mới có thể
      // lưu nhầm index.html của bản cũ, trỏ tới những tệp đã không còn.
      .then((cache) => cache.addAll(ASSETS.map((url) => new Request(url, { cache: 'reload' }))))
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

/**
 * Mở app: ưu tiên bản trên mạng để nhận bản mới; mất mạng, mạng chập chờn quá 3 giây
 * hoặc máy chủ lỗi thì dùng index.html đã lưu sẵn (luôn khớp với các tệp trong bộ nhớ đệm).
 */
async function appShell(request) {
  const cached = await caches.match('./index.html', { cacheName: CACHE, ignoreVary: true })
  const network = fetch(request.url, { cache: 'no-cache' })
  if (!cached) return network
  const slow = new Promise((resolve) => setTimeout(() => resolve(null), 3000))
  try {
    const response = await Promise.race([network, slow])
    return response && response.ok ? response : cached
  } catch {
    return cached
  }
}

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return

  if (request.mode === 'navigate') {
    // Chỉ trang chính của app mới dùng index.html; mở thẳng một ảnh hay tệp khác thì để trình duyệt tự tải.
    if (url.pathname !== SCOPE && url.pathname !== SCOPE + 'index.html') return
    event.respondWith(appShell(request))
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
