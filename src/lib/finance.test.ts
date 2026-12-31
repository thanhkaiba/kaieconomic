import { describe, expect, it } from 'vitest'
import {
  doublingYears,
  fireNumber,
  futurePrice,
  growthSeries,
  impliedAnnualRate,
  loanAnnuity,
  loanEqualPrincipal,
  loanFlat,
  monthlyForGoal,
  monthsToTarget,
  purchasingPower,
  realRate,
  rule72,
} from './finance'

describe('growthSeries', () => {
  it('không lãi thì giá trị bằng đúng số tiền đã góp', () => {
    const s = growthSeries(10_000_000, 1_000_000, 0, 3)
    expect(s).toHaveLength(4)
    expect(s[3].value).toBe(46_000_000)
    expect(s[3].contributed).toBe(46_000_000)
  })

  it('khớp công thức lãi kép khi không góp thêm', () => {
    const s = growthSeries(100_000_000, 0, 12, 10)
    expect(s[10].value).toBeCloseTo(100_000_000 * Math.pow(1.01, 120), 2)
    expect(s[10].contributed).toBe(100_000_000)
  })

  it('khớp công thức niên kim khi góp hàng tháng', () => {
    const r = 0.08 / 12
    const expected = (2_000_000 * (Math.pow(1 + r, 240) - 1)) / r
    expect(growthSeries(0, 2_000_000, 8, 20)[20].value).toBeCloseTo(expected, 0)
  })
})

describe('lạm phát', () => {
  it('sức mua và giá tương lai là hai mặt của cùng một phép tính', () => {
    expect(purchasingPower(100, 4, 10)).toBeCloseTo(67.556, 2)
    expect(futurePrice(100, 4, 10)).toBeCloseTo(148.024, 2)
    expect(purchasingPower(futurePrice(50_000, 5, 7), 5, 7)).toBeCloseTo(50_000, 6)
  })

  it('lãi suất thực thấp hơn lãi danh nghĩa trừ lạm phát một chút', () => {
    expect(realRate(6, 4)).toBeCloseTo(1.923, 3)
    expect(realRate(4, 4)).toBeCloseTo(0, 10)
    expect(realRate(3, 5)).toBeLessThan(0)
  })
})

describe('quy tắc 72', () => {
  it('xấp xỉ gần đúng thời gian nhân đôi', () => {
    expect(rule72(8)).toBe(9)
    expect(doublingYears(8)).toBeCloseTo(9.006, 2)
    expect(rule72(0)).toBe(Infinity)
  })
})

describe('khoản vay', () => {
  it('trả góp đều: khớp ví dụ chuẩn 100 triệu, 12%/năm, 12 tháng', () => {
    const l = loanAnnuity(100_000_000, 12, 12)
    expect(l.firstPayment).toBeCloseTo(8_884_879, 0)
    expect(l.totalInterest).toBeCloseTo(6_618_546, 0)
  })

  it('lãi suất 0% thì chỉ trả gốc', () => {
    const l = loanAnnuity(12_000_000, 0, 12)
    expect(l.firstPayment).toBe(1_000_000)
    expect(l.totalInterest).toBe(0)
  })

  it('trả gốc đều: tổng lãi thấp hơn trả góp đều, tháng đầu trả nhiều hơn', () => {
    const eq = loanEqualPrincipal(100_000_000, 12, 12)
    const an = loanAnnuity(100_000_000, 12, 12)
    expect(eq.totalInterest).toBeCloseTo(6_500_000, 0)
    expect(eq.totalInterest).toBeLessThan(an.totalInterest)
    expect(eq.firstPayment).toBeGreaterThan(an.firstPayment)
    expect(eq.lastPayment).toBeLessThan(an.lastPayment)
  })

  it('lãi phẳng: lãi suất thực tế gần gấp đôi con số quảng cáo', () => {
    const f = loanFlat(100_000_000, 12, 12)
    expect(f.totalInterest).toBe(12_000_000)
    expect(f.effectiveRatePct).toBeGreaterThan(21)
    expect(f.effectiveRatePct).toBeLessThan(22)
  })

  it('impliedAnnualRate đảo ngược được loanAnnuity', () => {
    const l = loanAnnuity(500_000_000, 9.5, 120)
    expect(impliedAnnualRate(500_000_000, l.firstPayment, 120)).toBeCloseTo(9.5, 4)
  })
})

describe('mục tiêu', () => {
  it('góp đúng số tiền tính ra thì đạt mục tiêu', () => {
    const monthly = monthlyForGoal(1_000_000_000, 50_000_000, 7, 10)
    const s = growthSeries(50_000_000, monthly, 7, 10)
    expect(s[10].value).toBeCloseTo(1_000_000_000, 0)
  })

  it('đã đủ tiền thì không cần góp', () => {
    expect(monthlyForGoal(100, 200, 5, 3)).toBe(0)
  })

  it('monthsToTarget đếm đúng số tháng', () => {
    expect(monthsToTarget(0, 1_000_000, 0, 12_000_000)).toBe(12)
    expect(monthsToTarget(20, 0, 0, 10)).toBe(0)
    expect(monthsToTarget(0, 0, 5, 10)).toBe(Infinity)
  })

  it('không có lãi thì vẫn tính được thời gian dài hơn 100 năm', () => {
    // 100 triệu, mỗi tháng 50.000 đồng: 2.000 tháng chứ không phải "không bao giờ"
    expect(monthsToTarget(0, 50_000, 0, 100_000_000)).toBe(2000)
  })
})

describe('tự do tài chính', () => {
  it('quy tắc 4% tương đương 25 lần chi tiêu năm', () => {
    expect(fireNumber(20_000_000, 4)).toBeCloseTo(6_000_000_000, 0)
  })
})
