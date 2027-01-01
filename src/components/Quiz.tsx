import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Check, X } from 'lucide-react'
import type { Question } from '../data/types'
import { buzz } from '../lib/pwa'

interface Shuffled {
  q: Question
  /** Thứ tự hiển thị: order[i] là vị trí gốc của lựa chọn thứ i */
  order: number[]
}

function shuffle<T>(items: T[]): T[] {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Hỏi từng câu một, chấm ngay và giải thích. Gọi onFinish(số câu đúng) khi xong. */
export function Quiz({
  questions,
  onFinish,
  onAnswer,
  flagged,
}: {
  questions: Question[]
  onFinish: (score: number) => void
  /** Gọi ngay sau mỗi câu trả lời */
  onAnswer?: (q: Question, correct: boolean) => void
  /** Những câu người học từng trả lời sai, được gắn nhãn để biết đang ôn lại */
  flagged?: Set<Question>
}) {
  const items: Shuffled[] = useMemo(
    () => questions.map((q) => ({ q, order: shuffle(q.options.map((_, i) => i)) })),
    [questions],
  )
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  /** Kết quả từng câu đã trả lời, để tô màu các vạch tiến độ. */
  const [marks, setMarks] = useState<boolean[]>([])

  // Sang câu mới thì đưa tiêu điểm bàn phím về câu hỏi, để người dùng bàn phím không bị văng khỏi phần kiểm tra.
  const heading = useRef<HTMLHeadingElement>(null)
  const first = useRef(true)
  useEffect(() => {
    if (first.current) first.current = false
    else heading.current?.focus()
  }, [index])

  // Trả lời xong thì cuộn để thấy phần giải thích và nút sang câu kế, không bắt người dùng tự kéo xuống.
  const feedback = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (picked === null) return
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    feedback.current?.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' })
  }, [picked])

  const { q, order } = items[index]
  const answered = picked !== null
  const last = index === items.length - 1

  const pick = (original: number) => {
    if (answered) return
    setPicked(original)
    buzz(original === q.answer ? 15 : [30, 60, 30])
    if (original === q.answer) setScore((s) => s + 1)
    setMarks((m) => [...m, original === q.answer])
    onAnswer?.(q, original === q.answer)
  }

  const next = () => {
    if (last) {
      onFinish(score)
      return
    }
    setIndex(index + 1)
    setPicked(null)
  }

  return (
    <div className="stack">
      <div className="spread">
        <span className="small muted">
          Câu {index + 1}/{items.length}
        </span>
        <div className="quiz-dots" aria-hidden>
          {items.map((_, i) => (
            <span key={i} className={i < marks.length ? (marks[i] ? 'right' : 'miss') : i === index ? 'now' : ''} />
          ))}
        </div>
      </div>
      {flagged?.has(q) && <span className="chip warn" style={{ alignSelf: 'flex-start' }}>Câu bạn từng trả lời sai</span>}
      <h3 ref={heading} tabIndex={-1} style={{ fontSize: '1.1rem', lineHeight: 1.45, outline: 'none' }}>{q.q}</h3>
      <div className="stack" style={{ gap: 10 }}>
        {order.map((original, i) => {
          const isCorrect = original === q.answer
          const cls = !answered ? '' : isCorrect ? 'correct' : original === picked ? 'wrong' : ''
          return (
            <button key={original} type="button" className={`quiz-option ${cls}`} disabled={answered} onClick={() => pick(original)}>
              <span className="letter">
                {answered && isCorrect ? <Check size={14} aria-label="Đáp án đúng" /> : answered && original === picked ? <X size={14} aria-label="Bạn đã chọn, chưa đúng" /> : 'ABCD'[i]}
              </span>
              <span>{q.options[original]}</span>
            </button>
          )
        })}
      </div>
      <div ref={feedback} className="stack">
      {answered && (
        <div className={`callout ${picked === q.answer ? 'tip' : 'warn'} fade-in`} role="status">
          {picked === q.answer ? <Check size={18} aria-hidden /> : <X size={18} aria-hidden />}
          <div>
            <b>{picked === q.answer ? 'Chính xác.' : 'Chưa đúng.'}</b> {q.explain}
          </div>
        </div>
      )}
      <div className="row" style={{ justifyContent: 'flex-end' }}>
        <button type="button" className="btn" disabled={!answered} onClick={next}>
          {last ? 'Xem kết quả' : 'Câu tiếp theo'} <ArrowRight size={16} aria-hidden />
        </button>
      </div>
      </div>
    </div>
  )
}
