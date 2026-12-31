import { describe, expect, it } from 'vitest'
import { compactVnd, num, pct, vnd } from './format'

describe('định dạng số', () => {
  it('rút gọn kiểu Việt', () => {
    expect(compactVnd(1_250_000_000)).toBe('1,25 tỷ')
    expect(compactVnd(35_000_000)).toBe('35 triệu')
    expect(compactVnd(450_000)).toBe('450 nghìn')
  })

  it('làm tròn qua ngưỡng thì đổi đơn vị', () => {
    expect(compactVnd(999_999_999)).toBe('1 tỷ')
    expect(compactVnd(999_999)).toBe('1 triệu')
  })

  it('không hiện số 0 âm', () => {
    expect(vnd(-0.4)).toBe('0 ₫')
    expect(num(-0.4)).toBe('0')
    expect(pct(-0.04, 0)).toBe('0%')
  })
})
