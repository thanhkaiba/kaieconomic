import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { ArrowRight, Check, ChevronLeft, Footprints, Minus, RotateCcw, Sparkles, X, type LucideIcon } from 'lucide-react'
import { lessonPath, modules } from '../data'
import { actions } from '../data/actions'
import { GRADE_POINTS, scenarioById, type Grade } from '../data/scenarios'
import { compactVnd, dec } from '../lib/format'
import { pathReason } from '../lib/path'
import { buzz } from '../lib/pwa'
import { XP_PER_ACTION, XP_PER_SCENARIO_POINT, completeScenario, setProfile, toggleAction, useAppState, type Profile } from '../lib/store'
import { toolById } from '../tools/meta'
import { useProgress } from './progress'

// ---------- Việc làm ngay ----------

/** Một việc nhỏ để biến bài vừa học thành hành động, kèm nút đánh dấu đã làm. */
export function ActionCard({ lessonId, title }: { lessonId: string; title?: string }) {
  const state = useAppState()
  const action = actions[lessonId]
  if (!action) return null
  const done = !!state.actions[lessonId]
  const tool = action.tool ? toolById[action.tool] : null
  return (
    <section className={`card action-card stack ${done ? 'done' : ''}`}>
      <div className="eyebrow row" style={{ gap: 6 }}>
        <Footprints size={15} aria-hidden /> {title ?? 'Việc làm ngay'}
      </div>
      <p>{action.text}</p>
      <div className="row wrap" style={{ gap: 10 }}>
        <button type="button" className={`btn small ${done ? 'ghost' : ''}`} aria-pressed={done} onClick={() => toggleAction(lessonId)}>
          <Check size={15} aria-hidden /> {done ? 'Đã làm' : 'Tôi đã làm việc này'}
        </button>
        {tool && (
          <Link to={`/cong-cu/${tool.id}`} className="btn ghost small">
            Mở công cụ <ArrowRight size={15} aria-hidden />
          </Link>
        )}
      </div>
      {!done && <span className="small muted">Làm xong, bấm đánh dấu để nhận {XP_PER_ACTION} điểm thưởng.</span>}
    </section>
  )
}

// ---------- Tình huống ra quyết định ----------

const gradeInfo: Record<Grade, { tag: string; icon: LucideIcon; head: string; tone: 'tip' | 'mid' | 'warn' }> = {
  good: { tag: 'Nên làm', icon: Check, head: 'Lựa chọn tốt.', tone: 'tip' },
  ok: { tag: 'Tạm được', icon: Minus, head: 'Tạm được, nhưng có cách tốt hơn.', tone: 'mid' },
  bad: { tag: 'Nên tránh', icon: X, head: 'Lựa chọn này có cái giá đắt.', tone: 'warn' },
}

/** Số liệu so sánh: giữ một chữ số lẻ ở hàng triệu để khớp với lời kể ("lỗ 16,5 triệu"). */
function figureText(v: number): string {
  const a = Math.abs(v)
  if (a >= 1e6 && a < 1e8) return `${v < 0 ? '−' : ''}${dec(a / 1e6, 1)} triệu`
  return compactVnd(v)
}

function shuffled(n: number): number[] {
  const a = Array.from({ length: n }, (_, i) => i)
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function ScenarioPage() {
  const { id = '' } = useParams()
  const sc = scenarioById[id]
  const { state, path } = useProgress()
  const [attempt, setAttempt] = useState(0)
  const [step, setStep] = useState(0)
  /** Lựa chọn (vị trí gốc) của từng bước đã trả lời */
  const [picks, setPicks] = useState<number[]>([])
  const [finished, setFinished] = useState(false)

  // Thứ tự hiển thị các lựa chọn được xáo một lần cho mỗi lượt chơi.
  const orders = useMemo(
    () => (sc ? sc.steps.map((s) => shuffled(s.choices.length)) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [id, attempt],
  )

  const feedback = useRef<HTMLDivElement>(null)
  const top = useRef<HTMLDivElement>(null)
  const picked = picks[step]
  useEffect(() => {
    if (picked === undefined) return
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    feedback.current?.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' })
  }, [picked])
  useEffect(() => {
    top.current?.scrollIntoView({ block: 'start' })
  }, [step, finished])

  if (!sc) return <Navigate to="/hoc" replace />

  const module = modules.find((m) => m.id === sc.moduleId)
  const total = sc.steps.length * GRADE_POINTS.good
  const score = picks.reduce((sum, c, i) => sum + GRADE_POINTS[sc.steps[i].choices[c].grade], 0)
  const best = state.scenarios[sc.id]
  const nextLesson = path.find((l) => !state.completed[l.lesson.id])

  const restart = () => {
    setPicks([])
    setStep(0)
    setFinished(false)
    setAttempt((a) => a + 1)
  }

  const header = (
    <header ref={top} style={{ scrollMarginTop: 70 }}>
      <Link to="/hoc" className="back-link">
        <ChevronLeft size={16} aria-hidden /> Lộ trình học
      </Link>
      <div className="eyebrow">Tình huống{module ? ` · ${module.title}` : ''}</div>
      <h1>{sc.title}</h1>
    </header>
  )

  if (finished) {
    return (
      <div className="narrow stack-lg fade-in">
        {header}
        <section className="card stack" style={{ alignItems: 'center', textAlign: 'center' }}>
          <div className="result-score">
            {score}/{total}
          </div>
          <p>
            {score === total
              ? 'Ba quyết định đều vững. Bạn đã nghĩ như một người quản lý tiền cẩn thận.'
              : score >= total - 2
                ? 'Khá vững. Xem lại bước chưa tối ưu để thấy cách tốt hơn.'
                : 'Ngoài đời, những lựa chọn này khá đắt. May là ở đây bạn được thử lại miễn phí.'}
          </p>
          <span className="chip good">+{Math.max(score, best?.score ?? 0) * XP_PER_SCENARIO_POINT} điểm thưởng cho lần chơi tốt nhất</span>
        </section>
        <section className="card stack">
          <h2>Bạn đã chọn</h2>
          <ul className="pick-list">
            {sc.steps.map((s, i) => {
              const c = s.choices[picks[i]]
              const g = gradeInfo[c.grade]
              return (
                <li key={i}>
                  <span className={`grade-tag ${c.grade}`}>
                    <g.icon size={13} aria-hidden /> {g.tag}
                  </span>
                  <span>{c.label}</span>
                </li>
              )
            })}
          </ul>
          <div className="callout tip">
            <Sparkles size={18} aria-hidden />
            <div>
              <b>Bài học rút ra.</b> {sc.lesson}
            </div>
          </div>
        </section>
        <div className="stack" style={{ gap: 10 }}>
          {nextLesson ? (
            <Link to={lessonPath(nextLesson)} className={`btn ${score >= total - 2 ? '' : 'ghost'}`}>
              Học tiếp: {nextLesson.lesson.title} <ArrowRight size={16} aria-hidden />
            </Link>
          ) : (
            <Link to="/hoc" className={`btn ${score >= total - 2 ? '' : 'ghost'}`}>
              Về lộ trình học <ArrowRight size={16} aria-hidden />
            </Link>
          )}
          <button type="button" className={`btn ${score >= total - 2 ? 'ghost' : ''}`} onClick={restart}>
            <RotateCcw size={16} aria-hidden /> Chơi lại
          </button>
        </div>
      </div>
    )
  }

  const cur = sc.steps[step]
  const order = orders[step]
  const answered = picked !== undefined
  const chosen = answered ? cur.choices[picked] : null
  const better = chosen && chosen.grade !== 'good' ? cur.choices.find((c) => c.grade === 'good') : null
  const withFigure = order.map((o, i) => ({ c: cur.choices[o], letter: 'ABC'[i], o })).filter((x) => x.c.figure !== undefined)
  const maxFigure = Math.max(1, ...withFigure.map((x) => Math.abs(x.c.figure!)))
  const last = step === sc.steps.length - 1

  const pick = (o: number) => {
    if (answered) return
    setPicks((p) => [...p, o])
    buzz(cur.choices[o].grade === 'good' ? 15 : [30, 60, 30])
  }
  const next = () => {
    if (last) {
      completeScenario(sc.id, score, total)
      setFinished(true)
    } else setStep(step + 1)
  }

  return (
    <div className="narrow stack-lg fade-in">
      {header}
      {step === 0 && (
        <p className="lead">
          <b>{sc.who}.</b> {sc.intro}
        </p>
      )}
      <section className="card stack" key={`${attempt}-${step}`}>
        <div className="spread">
          <span className="small muted">
            Quyết định {step + 1}/{sc.steps.length}
          </span>
          <div className="quiz-dots" aria-hidden>
            {sc.steps.map((s, i) => {
              const g = picks[i] !== undefined ? s.choices[picks[i]].grade : null
              return <span key={i} className={g ? (g === 'good' ? 'right' : g === 'bad' ? 'miss' : 'mid') : i === step ? 'now' : ''} />
            })}
          </div>
        </div>
        <h2 style={{ fontSize: '1.1rem', lineHeight: 1.45 }}>{cur.situation}</h2>
        <div className="stack" style={{ gap: 10 }}>
          {order.map((o, i) => {
            const c = cur.choices[o]
            const g = gradeInfo[c.grade]
            return (
              <button
                key={o}
                type="button"
                className={`quiz-option choice ${answered ? c.grade : ''} ${answered && o === picked ? 'picked' : ''}`}
                disabled={answered}
                onClick={() => pick(o)}
              >
                <span className="letter">{'ABC'[i]}</span>
                <span style={{ flex: 1 }}>
                  {c.label}
                  {answered && (
                    <span className={`grade-tag ${c.grade}`} style={{ marginTop: 6 }}>
                      <g.icon size={13} aria-hidden /> {g.tag}
                      {o === picked && ' · Bạn chọn'}
                    </span>
                  )}
                </span>
              </button>
            )
          })}
        </div>
        <div ref={feedback} className="stack">
          {chosen && (
            <>
              <div className={`callout ${gradeInfo[chosen.grade].tone} fade-in`} role="status">
                {(() => {
                  const Icon = gradeInfo[chosen.grade].icon
                  return <Icon size={18} aria-hidden />
                })()}
                <div>
                  <b>{gradeInfo[chosen.grade].head}</b> {chosen.outcome}
                </div>
              </div>
              {better && (
                <div className="callout tip fade-in">
                  <Check size={18} aria-hidden />
                  <div>
                    <b>Cách tốt hơn: {better.label}.</b> {better.outcome}
                  </div>
                </div>
              )}
              {cur.figureLabel && withFigure.length > 1 && (
                <div className="cmp fade-in">
                  <div className="small muted">{cur.figureLabel}</div>
                  {withFigure.map((x) => {
                    const v = x.c.figure!
                    return (
                      <div key={x.o} className={`cmp-row ${x.o === picked ? 'picked' : ''}`}>
                        <span className="cmp-letter">{x.letter}</span>
                        <span className="cmp-track">
                          <span className={`cmp-bar ${v < 0 ? 'neg' : ''}`} style={{ width: `${Math.max(1.5, (Math.abs(v) / maxFigure) * 100)}%` }} />
                        </span>
                        <span className="cmp-value">{figureText(v)}</span>
                      </div>
                    )
                  })}
                </div>
              )}
              <details className="fade-in">
                <summary>Xem hệ quả của các lựa chọn khác</summary>
                <ul className="pick-list" style={{ marginTop: 8 }}>
                  {order
                    .filter((o) => o !== picked && cur.choices[o] !== better)
                    .map((o) => {
                      const c = cur.choices[o]
                      const g = gradeInfo[c.grade]
                      return (
                        <li key={o}>
                          <span className={`grade-tag ${c.grade}`}>
                            <g.icon size={13} aria-hidden /> {g.tag}
                          </span>
                          <span>
                            <b>{c.label}.</b> {c.outcome}
                          </span>
                        </li>
                      )
                    })}
                </ul>
              </details>
            </>
          )}
          <div className="row" style={{ justifyContent: 'flex-end' }}>
            <button type="button" className="btn" disabled={!answered} onClick={next}>
              {last ? 'Xem kết quả' : 'Quyết định tiếp theo'} <ArrowRight size={16} aria-hidden />
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

// ---------- Chọn lộ trình ----------

interface Ask<K extends keyof Profile> {
  key: K
  q: string
  options: { value: Profile[K]; label: string }[]
}

const asks: [Ask<'money'>, Ask<'debt'>, Ask<'goal'>] = [
  {
    key: 'money',
    q: 'Cuối tháng, tiền của bạn thường thế nào?',
    options: [
      { value: 'short', label: 'Hết trước khi có lương mới' },
      { value: 'unclear', label: 'Vừa đủ, nhưng không rõ tiền đi đâu' },
      { value: 'saving', label: 'Còn dư và để dành được' },
    ],
  },
  {
    key: 'debt',
    q: 'Bạn có đang nợ thẻ tín dụng, vay tiêu dùng hoặc vay qua ứng dụng không?',
    options: [
      { value: true, label: 'Có' },
      { value: false, label: 'Không' },
    ],
  },
  {
    key: 'goal',
    q: 'Điều bạn muốn làm được nhất là gì?',
    options: [
      { value: 'spend', label: 'Kiểm soát chi tiêu, hết lo cuối tháng' },
      { value: 'invest', label: 'Bắt đầu đầu tư' },
      { value: 'business', label: 'Kinh doanh riêng hoặc khởi nghiệp' },
      { value: 'economy', label: 'Hiểu tin tức kinh tế' },
    ],
  },
]

export function Onboarding() {
  const { state, ordered, priority, nextUp } = useProgress()
  const navigate = useNavigate()
  const [draft, setDraft] = useState<Partial<Profile>>({})
  const [asking, setAsking] = useState(!state.profile)
  const index = asks.findIndex((a) => draft[a.key] === undefined)

  const answer = (key: keyof Profile, value: Profile[keyof Profile]) => {
    const nextDraft = { ...draft, [key]: value }
    setDraft(nextDraft)
    if (asks.every((a) => nextDraft[a.key] !== undefined)) {
      setProfile(nextDraft as Profile)
      setAsking(false)
    }
  }

  if (asking && index >= 0) {
    const ask = asks[index]
    return (
      <div className="narrow stack-lg fade-in">
        <header className="stack" style={{ gap: 8 }}>
          <Link to="/" className="back-link">
            <ChevronLeft size={16} aria-hidden /> Trang chủ
          </Link>
          <h1>Chọn lộ trình cho bạn</h1>
          <p className="muted">Ba câu hỏi, không có đáp án đúng sai. Câu trả lời chỉ lưu trên thiết bị này.</p>
        </header>
        <section className="card stack" key={ask.key}>
          <div className="spread">
            <span className="small muted">
              Câu {index + 1}/{asks.length}
            </span>
            <div className="quiz-dots" aria-hidden>
              {asks.map((a, i) => (
                <span key={a.key} className={i < index ? 'right' : i === index ? 'now' : ''} />
              ))}
            </div>
          </div>
          <h2 style={{ fontSize: '1.1rem', lineHeight: 1.45 }}>{ask.q}</h2>
          <div className="stack" style={{ gap: 10 }}>
            {ask.options.map((o) => (
              <button key={String(o.value)} type="button" className="quiz-option" onClick={() => answer(ask.key, o.value)}>
                <span>{o.label}</span>
              </button>
            ))}
          </div>
        </section>
        <Link to="/hoc" className="text-link" style={{ alignSelf: 'center' }}>
          Bỏ qua, học theo thứ tự có sẵn
        </Link>
      </div>
    )
  }

  const profile = state.profile
  if (!profile) return <Navigate to="/hoc" replace />
  return (
    <div className="narrow stack-lg fade-in">
      <header className="stack" style={{ gap: 8 }}>
        <Link to="/" className="back-link">
          <ChevronLeft size={16} aria-hidden /> Trang chủ
        </Link>
        <h1>Lộ trình gợi ý cho bạn</h1>
        <p className="lead">{pathReason(profile)}</p>
      </header>
      <section className="card">
        <ol className="path-list">
          {ordered.map((m, i) => (
            <li key={m.id} className={priority.has(m.id) ? 'first' : ''}>
              <span className="lesson-num">{i + 1}</span>
              <span style={{ flex: 1 }}>
                <span style={{ fontWeight: 500 }}>{m.title}</span>
                <span className="small muted" style={{ display: 'block' }}>
                  {m.lessons.length} bài
                </span>
              </span>
              {priority.has(m.id) && <span className="chip good">Ưu tiên</span>}
            </li>
          ))}
        </ol>
      </section>
      <div className="stack" style={{ gap: 10 }}>
        {nextUp && (
          <Link to={lessonPath(nextUp)} className="btn">
            Bắt đầu: {nextUp.lesson.title} <ArrowRight size={16} aria-hidden />
          </Link>
        )}
        <button
          type="button"
          className="btn ghost"
          onClick={() => {
            setDraft({})
            setAsking(true)
          }}
        >
          <RotateCcw size={16} aria-hidden /> Trả lời lại
        </button>
        <button
          type="button"
          className="btn ghost"
          onClick={() => {
            setProfile(null)
            navigate('/hoc')
          }}
        >
          Học theo thứ tự có sẵn
        </button>
      </div>
    </div>
  )
}
