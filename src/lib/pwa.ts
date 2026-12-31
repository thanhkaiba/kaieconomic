// Cài app lên màn hình chính và theo dõi trạng thái mạng.
import { useSyncExternalStore } from 'react'
import { isNative as native } from './native'

/** Sự kiện Chrome/Android phát ra khi trang đủ điều kiện cài đặt. */
interface InstallPromptEvent extends Event {
  prompt(): Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

const DISMISS_KEY = 'kaieconomic:install-dismissed'

let deferred: InstallPromptEvent | null = null
let dismissed = readDismissed()
const listeners = new Set<() => void>()
const emit = () => {
  snapshot = compute()
  listeners.forEach((l) => l())
}

function readDismissed(): boolean {
  try {
    return localStorage.getItem(DISMISS_KEY) === '1'
  } catch {
    return false
  }
}

function isStandalone(): boolean {
  return (
    native ||
    window.matchMedia('(display-mode: standalone)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  )
}

function isIos(): boolean {
  const ua = navigator.userAgent
  // iPadOS tự nhận là Macintosh nhưng có màn hình cảm ứng
  return /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
}

export interface InstallState {
  /** Đã chạy như một app riêng (mở từ màn hình chính) */
  standalone: boolean
  /** Trình duyệt cho phép bấm một nút để cài */
  canPrompt: boolean
  ios: boolean
  dismissed: boolean
  online: boolean
}

function compute(): InstallState {
  return { standalone: isStandalone(), canPrompt: deferred !== null, ios: isIos(), dismissed, online: navigator.onLine }
}
let snapshot = compute()

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault()
  deferred = e as InstallPromptEvent
  emit()
})
window.addEventListener('appinstalled', () => {
  deferred = null
  emit()
})
window.addEventListener('online', emit)
window.addEventListener('offline', emit)
window.matchMedia('(display-mode: standalone)').addEventListener('change', emit)

export function useInstall(): InstallState {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    () => snapshot,
  )
}

export async function promptInstall(): Promise<void> {
  if (!deferred) return
  const ev = deferred
  deferred = null
  await ev.prompt()
  await ev.userChoice
  emit()
}

export function dismissInstall(): void {
  dismissed = true
  try {
    localStorage.setItem(DISMISS_KEY, '1')
  } catch {
    // Không lưu được thì thẻ sẽ hiện lại ở lần mở sau.
  }
  emit()
}

/** Rung nhẹ khi trả lời câu hỏi (máy không hỗ trợ thì bỏ qua). */
export function buzz(pattern: number | number[]): void {
  try {
    navigator.vibrate?.(pattern)
  } catch {
    // bỏ qua
  }
}

/** Đăng ký service worker để app mở được khi không có mạng. */
export function registerServiceWorker(): void {
  // App đóng gói đã có sẵn mọi tệp, không cần service worker.
  if (native || !import.meta.env.PROD || !('serviceWorker' in navigator)) return
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // Không đăng ký được (ví dụ mở bằng file://): app vẫn chạy, chỉ không có chế độ ngoại tuyến.
    })
  })
}
