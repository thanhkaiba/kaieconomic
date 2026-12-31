import { useEffect, useState } from 'react'
import { HashRouter, Link, NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { BookOpen, Calculator, GraduationCap, House, Library, Moon, RotateCcw, Sun, TrendingUp } from 'lucide-react'
import { setTheme, useAppState } from './lib/store'
import { LessonPage } from './pages/LessonPage'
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

function Shell() {
  const { dark, toggle } = useTheme()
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
          <nav className="nav" aria-label="Điều hướng chính">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end}>
                <l.icon size={16} aria-hidden /> {l.label}
              </NavLink>
            ))}
            <NavLink to="/nguon">
              <Library size={16} aria-hidden /> Nguồn
            </NavLink>
          </nav>
          <button type="button" className="icon-btn" onClick={toggle} aria-label={dark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}>
            {dark ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
          </button>
        </div>
      </header>
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hoc" element={<Learn />} />
          <Route path="/hoc/:moduleId/:lessonId" element={<LessonPage />} />
          <Route path="/cong-cu" element={<Tools />} />
          <Route path="/cong-cu/:toolId" element={<ToolPage />} />
          <Route path="/on-tap" element={<Review />} />
          <Route path="/tu-dien" element={<Glossary />} />
          <Route path="/nguon" element={<SourcesPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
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
