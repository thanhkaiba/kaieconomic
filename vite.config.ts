import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

// base './' để bản build chạy được ở mọi đường dẫn (GitHub Pages, thư mục con...)
export default defineConfig({
  base: './',
  plugins: [react()],
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})
