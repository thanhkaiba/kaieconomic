import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'

function walk(dir: string): string[] {
  let out: string[] = []
  let names: string[]
  try {
    names = readdirSync(dir)
  } catch {
    return out
  }
  for (const name of names) {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) out = out.concat(walk(full))
    else out.push(full)
  }
  return out
}

/**
 * Sinh sw.js lúc build: lưu sẵn toàn bộ tệp của app để mở được khi không có mạng.
 * Tên bộ nhớ đệm đổi theo nội dung, nên bản mới tự thay bản cũ ở lần mở kế tiếp.
 */
function serviceWorker(): Plugin {
  return {
    name: 'kaieconomic-service-worker',
    apply: 'build',
    generateBundle(_options, bundle) {
      const hash = createHash('sha256')
      // Tệp đã qua build (tên có mã băm). Bỏ .woff vì mọi trình duyệt hỗ trợ service worker đều đọc được .woff2.
      const built = Object.keys(bundle)
        .filter((f) => !f.endsWith('.woff') && !f.endsWith('.map') && f !== 'index.html')
        .sort()
      built.forEach((f) => hash.update(f))
      // Tệp trong public/ giữ nguyên tên nên phải băm theo nội dung.
      const pub = walk('public')
        .map((f) => relative('public', f).split('\\').join('/'))
        .filter((f) => !f.startsWith('.'))
        .sort()
      pub.forEach((f) => hash.update(f).update(readFileSync(join('public', f))))
      const version = hash.digest('hex').slice(0, 12)
      const assets = ['./', './index.html', ...built.map((f) => './' + f), ...pub.map((f) => './' + f)]
      const source = readFileSync('src/sw.template.js', 'utf8')
        .replace("'__VERSION__'", JSON.stringify(version))
        .replace("'__ASSETS__'", JSON.stringify(assets, null, 2))
      this.emitFile({ type: 'asset', fileName: 'sw.js', source })
    },
  }
}

// base './' để bản build chạy được ở mọi đường dẫn (GitHub Pages, thư mục con...)
export default defineConfig({
  base: './',
  plugins: [react(), serviceWorker()],
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})
