import { allLessons, modules, type LessonRef } from '../data'
import { scenarios, type Scenario } from '../data/scenarios'
import type { Module } from '../data/types'
import { moduleOrder, priorityModules } from '../lib/path'
import { useAppState } from '../lib/store'

const defaultIds = modules.map((m) => m.id)

/** Tiến độ học và lộ trình (đã sắp theo hồ sơ nếu người học trả lời các câu hỏi chọn lộ trình). */
export function useProgress() {
  const state = useAppState()
  const ordered: Module[] = moduleOrder(state.profile, defaultIds).map((id) => modules.find((m) => m.id === id)!)
  const path: LessonRef[] = ordered.flatMap((m) => allLessons.filter((l) => l.module.id === m.id))
  const doneCount = allLessons.filter((l) => state.completed[l.lesson.id]).length
  const nextUp = path.find((l) => !state.completed[l.lesson.id]) ?? null
  const moduleDone = (m: Module) => m.lessons.filter((l) => state.completed[l.id]).length
  const priority = new Set(state.profile ? priorityModules(state.profile) : [])
  /** Tình huống nên chơi tiếp: chưa chơi, ưu tiên chương đã học xong, rồi theo thứ tự lộ trình. */
  const open = ordered.map((m) => scenarios.find((s) => s.moduleId === m.id)).filter((s): s is Scenario => !!s && !state.scenarios[s.id])
  const nextScenario = open.find((s) => moduleDone(modules.find((m) => m.id === s.moduleId)!) > 0) ?? open[0] ?? null
  return { state, ordered, path, doneCount, nextUp, moduleDone, priority, nextScenario }
}
