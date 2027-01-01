// Các công thức tài chính dùng trong phần Công cụ.
// Quy ước: lãi suất nhập theo %/năm, ghép lãi hàng tháng (lãi tháng = lãi năm / 12).

export interface GrowthPoint {
  year: number
  /** Tổng số tiền bạn đã bỏ vào (gốc ban đầu + các khoản góp) */
  contributed: number
  /** Giá trị tài khoản tại cuối năm */
  value: number
}

/** Giá trị tương lai theo từng năm, có góp thêm đều đặn cuối mỗi tháng. */
export function growthSeries(
  principal: number,
  monthly: number,
  annualRatePct: number,
  years: number,
): GrowthPoint[] {
  const r = annualRatePct / 100 / 12
  const points: GrowthPoint[] = [{ year: 0, contributed: principal, value: principal }]
  let value = principal
  let contributed = principal
  for (let y = 1; y <= years; y++) {
    for (let m = 0; m < 12; m++) {
      value = value * (1 + r) + monthly
      contributed += monthly
    }
    points.push({ year: y, contributed, value })
  }
  return points
}

/** Sức mua còn lại của một số tiền sau n năm lạm phát. */
export function purchasingPower(amount: number, inflationPct: number, years: number): number {
  return amount / Math.pow(1 + inflationPct / 100, years)
}

/** Giá của một món đồ sau n năm lạm phát. */
export function futurePrice(price: number, inflationPct: number, years: number): number {
  return price * Math.pow(1 + inflationPct / 100, years)
}

/** Lãi suất thực (công thức Fisher): lãi danh nghĩa sau khi trừ lạm phát. */
export function realRate(nominalPct: number, inflationPct: number): number {
  return ((1 + nominalPct / 100) / (1 + inflationPct / 100) - 1) * 100
}

/** Quy tắc 72: số năm xấp xỉ để tiền nhân đôi. */
export function rule72(annualRatePct: number): number {
  return annualRatePct > 0 ? 72 / annualRatePct : Infinity
}

/** Số năm chính xác để tiền nhân đôi (ghép lãi hàng năm). */
export function doublingYears(annualRatePct: number): number {
  return annualRatePct > 0 ? Math.log(2) / Math.log(1 + annualRatePct / 100) : Infinity
}

export interface LoanResult {
  /** Tiền trả tháng đầu tiên */
  firstPayment: number
  /** Tiền trả tháng cuối cùng */
  lastPayment: number
  totalInterest: number
  totalPaid: number
}

/** Vay trả góp đều hàng tháng (gốc + lãi cố định, lãi tính trên dư nợ giảm dần). */
export function loanAnnuity(principal: number, annualRatePct: number, months: number): LoanResult {
  if (months <= 0 || principal <= 0) {
    return { firstPayment: 0, lastPayment: 0, totalInterest: 0, totalPaid: 0 }
  }
  const r = annualRatePct / 100 / 12
  const payment = r === 0 ? principal / months : (principal * r) / (1 - Math.pow(1 + r, -months))
  const totalPaid = payment * months
  return {
    firstPayment: payment,
    lastPayment: payment,
    totalInterest: totalPaid - principal,
    totalPaid,
  }
}

/** Vay trả gốc đều, lãi tính trên dư nợ giảm dần (kiểu phổ biến khi vay mua nhà ở Việt Nam). */
export function loanEqualPrincipal(
  principal: number,
  annualRatePct: number,
  months: number,
): LoanResult {
  if (months <= 0 || principal <= 0) {
    return { firstPayment: 0, lastPayment: 0, totalInterest: 0, totalPaid: 0 }
  }
  const r = annualRatePct / 100 / 12
  const principalPart = principal / months
  // Tổng lãi = r * (P + (P - p) + (P - 2p) + ...) = r * P * (n + 1) / 2
  const totalInterest = (r * principal * (months + 1)) / 2
  return {
    firstPayment: principalPart + principal * r,
    lastPayment: principalPart + principalPart * r,
    totalInterest,
    totalPaid: principal + totalInterest,
  }
}

export interface FlatLoanResult extends LoanResult {
  /** Lãi suất thực tế quy đổi về dư nợ giảm dần, %/năm */
  effectiveRatePct: number
}

/**
 * Vay "lãi phẳng": lãi luôn tính trên số tiền vay ban đầu dù bạn đã trả bớt gốc.
 * Trả về thêm lãi suất thực tế tương đương theo dư nợ giảm dần.
 */
export function loanFlat(principal: number, flatAnnualRatePct: number, months: number): FlatLoanResult {
  if (months <= 0 || principal <= 0) {
    return { firstPayment: 0, lastPayment: 0, totalInterest: 0, totalPaid: 0, effectiveRatePct: 0 }
  }
  const totalInterest = principal * (flatAnnualRatePct / 100 / 12) * months
  const payment = (principal + totalInterest) / months
  return {
    firstPayment: payment,
    lastPayment: payment,
    totalInterest,
    totalPaid: principal + totalInterest,
    effectiveRatePct: impliedAnnualRate(principal, payment, months),
  }
}

/** Tìm lãi suất năm (dư nợ giảm dần) khiến khoản trả đều `payment` trả hết `principal` sau `months` tháng. */
export function impliedAnnualRate(principal: number, payment: number, months: number): number {
  if (payment * months <= principal) return 0
  let lo = 0
  let hi = 1 // 100%/tháng — đủ rộng cho mọi trường hợp thực tế
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2
    const pv = (payment * (1 - Math.pow(1 + mid, -months))) / mid
    if (pv > principal) lo = mid
    else hi = mid
  }
  return ((lo + hi) / 2) * 12 * 100
}

/** Số tiền cần góp mỗi tháng để đạt mục tiêu sau `years` năm. */
export function monthlyForGoal(
  target: number,
  current: number,
  annualRatePct: number,
  years: number,
): number {
  const n = Math.round(years * 12)
  if (n <= 0) return Math.max(0, target - current)
  const r = annualRatePct / 100 / 12
  const grownCurrent = current * Math.pow(1 + r, n)
  const need = target - grownCurrent
  if (need <= 0) return 0
  if (r === 0) return need / n
  return (need * r) / (Math.pow(1 + r, n) - 1)
}

/** Số tháng để tài khoản đạt `target`. Trả về Infinity nếu không bao giờ đạt. */
export function monthsToTarget(
  current: number,
  monthly: number,
  annualRatePct: number,
  target: number,
): number {
  if (current >= target) return 0
  const r = annualRatePct / 100 / 12
  if (monthly <= 0 && (r <= 0 || current <= 0)) return Infinity
  if (r <= 0) return Math.ceil((target - current) / monthly)
  let value = current
  for (let m = 1; m <= 1200; m++) {
    value = value * (1 + r) + monthly
    if (value >= target) return m
  }
  return Infinity
}

/** "Con số tự do tài chính": số vốn cần có để sống bằng tiền rút ra hàng năm. */
export function fireNumber(monthlyExpense: number, withdrawalRatePct: number): number {
  return withdrawalRatePct > 0 ? (monthlyExpense * 12) / (withdrawalRatePct / 100) : Infinity
}

export interface BreakEven {
  /** Lãi gộp mỗi đơn vị: giá bán trừ chi phí biến đổi */
  margin: number
  marginPct: number
  /** Số đơn vị cần bán mỗi kỳ để hoà vốn (Infinity nếu mỗi đơn vị không để lại đồng nào) */
  units: number
  /** Doanh thu tại điểm hoà vốn */
  revenue: number
  /** Lãi (dương) hoặc lỗ (âm) mỗi kỳ ở mức bán dự kiến */
  profit: number
  /** Doanh số dự kiến có thể giảm bao nhiêu phần trăm trước khi lỗ */
  safetyPct: number
}

/** Điểm hoà vốn cho một kỳ (thường là một tháng): chi phí cố định chia cho lãi gộp mỗi đơn vị. */
export function breakEven(price: number, variableCost: number, fixedCost: number, expectedUnits: number): BreakEven {
  const margin = price - variableCost
  const units = margin > 0 ? fixedCost / margin : Infinity
  return {
    margin,
    marginPct: price > 0 ? (margin / price) * 100 : 0,
    units,
    revenue: units * price,
    profit: expectedUnits * margin - fixedCost,
    safetyPct: expectedUnits > 0 && Number.isFinite(units) ? ((expectedUnits - units) / expectedUnits) * 100 : 0,
  }
}
