import { m1 } from './modules/m1-kinh-te'
import { m2 } from './modules/m2-dong-tien'
import { m3 } from './modules/m3-quan-ly-tien'
import { m4 } from './modules/m4-dau-tu'
import { m5 } from './modules/m5-tam-ly'
import { m6 } from './modules/m6-ke-hoach'
import { m7 } from './modules/m7-bat-tay-dau-tu'
import { m8 } from './modules/m8-khoi-nghiep'
import type { Lesson, Module, Question } from './types'

// Thứ tự học: nền tảng, rồi thực hành đầu tư, kế hoạch tổng thể, cuối cùng là kinh doanh.
export const modules: Module[] = [m1, m2, m3, m4, m5, m7, m6, m8]

export interface LessonRef {
  module: Module
  lesson: Lesson
  /** Thứ tự trong toàn bộ lộ trình, bắt đầu từ 0 */
  index: number
}

export const allLessons: LessonRef[] = modules.flatMap((module) =>
  module.lessons.map((lesson) => ({ module, lesson, index: 0 })),
)
allLessons.forEach((ref, i) => (ref.index = i))

export const lessonById: Record<string, LessonRef> = Object.fromEntries(
  allLessons.map((ref) => [ref.lesson.id, ref]),
)

export function lessonPath(ref: LessonRef): string {
  return `/hoc/${ref.module.id}/${ref.lesson.id}`
}

/** Khoá định danh một câu hỏi: dùng để nhớ những câu người học từng trả lời sai. */
export const questionKeys = new Map<Question, string>()
export const questionByKey: Record<string, { q: Question; ref: LessonRef }> = {}
allLessons.forEach((ref) =>
  ref.lesson.quiz.forEach((q, i) => {
    const key = `${ref.lesson.id}#${i}`
    questionKeys.set(q, key)
    questionByKey[key] = { q, ref }
  }),
)
