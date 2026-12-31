const nf0 = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 0 })

/** 1234567 → "1.234.567 ₫" */
export function vnd(n: number): string {
  if (!Number.isFinite(n)) return '—'
  return `${nf0.format(Math.round(n) || 0)} ₫`
}

/** 1234567 → "1.234.567" */
export function num(n: number): string {
  if (!Number.isFinite(n)) return '—'
  return nf0.format(Math.round(n) || 0)
}

function trim(n: number, digits: number): string {
  return new Intl.NumberFormat('vi-VN', { maximumFractionDigits: digits }).format(n)
}

/** Rút gọn kiểu Việt: 1.250.000.000 → "1,25 tỷ"; 35.000.000 → "35 triệu". */
export function compactVnd(n: number): string {
  if (!Number.isFinite(n)) return '—'
  const a = Math.abs(n)
  const sign = n < 0 ? '−' : ''
  // Ngưỡng tính cả phần làm tròn, để 999.999.999 ra "1 tỷ" chứ không phải "1.000 triệu".
  if (a >= 999_500_000) return `${sign}${trim(a / 1e9, a >= 1e10 ? 1 : 2)} tỷ`
  if (a >= 999_500) return `${sign}${trim(a / 1e6, a >= 1e7 ? 0 : 1)} triệu`
  if (a >= 999.5) return `${sign}${trim(a / 1e3, 0)} nghìn`
  return `${sign}${trim(a, 0)} ₫`
}

export function pct(n: number, digits = 1): string {
  if (!Number.isFinite(n)) return '—'
  // Tránh hiện "-0%" khi số âm rất nhỏ được làm tròn về 0.
  return `${trim(Number(n.toFixed(digits)) || 0, digits)}%`
}

/** 30 tháng → "2 năm 6 tháng" */
export function duration(months: number): string {
  if (!Number.isFinite(months)) return 'không bao giờ'
  const m = Math.round(months)
  const y = Math.floor(m / 12)
  const rest = m % 12
  if (y === 0) return `${rest} tháng`
  if (rest === 0) return `${y} năm`
  return `${y} năm ${rest} tháng`
}

/** Số thập phân kiểu Việt: 9.5 → "9,5" */
export function dec(n: number, digits = 1): string {
  if (!Number.isFinite(n)) return '—'
  return trim(n, digits)
}
