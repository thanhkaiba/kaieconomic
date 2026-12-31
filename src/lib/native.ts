// Phần chỉ dùng khi app chạy dưới dạng app Android đóng gói (Capacitor).
import { App as NativeApp } from '@capacitor/app'
import { Capacitor, SystemBars, SystemBarsStyle } from '@capacitor/core'

export const isNative = Capacitor.isNativePlatform()

/** Nút Back của Android: lùi một trang; ở trang đầu thì thu app về nền thay vì đứng im. */
export function setupNative(): void {
  if (!isNative) return
  void NativeApp.addListener('backButton', ({ canGoBack }) => {
    if (canGoBack) window.history.back()
    else void NativeApp.minimizeApp()
  })
}

/** Chữ và biểu tượng trên thanh trạng thái đổi theo giao diện sáng/tối của app. */
export function setSystemBars(dark: boolean): void {
  if (!isNative) return
  SystemBars.setStyle({ style: dark ? SystemBarsStyle.Dark : SystemBarsStyle.Light }).catch(() => {
    // Máy không hỗ trợ thì giữ kiểu mặc định của hệ thống.
  })
}
