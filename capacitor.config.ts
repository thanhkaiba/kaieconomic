import type { CapacitorConfig } from '@capacitor/cli'

// Cấu hình đóng gói app Android: bọc bản build trong dist/ vào một WebView,
// mọi tệp nằm sẵn trong APK nên app chạy không cần mạng.
const config: CapacitorConfig = {
  appId: 'io.github.thanhkaiba.kaieconomic',
  appName: 'KaiEconomic',
  webDir: 'dist',
  backgroundColor: '#f5f2ea',
}

export default config
