import { describe, expect, it } from 'vitest'
import { allLessons, modules, questionByKey } from './index'
import { actions } from './actions'
import { extras } from './extras'
import { GRADE_POINTS, scenarios } from './scenarios'
import { sourceById } from './sources'
import { glossary } from './glossary'
import { toolById } from '../tools/meta'

describe('nội dung bài học', () => {
  it('mã bài học không trùng nhau', () => {
    const ids = allLessons.map((l) => l.lesson.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it.each(allLessons.map((l) => [l.lesson.id, l] as const))('%s có đủ phần trình bày, việc làm ngay và câu hỏi hợp lệ', (id, ref) => {
    const { lesson } = ref
    expect(extras[id], 'thiếu hình minh hoạ').toBeDefined()
    expect(extras[id].sources.length).toBeGreaterThan(0)
    for (const s of extras[id].sources) expect(sourceById[s], `nguồn ${s} không tồn tại`).toBeDefined()
    expect(actions[id], 'thiếu việc làm ngay').toBeDefined()
    if (actions[id].tool) expect(toolById[actions[id].tool!]).toBeDefined()
    if (lesson.tool) expect(toolById[lesson.tool]).toBeDefined()
    expect(lesson.takeaways.length).toBeGreaterThanOrEqual(3)
    expect(lesson.quiz).toHaveLength(3)
    for (const q of lesson.quiz) {
      expect(q.options.length).toBeGreaterThanOrEqual(3)
      expect(q.answer).toBeGreaterThanOrEqual(0)
      expect(q.answer).toBeLessThan(q.options.length)
      expect(new Set(q.options).size).toBe(q.options.length)
    }
  })

  it('không có việc làm ngay hay phần trình bày mồ côi', () => {
    const ids = new Set(allLessons.map((l) => l.lesson.id))
    for (const id of Object.keys(actions)) expect(ids.has(id), id).toBe(true)
    for (const id of Object.keys(extras)) expect(ids.has(id), id).toBe(true)
  })

  it('mỗi câu hỏi có một khoá riêng', () => {
    expect(Object.keys(questionByKey)).toHaveLength(allLessons.length * 3)
  })

  it('từ điển không có thuật ngữ trùng', () => {
    const terms = glossary.map((t) => t.term)
    expect(new Set(terms).size).toBe(terms.length)
  })
})

describe('tình huống', () => {
  it('mỗi chương có đúng một tình huống', () => {
    expect(scenarios.map((s) => s.moduleId).sort()).toEqual(modules.map((m) => m.id).sort())
  })

  it.each(scenarios.map((s) => [s.id, s] as const))('%s: mỗi bước có lựa chọn tốt và số liệu so sánh hợp lệ', (_, sc) => {
    expect(sc.steps).toHaveLength(3)
    for (const step of sc.steps) {
      expect(step.choices).toHaveLength(3)
      expect(step.choices.some((c) => c.grade === 'good')).toBe(true)
      expect(step.choices.some((c) => c.grade !== 'good')).toBe(true)
      const figures = step.choices.filter((c) => c.figure !== undefined)
      if (step.figureLabel) expect(figures.length).toBeGreaterThanOrEqual(2)
      else expect(figures).toHaveLength(0)
      for (const c of figures) expect(Number.isFinite(c.figure)).toBe(true)
    }
    expect(GRADE_POINTS.good).toBeGreaterThan(GRADE_POINTS.ok)
  })

  it('số liệu trong lời kể khớp với phép tính', () => {
    const fig = (id: string, step: number, choice: number) => scenarios.find((s) => s.id === id)!.steps[step].choices[choice].figure!
    // "khoảng 82 triệu" và "khoảng 136 triệu", "khoảng 770 triệu"
    expect(Math.round(fig('gia-ca-leo-thang', 0, 0) / 1e6)).toBe(82)
    expect(Math.round(fig('thang-luong-dau-tien', 1, 1) / 1e6)).toBe(136)
    expect(Math.round(fig('mot-tram-trieu-dau-tien', 0, 1) / 1e7)).toBe(77)
    // Quán cà phê: lỗ khoảng 16,5 triệu khi bán 50 ly mỗi ngày
    expect(fig('mo-quan-ca-phe', 1, 0)).toBe(-16_500_000)
    expect(fig('mo-quan-ca-phe', 1, 1)).toBe(1_500_000)
  })
})
