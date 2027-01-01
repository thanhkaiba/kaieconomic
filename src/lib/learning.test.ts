import { describe, expect, it } from 'vitest'
import { breakEven, growthSeries } from './finance'
import { moduleOrder, priorityModules } from './path'
import { addDays, nextMissed } from './review'

const all = ['kinh-te', 'dong-tien', 'quan-ly-tien', 'dau-tu', 'tam-ly', 'bat-tay-dau-tu', 'ke-hoach', 'khoi-nghiep']

describe('lộ trình gợi ý', () => {
  it('không có hồ sơ thì giữ thứ tự gốc', () => {
    expect(moduleOrder(null, all)).toEqual(all)
  })

  it('đang nợ lãi cao thì quản lý tiền đi trước, dù mục tiêu là đầu tư', () => {
    const order = moduleOrder({ money: 'saving', debt: true, goal: 'invest' }, all)
    expect(order.slice(0, 3)).toEqual(['quan-ly-tien', 'dong-tien', 'dau-tu'])
  })

  it('đã để dành được và muốn đầu tư thì vào thẳng chương đầu tư', () => {
    expect(priorityModules({ money: 'saving', debt: false, goal: 'invest' })).toEqual(['dau-tu', 'tam-ly', 'bat-tay-dau-tu'])
  })

  it('muốn kinh doanh nhưng tiền hết trước cuối tháng thì vẫn học dòng tiền trước', () => {
    const order = moduleOrder({ money: 'short', debt: false, goal: 'business' }, all)
    expect(order.slice(0, 3)).toEqual(['dong-tien', 'quan-ly-tien', 'khoi-nghiep'])
  })

  it('luôn chứa đủ mọi chương, không trùng', () => {
    for (const money of ['short', 'unclear', 'saving'] as const)
      for (const debt of [true, false])
        for (const goal of ['spend', 'invest', 'business', 'economy'] as const) {
          const order = moduleOrder({ money, debt, goal }, all)
          expect([...order].sort()).toEqual([...all].sort())
        }
  })
})

describe('ôn lại câu sai', () => {
  it('cộng ngày qua cuối tháng', () => {
    expect(addDays('2027-01-30', 3)).toBe('2027-02-02')
  })

  it('trả lời sai thì hỏi lại vào ngày mai', () => {
    expect(nextMissed({}, 'a#0', false, '2027-01-01')).toEqual({ 'a#0': { box: 0, due: '2027-01-02' } })
  })

  it('trả lời đúng thì giãn dần 3 ngày, 7 ngày rồi ra khỏi danh sách', () => {
    let m = nextMissed({}, 'a#0', false, '2027-01-01')
    m = nextMissed(m, 'a#0', true, '2027-01-02')
    expect(m['a#0']).toEqual({ box: 1, due: '2027-01-05' })
    m = nextMissed(m, 'a#0', true, '2027-01-05')
    expect(m['a#0']).toEqual({ box: 2, due: '2027-01-12' })
    m = nextMissed(m, 'a#0', true, '2027-01-12')
    expect(m).toEqual({})
  })

  it('sai lại thì quay về đầu', () => {
    const m = nextMissed({ 'a#0': { box: 2, due: '2027-01-12' } }, 'a#0', false, '2027-01-12')
    expect(m['a#0']).toEqual({ box: 0, due: '2027-01-13' })
  })

  it('trả lời đúng một câu chưa từng sai thì không đổi gì', () => {
    const before = { 'b#1': { box: 0, due: '2027-01-02' } }
    expect(nextMissed(before, 'a#0', true, '2027-01-01')).toBe(before)
  })
})

describe('breakEven', () => {
  it('khớp ví dụ quán cà phê trong bài học', () => {
    const r = breakEven(30_000, 11_000, 45_000_000, 3_000)
    expect(r.margin).toBe(19_000)
    expect(Math.ceil(r.units)).toBe(2_369)
    expect(Math.ceil(r.units / 30)).toBe(79)
    expect(r.profit).toBe(12_000_000)
    expect(breakEven(30_000, 11_000, 45_000_000, 1_800).profit).toBe(-10_800_000)
  })

  it('giảm giá làm điểm hoà vốn tăng', () => {
    expect(Math.ceil(breakEven(25_000, 11_000, 45_000_000, 0).units / 30)).toBe(108)
  })

  it('bán lỗ từng đơn vị thì không bao giờ hoà vốn', () => {
    expect(breakEven(10_000, 11_000, 1_000_000, 100).units).toBe(Infinity)
  })
})

describe('ví dụ trong bài phí và thuế', () => {
  it('chênh 1% mỗi năm thành khoảng 700 triệu sau 25 năm', () => {
    const low = growthSeries(100_000_000, 3_000_000, 9, 25)[25].value
    const high = growthSeries(100_000_000, 3_000_000, 8, 25)[25].value
    expect(Math.round(low / 1e8)).toBe(43)
    expect(Math.round(high / 1e8)).toBe(36)
    expect(Math.round((low - high) / 1e8)).toBe(7)
  })
})
