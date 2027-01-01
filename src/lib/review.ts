// Ôn lại câu sai theo khoảng cách giãn dần. Tách riêng khỏi store để dùng được ngoài trình duyệt.

/** Một câu hỏi từng trả lời sai: `box` tăng dần mỗi lần trả lời đúng lại, `due` là ngày nên hỏi lại. */
export interface Missed {
  box: number
  due: string
}

function iso(d: Date): string {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

export function addDays(date: string, days: number): string {
  const d = new Date(`${date}T12:00:00`)
  d.setDate(d.getDate() + days)
  return iso(d)
}

/** Khoảng cách (ngày) trước khi hỏi lại, tăng dần theo số lần đã trả lời đúng. */
const REVIEW_GAPS = [1, 3, 7]

/**
 * Cập nhật danh sách câu cần ôn sau một câu trả lời.
 * Sai: đưa về đầu hàng, hỏi lại vào ngày mai. Đúng một câu từng sai: giãn dần 1, 3, 7 ngày rồi cho ra khỏi danh sách.
 */
export function nextMissed(missed: Record<string, Missed>, key: string, correct: boolean, now: string): Record<string, Missed> {
  const out = { ...missed }
  if (!correct) {
    out[key] = { box: 0, due: addDays(now, 1) }
    return out
  }
  const cur = out[key]
  if (!cur) return missed
  const box = cur.box + 1
  if (box >= REVIEW_GAPS.length) delete out[key]
  else out[key] = { box, due: addDays(now, REVIEW_GAPS[box]) }
  return out
}

