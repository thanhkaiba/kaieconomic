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

function load(): AppState {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return initial
    return { ...initial, ...(JSON.parse(raw) as Partial<AppState>) }
  } catch {
    return initial
  }
}

let state: AppState = load()
const listeners = new Set<() => void>()

function set(next: AppState) {
  state = next
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // Chế độ riêng tư hoặc hết dung lượng: vẫn chạy được, chỉ là không lưu.
  }
  listeners.forEach((l) => l())
}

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
  const prev = state.completed[lessonId]
  const prevXp = prev ? XP_PER_LESSON + prev.score * XP_PER_CORRECT : 0
  const newXp = XP_PER_LESSON + score * XP_PER_CORRECT
  const best = prev && prev.score >= score ? prev : { score, total, date: now }
  set({
    ...state,
    completed: { ...state.completed, [lessonId]: best },
    xp: state.xp + Math.max(0, newXp - prevXp),
    streak: nextStreak(state.streak, state.lastActive, now),
    lastActive: now,
  })
}

/** Cộng điểm cho phần ôn tập. */
export function addReviewXp(correct: number) {
  const now = today()
  set({
    ...state,
    xp: state.xp + correct * 5,
    streak: nextStreak(state.streak, state.lastActive, now),
    lastActive: now,
  })
}

export function setTheme(theme: Theme) {
  set({ ...state, theme })
}

export function resetProgress() {
  set({ ...initial, theme: state.theme })
}
