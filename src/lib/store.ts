import { useSyncExternalStore } from 'react'

// Tiến độ học được lưu ngay trên máy người dùng (localStorage), không gửi đi đâu cả.

export interface LessonResult {
  score: number
  total: number
  /** yyyy-mm-dd */
  date: string
}

export type Theme = 'light' | 'dark' | 'auto'

export interface AppState {
  completed: Record<string, LessonResult>
  xp: number
  streak: number
  lastActive: string | null
  theme: Theme
}

const KEY = 'kaieconomic:v1'

const initial: AppState = { completed: {}, xp: 0, streak: 0, lastActive: null, theme: 'auto' }

/** Chỉ nhận dữ liệu đúng dạng; phần hỏng hoặc thiếu thì dùng giá trị mặc định. */
function sanitize(raw: unknown): AppState {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return initial
  const r = raw as Record<string, unknown>
  const count = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : 0)
  const completed: Record<string, LessonResult> = {}
  if (r.completed && typeof r.completed === 'object' && !Array.isArray(r.completed)) {
    for (const [id, v] of Object.entries(r.completed as Record<string, unknown>)) {
      if (!v || typeof v !== 'object') continue
      const x = v as Record<string, unknown>
      if (typeof x.score !== 'number' || typeof x.total !== 'number') continue
      completed[id] = { score: count(x.score), total: count(x.total), date: typeof x.date === 'string' ? x.date : '' }
    }
  }
  return {
    completed,
    xp: count(r.xp),
    streak: count(r.streak),
    lastActive: typeof r.lastActive === 'string' ? r.lastActive : null,
    theme: r.theme === 'light' || r.theme === 'dark' ? r.theme : 'auto',
  }
}

/** Đọc từ bộ nhớ máy. Trả về null khi chưa có gì hoặc không đọc được. */
function read(): AppState | null {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? sanitize(JSON.parse(raw)) : null
  } catch {
    return null
  }
}

let state: AppState = read() ?? initial
const listeners = new Set<() => void>()

/**
 * Thay đổi trạng thái. Luôn đọc lại bản mới nhất trong bộ nhớ máy trước khi sửa,
 * để hai cửa sổ cùng mở (app đã cài và một thẻ trình duyệt) không ghi đè tiến độ của nhau.
 */
function update(change: (s: AppState) => AppState) {
  state = change(read() ?? state)
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // Chế độ riêng tư hoặc hết dung lượng: vẫn chạy được, chỉ là không lưu.
  }
  listeners.forEach((l) => l())
}

// Cửa sổ khác vừa lưu tiến độ: cập nhật theo.
window.addEventListener('storage', (e) => {
  if (e.key !== KEY && e.key !== null) return
  state = read() ?? initial
  listeners.forEach((l) => l())
})

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useAppState(): AppState {
  return useSyncExternalStore(subscribe, () => state)
}

export function today(d = new Date()): string {
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

function dayDiff(a: string, b: string): number {
  return Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000)
}

/** Chuỗi ngày học liên tiếp sau khi ghi nhận hoạt động vào ngày `now`. */
export function nextStreak(streak: number, lastActive: string | null, now: string): number {
  if (!lastActive) return 1
  const diff = dayDiff(lastActive, now)
  if (diff <= 0) return Math.max(streak, 1)
  return diff === 1 ? streak + 1 : 1
}

/** Chuỗi ngày còn hiệu lực để hiển thị (bỏ lỡ hơn một ngày thì về 0). */
export function liveStreak(s: AppState, now = today()): number {
  if (!s.lastActive) return 0
  return dayDiff(s.lastActive, now) <= 1 ? s.streak : 0
}

export const XP_PER_LESSON = 20
export const XP_PER_CORRECT = 10

/** Ghi nhận hoàn thành bài học. Chỉ cộng thêm điểm khi kết quả tốt hơn lần trước. */
export function completeLesson(lessonId: string, score: number, total: number) {
  const now = today()
  update((s) => {
    const prev = s.completed[lessonId]
    const prevXp = prev ? XP_PER_LESSON + prev.score * XP_PER_CORRECT : 0
    const newXp = XP_PER_LESSON + score * XP_PER_CORRECT
    const best = prev && prev.score >= score ? prev : { score, total, date: now }
    return {
      ...s,
      completed: { ...s.completed, [lessonId]: best },
      xp: s.xp + Math.max(0, newXp - prevXp),
      streak: nextStreak(s.streak, s.lastActive, now),
      lastActive: now,
    }
  })
}

/** Cộng điểm cho phần ôn tập. */
export function addReviewXp(correct: number) {
  const now = today()
  update((s) => ({
    ...s,
    xp: s.xp + correct * 5,
    streak: nextStreak(s.streak, s.lastActive, now),
    lastActive: now,
  }))
}

export function setTheme(theme: Theme) {
  update((s) => ({ ...s, theme }))
}

export function resetProgress() {
  update((s) => ({ ...initial, theme: s.theme }))
}
