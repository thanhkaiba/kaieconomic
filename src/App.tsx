import { useEffect, useState } from 'react'
import { HashRouter, Link, NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { BookOpen, Calculator, GraduationCap, House, Library, Moon, RotateCcw, Sun, TrendingUp, WifiOff } from 'lucide-react'
import { setSystemBars } from './lib/native'
import { useInstall } from './lib/pwa'
import { setTheme, useAppState } from './lib/store'
import { LessonPage } from './pages/LessonPage'
import { Onboarding, ScenarioPage } from './pages/more'
import { Glossary, Home, Learn, Review, SourcesPage, ToolPage, Tools } from './pages/pages'
import './scenes/scenes.css'

const links = [
  { to: '/', label: 'Trang chủ', icon: House, end: true },
  { to: '/hoc', label: 'Học', icon: GraduationCap },
  { to: '/cong-cu', label: 'Công cụ', icon: Calculator },
  { to: '/on-tap', label: 'Ôn tập', icon: RotateCcw },
  { to: '/tu-dien', label: 'Từ điển', icon: BookOpen },
]

/** Giao diện sáng/tối: mặc định theo hệ điều hành cho tới khi người dùng tự chọn. */
function useTheme() {
  const { theme } = useAppState()
  const [systemDark, setSystemDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const on = (e: MediaQueryListEvent) => setSystemDark(e.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  const dark = theme === 'auto' ? systemDark : theme === 'dark'
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    // Thanh trạng thái của điện thoại ăn theo màu nền của app.
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#101211' : '#f5f2ea')
    setSystemBars(dark)
  }, [dark])
  return { dark, toggle: () => setTheme(dark ? 'light' : 'dark') }
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

/**
 * Bàn phím ảo mở làm vùng nhìn thấp hẳn đi: khi đó ẩn thanh tab để nhường chỗ cho nội dung.
 * Dựa vào chiều cao vùng nhìn chứ không dựa vào ô đang được chọn, vì trên Android đóng bàn phím
 * bằng nút Back không làm ô nhập mất tiêu điểm.
 */
function useKeyboardAware() {
  useEffect(() => {
    const vv = window.visualViewport
    if (!vv) return
    let width = vv.width
    let full = vv.height
    const update = () => {
      // Xoay máy: chiều cao đầy đủ thay đổi, tính lại từ đầu.
      if (Math.abs(vv.width - width) > 1) {
        width = vv.width
        full = vv.height
      }
      full = Math.max(full, vv.height)
      document.documentElement.classList.toggle('kb-open', full - vv.height > 150)
    }
    vv.addEventListener('resize', update)
    return () => {
      vv.removeEventListener('resize', update)
      document.documentElement.classList.remove('kb-open')
    }
  }, [])
}

function Shell() {
  useKeyboardAware()
  const { dark, toggle } = useTheme()
  const { online } = useInstall()
  const { pathname } = useLocation()
  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <Link to="/" className="brand">
            <span className="brand-mark">
              <TrendingUp size={19} aria-hidden />
            </span>
            KaiEconomic
          </Link>
          {!online && (
            <span className="offline-pill" role="status" aria-label="Ngoại tuyến">
              <WifiOff size={14} aria-hidden /> <span>Ngoại tuyến</span>
            </span>
          )}
          <Link to="/nguon" className="pill-btn" aria-label="Nguồn tham khảo">
            <Library size={17} aria-hidden /> <span>Nguồn</span>
          </Link>
          <button type="button" className="icon-btn" onClick={toggle} aria-label={dark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}>
            {dark ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
          </button>
        </div>
      </header>
      <main className="main">
        <div className="page" key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hoc" element={<Learn />} />
          <Route path="/hoc/:moduleId/:lessonId" element={<LessonPage />} />
          <Route path="/tinh-huong/:id" element={<ScenarioPage />} />
          <Route path="/bat-dau" element={<Onboarding />} />
          <Route path="/cong-cu" element={<Tools />} />
          <Route path="/cong-cu/:toolId" element={<ToolPage />} />
          <Route path="/on-tap" element={<Review />} />
          <Route path="/tu-dien" element={<Glossary />} />
          <Route path="/nguon" element={<SourcesPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </div>
      </main>
      <nav className="tabbar" aria-label="Điều hướng chính">
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end}>
            <l.icon size={20} aria-hidden />
            {l.label}
          </NavLink>
        ))}
      </nav>
    </>
  )
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Shell />
    </HashRouter>
  )
}
