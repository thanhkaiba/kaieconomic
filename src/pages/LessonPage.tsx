import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, ChevronLeft, Clock, Lightbulb, RotateCcw, Signpost, TriangleAlert } from 'lucide-react'
import { Quiz } from '../components/Quiz'
import { SourceItem } from '../components/Sources'
import { Rich } from '../components/ui'
import { lessonById, lessonPath, questionKeys } from '../data'
import { scenarioByModule } from '../data/scenarios'
import { extras } from '../data/extras'
import { photos } from '../data/photos'
import { PhotoCredit } from '../components/Sources'
import { sourceById } from '../data/sources'
import type { Block } from '../data/types'
import { XP_PER_CORRECT, XP_PER_LESSON, completeLesson, recordAnswer } from '../lib/store'
import { ActionCard } from './more'
import { useProgress } from './progress'
import { Scene } from '../scenes'
import { toolById } from '../tools/meta'

function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case 'p':
      return (
        <p>
          <Rich text={b.text} />
        </p>
      )
    case 'h':
      return <h2>{b.text}</h2>
    case 'list':
      return (
        <ul>
          {b.items.map((it, i) => (
            <li key={i}>
              <Rich text={it} />
            </li>
          ))}
        </ul>
      )
    case 'example':
      return (
        <div className="callout example">
          <span className="callout-title">{b.title}</span>
          <div>
            <Rich text={b.text} />
          </div>
        </div>
      )
    case 'tip':
      return (
        <div className="callout tip">
          <Lightbulb size={18} aria-hidden />
          <div>
            <Rich text={b.text} />
          </div>
        </div>
      )
    case 'warn':
      return (
        <div className="callout warn">
          <TriangleAlert size={18} aria-hidden />
          <div>
            <Rich text={b.text} />
          </div>
        </div>
      )
    case 'table':
      return (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                {b.head.map((h, i) => (
                  <th key={i}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => (
                    <td key={c}>
                      <Rich text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
  }
}

export function LessonPage() {
  const { lessonId = '' } = useParams()
  const ref = lessonById[lessonId]
  const { state, path } = useProgress()
  const [result, setResult] = useState<number | null>(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    setResult(null)
    setAttempt(0)
    window.scrollTo(0, 0)
  }, [lessonId])

  if (!ref) return <Navigate to="/hoc" replace />
  const { lesson, module } = ref
  // Bài trước và bài sau đi theo lộ trình của người học (có thể đã sắp lại theo hồ sơ).
  const index = path.findIndex((l) => l.lesson.id === lesson.id)
  const extra = extras[lesson.id]
  const prev = path[index - 1]
  const next = path[index + 1]
  // Hết chương thì mời chơi tình huống của chương đó.
  const scenario = !next || next.module.id !== module.id ? scenarioByModule[module.id] : undefined
  const done = state.completed[lesson.id]
  const weak = result !== null && result < lesson.quiz.length - 1

  // Có kết quả thì cuộn để điểm số nằm giữa màn hình, không bị thanh trên che.
  const resultBox = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (result !== null) resultBox.current?.scrollIntoView({ block: 'center' })
  }, [result])
  const tool = lesson.tool ? toolById[lesson.tool] : null
  const pos = module.lessons.findIndex((l) => l.id === lesson.id) + 1

  const finish = (score: number) => {
    completeLesson(lesson.id, score, lesson.quiz.length)
    setResult(score)
  }

  return (
    <article className="narrow lesson stack-lg fade-in" key={lesson.id}>
      <header>
        <Link to="/hoc" className="back-link">
          <ChevronLeft size={16} aria-hidden /> Lộ trình học
        </Link>
        <div className="row wrap" style={{ gap: 8 }}>
          <span className="eyebrow">
            {module.title} · Bài {pos}/{module.lessons.length}
          </span>
          <span className="chip">
            <Clock size={12} aria-hidden /> {lesson.minutes} phút
          </span>
          {done && (
            <span className="chip good">
              <Check size={12} aria-hidden /> Đã học
            </span>
          )}
        </div>
        <h1>{lesson.title}</h1>
        <p className="lead">{lesson.summary}</p>
      </header>

      {extra && <Scene id={extra.scene} caption={extra.caption} />}

      <div className="prose">
        {lesson.blocks.map((b, i) => (
          <BlockView key={i} b={b} />
        ))}
      </div>

      {(photos[lesson.id] ?? []).map((p) => (
        <figure key={p.src} className="photo">
          <img src={p.src} alt={p.alt} loading="lazy" />
          <figcaption>
            {p.caption} <PhotoCredit p={p} />
          </figcaption>
        </figure>
      ))}

      <section className="card stack">
        <h2>Điều cần nhớ</h2>
        <ul className="takeaways">
          {lesson.takeaways.map((t, i) => (
            <li key={i}>
              <Check size={18} aria-hidden />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </section>

      {tool && (
        <Link to={`/cong-cu/${tool.id}`} className="card tool-card">
          <div className="icon-badge">
            <tool.icon size={22} aria-hidden />
          </div>
          <div style={{ flex: 1 }}>
            <div className="eyebrow">Thử với con số của bạn</div>
            <h3>{tool.title}</h3>
            <p className="small muted">{tool.desc}</p>
          </div>
          <ArrowRight size={18} aria-hidden style={{ alignSelf: 'center' }} />
        </Link>
      )}

      <section className="card stack" aria-labelledby="quiz-title">
        <h2 id="quiz-title">Kiểm tra nhanh</h2>
        {result === null ? (
          <Quiz
            key={attempt}
            questions={lesson.quiz}
            onFinish={finish}
            onAnswer={(q, correct) => {
              // Câu sai được ghi lại để trang Ôn tập hỏi lại sau.
              const key = questionKeys.get(q)
              if (key && !correct) recordAnswer(key, false)
            }}
          />
        ) : (
          <div ref={resultBox} className="stack fade-in" style={{ alignItems: 'center', textAlign: 'center' }}>
            <div className="result-score">
              {result}/{lesson.quiz.length}
            </div>
            <p>
              {result === lesson.quiz.length
                ? 'Tuyệt vời, bạn nắm chắc bài này rồi.'
                : result >= lesson.quiz.length - 1
                  ? 'Khá tốt. Xem lại phần giải thích của câu sai là ổn.'
                  : 'Bạn nên đọc lại bài một lượt rồi thử lại nhé.'}
            </p>
            <span className="chip good">+{XP_PER_LESSON + Math.max(result, done?.score ?? 0) * XP_PER_CORRECT} điểm thưởng cho lần làm tốt nhất</span>
            {scenario && <p className="small muted">Bạn đã đi hết chương này. Thử áp dụng vào một tình huống trước khi sang chương mới.</p>}
            <div className="stack" style={{ gap: 10, alignSelf: 'stretch' }}>
              {/* Làm chưa tốt thì nút chính là "Làm lại", khớp với lời khuyên phía trên. */}
              <button
                type="button"
                className={`btn ${weak ? '' : 'ghost'}`}
                onClick={() => {
                  setResult(null)
                  setAttempt((a) => a + 1)
                }}
              >
                <RotateCcw size={16} aria-hidden /> Làm lại
              </button>
              {scenario && (
                <Link to={`/tinh-huong/${scenario.id}`} className={`btn ${weak ? 'ghost' : ''}`}>
                  <Signpost size={16} aria-hidden /> Tình huống: {scenario.title}
                </Link>
              )}
              {next ? (
                <Link to={lessonPath(next)} className={`btn ${weak || scenario ? 'ghost' : ''}`}>
                  {scenario ? `Sang chương: ${next.module.title}` : 'Bài tiếp theo'} <ArrowRight size={16} aria-hidden />
                </Link>
              ) : scenario ? null : (
                <Link to="/" className={`btn ${weak ? 'ghost' : ''}`}>
                  Hoàn thành lộ trình <ArrowRight size={16} aria-hidden />
                </Link>
              )}
            </div>
          </div>
        )}
      </section>

      <ActionCard lessonId={lesson.id} />

      {extra && extra.sources.length > 0 && (
        <section className="stack" aria-labelledby="src-title">
          <h2 id="src-title">Nguồn và đọc thêm</h2>
          {extra.sources.map((id) => (
            <SourceItem key={id} s={sourceById[id]} />
          ))}
          <p className="small muted">
            Hình minh hoạ động do KaiEconomic tự vẽ.
            {(photos[lesson.id] ?? []).length > 0 && ' Ảnh tư liệu lấy từ Wikimedia Commons, tác giả và giấy phép ghi ngay dưới ảnh.'}
          </p>
        </section>
      )}

      <nav className="spread" aria-label="Chuyển bài">
        {prev ? (
          <Link to={lessonPath(prev)} className="btn ghost small">
            <ArrowLeft size={15} aria-hidden /> Bài trước
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={lessonPath(next)} className="btn ghost small">
            Bài sau <ArrowRight size={15} aria-hidden />
          </Link>
        )}
      </nav>
    </article>
  )
}
