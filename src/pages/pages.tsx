import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import {
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  Brain,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  Flag,
  Flame,
  Footprints,
  Globe,
  Rocket,
  RotateCcw,
  Search,
  Share,
  Signpost,
  Star,
  TrendingUp,
  Wallet,
  X,
  type LucideIcon,
} from 'lucide-react'
import { Quiz } from '../components/Quiz'
import { PhotoCredit, SourceItem } from '../components/Sources'
import { ProgressBar, ProgressRing } from '../components/ui'
import { allLessons, lessonPath, modules, questionByKey, questionKeys } from '../data'
import { actions } from '../data/actions'
import { scenarioByModule, scenarios } from '../data/scenarios'
import { glossary } from '../data/glossary'
import { allPhotos } from '../data/photos'
import { sources } from '../data/sources'
import type { ModuleIcon, Question, ToolId } from '../data/types'
import { dismissInstall, promptInstall, useInstall } from '../lib/pwa'
import { addReviewXp, liveStreak, recordAnswer, resetProgress, today } from '../lib/store'
import { LaiKep, LamPhat, MucTieu, TuDoTaiChinh } from '../tools/a'
import { KhoanVay, NganSach, QuyKhanCap, SucKhoe } from '../tools/b'
import { HoaVon } from '../tools/c'
import { toolById, tools } from '../tools/meta'
import { ActionCard } from './more'
import { useProgress } from './progress'

const moduleIcons: Record<ModuleIcon, LucideIcon> = {
  globe: Globe,
  flow: ArrowLeftRight,
  wallet: Wallet,
  chart: TrendingUp,
  brain: Brain,
  flag: Flag,
  steps: Footprints,
  rocket: Rocket,
}


// ---------- Trang chủ ----------

function HeroArt() {
  const bars = [34, 50, 70, 96, 128]
  return (
    <svg className="hero-art" viewBox="0 0 320 220" role="img" aria-label="Những cột tiền lớn dần theo thời gian">
      <line x1={20} y1={196} x2={300} y2={196} stroke="rgba(255,255,255,0.35)" strokeWidth={2} strokeLinecap="round" />
      {bars.map((h, i) => (
        <g key={h}>
          <rect
            x={36 + i * 54}
            y={196 - h}
            width={34}
            height={h}
            rx={8}
            fill="#fff"
            opacity={0.22 + i * 0.16}
            className="grow-y"
            style={{ ['--d' as string]: `${0.2 + i * 0.18}s`, ['--t' as string]: '0.8s' }}
          />
          <g className="pop" style={{ ['--d' as string]: `${0.9 + i * 0.18}s` }}>
            <g className="float" style={{ ['--d' as string]: `${i * 0.3}s` }}>
              <circle cx={53 + i * 54} cy={196 - h - 18} r={11} fill="#f2b84b" stroke="#c98a14" strokeWidth={1.5} />
              <text x={53 + i * 54} y={196 - h - 13.5} textAnchor="middle" fontSize={13} fontWeight={700} fill="#7a4f00">
                ₫
              </text>
            </g>
          </g>
        </g>
      ))}
      <path
        d="M53,150 C110,140 160,116 215,82 S262,44 276,34"
        pathLength={1}
        fill="none"
        stroke="#f2b84b"
        strokeWidth={3}
        strokeLinecap="round"
        strokeDasharray="1"
        className="draw"
        style={{ ['--d' as string]: '1.6s', ['--t' as string]: '1.4s' }}
      />
    </svg>
  )
}

/** Mời cài app lên màn hình chính; ẩn khi đã cài hoặc người dùng đã tắt. */
function InstallCard() {
  const { standalone, canPrompt, ios, dismissed } = useInstall()
  if (standalone || dismissed) return null
  return (
    <section className="card flat install" aria-label="Cài ứng dụng">
      <div className="icon-badge">
        <Download size={22} aria-hidden />
      </div>
      <div className="install-body stack" style={{ gap: 8 }}>
        <h3>Cài KaiEconomic lên điện thoại</h3>
        {canPrompt ? (
          <>
            <p className="small muted">Mở nhanh từ màn hình chính, chạy toàn màn hình và học được cả khi không có mạng.</p>
            <div>
              <button type="button" className="btn" onClick={() => void promptInstall()}>
                <Download size={16} aria-hidden /> Cài ứng dụng
              </button>
            </div>
          </>
        ) : ios ? (
          <p className="small muted">
            Trong Safari, bấm nút Chia sẻ <Share size={14} aria-hidden style={{ verticalAlign: '-2px' }} /> rồi chọn{' '}
            <strong>Thêm vào Màn hình chính</strong>. App sẽ chạy toàn màn hình và học được cả khi không có mạng.
          </p>
        ) : (
          <p className="small muted">
            Mở menu của trình duyệt rồi chọn <strong>Cài đặt ứng dụng</strong> hoặc <strong>Thêm vào màn hình chính</strong>. App sẽ chạy
            toàn màn hình và học được cả khi không có mạng.
          </p>
        )}
      </div>
      <button type="button" className="install-close" onClick={dismissInstall} aria-label="Ẩn lời mời cài ứng dụng">
        <X size={18} aria-hidden />
      </button>
    </section>
  )
}

export function Home() {
  const { state, ordered, path, doneCount, nextUp, moduleDone, priority, nextScenario } = useProgress()
  const started = doneCount > 0
  const streak = liveStreak(state)
  // Việc thực hành của những bài đã học mà chưa đánh dấu làm xong.
  const pending = path.filter((l) => state.completed[l.lesson.id] && actions[l.lesson.id] && !state.actions[l.lesson.id])
  const actionsDone = Object.keys(state.actions).filter((id) => actions[id]).length
  const scenariosDone = scenarios.filter((s) => state.scenarios[s.id]).length

  return (
    <div className="stack-lg fade-in">
      <section className={`hero ${started ? 'compact' : ''}`}>
        <div className="stack">
          {started && nextUp ? (
            <>
              <div className="eyebrow">Bài tiếp theo · {nextUp.module.title}</div>
              <h1>{nextUp.lesson.title}</h1>
            </>
          ) : started ? (
            <>
              <div className="eyebrow">Đã học xong cả {allLessons.length} bài</div>
              <h1>Ôn lại để nhớ lâu</h1>
            </>
          ) : (
            <>
              <h1>Hiểu về tiền, bằng ngôn ngữ đời thường</h1>
              <p>
                {allLessons.length} bài học ngắn có hình minh hoạ động: từ dòng tiền, quản lý tiền, đầu tư tới kinh doanh nhỏ. Mỗi bài 5 phút,
                có tình huống để tập ra quyết định và một việc nhỏ để làm ngay.
              </p>
            </>
          )}
          <div className="row wrap">
            {!started && !state.profile ? (
              <>
                <Link to="/bat-dau" className="btn">
                  Chọn lộ trình cho tôi <ArrowRight size={16} aria-hidden />
                </Link>
                {nextUp && (
                  <Link to={lessonPath(nextUp)} className="btn ghost">
                    Học từ bài đầu
                  </Link>
                )}
              </>
            ) : nextUp ? (
              <Link to={lessonPath(nextUp)} className="btn">
                {started ? 'Học tiếp' : 'Bắt đầu học'} <ArrowRight size={16} aria-hidden />
              </Link>
            ) : (
              <Link to="/on-tap" className="btn">
                Ôn tập <ArrowRight size={16} aria-hidden />
              </Link>
            )}
          </div>
        </div>
        {!started && <HeroArt />}
      </section>

      <section className="card">
        <div className="stats">
          <div className="stat">
            <ProgressRing value={doneCount / allLessons.length} size={52} />
            <div>
              <div className="stat-value">
                {doneCount}/{allLessons.length}
              </div>
              <div className="stat-label">bài đã học</div>
            </div>
          </div>
          <div className="stat">
            <div className="icon-badge">
              <Flame size={22} aria-hidden />
            </div>
            <div>
              <div className="stat-value">{streak}</div>
              <div className="stat-label">ngày liên tiếp</div>
            </div>
          </div>
          <div className="stat">
            <div className="icon-badge">
              <Star size={22} aria-hidden />
            </div>
            <div>
              <div className="stat-value">{state.xp}</div>
              <div className="stat-label">điểm thưởng</div>
            </div>
          </div>
        </div>
      </section>

      {started && (
        <section className="stack">
          <div className="spread">
            <h2>Từ hiểu tới làm</h2>
            <span className="small muted">
              {actionsDone}/{Object.keys(actions).length} việc đã làm
            </span>
          </div>
          {pending.length > 0 ? (
            <ActionCard key={pending[0].lesson.id} lessonId={pending[0].lesson.id} title={`Việc làm ngay · ${pending[0].lesson.title}`} />
          ) : (
            <p className="card small muted">Bạn đã làm hết việc của những bài đã học. Học thêm bài mới để nhận việc tiếp theo.</p>
          )}
          {pending.length > 1 && <p className="small muted">Còn {pending.length - 1} việc khác đang chờ ở các bài đã học.</p>}
        </section>
      )}

      {nextScenario && (
        <section className="stack">
          <div className="spread">
            <h2>Tập ra quyết định</h2>
            <span className="small muted">
              {scenariosDone}/{scenarios.length} tình huống
            </span>
          </div>
          <Link to={`/tinh-huong/${nextScenario.id}`} className="card tool-card">
            <div className="icon-badge">
              <Signpost size={22} aria-hidden />
            </div>
            <div style={{ flex: 1 }}>
              <div className="eyebrow">{nextScenario.who}</div>
              <h3>{nextScenario.title}</h3>
              <p className="small muted">{nextScenario.intro}</p>
            </div>
            <ArrowRight size={18} aria-hidden style={{ alignSelf: 'center' }} />
          </Link>
        </section>
      )}

      <section className="stack">
        <div className="spread">
          <h2>Lộ trình {modules.length} chương</h2>
          <Link to="/hoc" className="text-link">
            Xem tất cả bài học
          </Link>
        </div>
        <div className="grid-3">
          {ordered.map((m) => {
            const i = modules.indexOf(m)
            const Icon = moduleIcons[m.icon]
            const done = moduleDone(m)
            const first = m.lessons.find((l) => !state.completed[l.id]) ?? m.lessons[0]
            return (
              <Link key={m.id} to={`/hoc/${m.id}/${first.id}`} className="card module-card">
                <div className="spread">
                  <div className="icon-badge">
                    <Icon size={22} aria-hidden />
                  </div>
                  <span className={`chip ${priority.has(m.id) ? 'good' : ''}`}>{priority.has(m.id) ? 'Gợi ý cho bạn' : `Chương ${i + 1}`}</span>
                </div>
                <div>
                  <h3>{m.title}</h3>
                  <p className="small muted">{m.tagline}</p>
                </div>
                <div className="stack" style={{ gap: 6, marginTop: 'auto' }}>
                  <ProgressBar value={done / m.lessons.length} label={`Tiến độ chương ${m.title}`} />
                  <span className="small muted">
                    {done}/{m.lessons.length} bài
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="stack">
        <div className="spread">
          <h2>Công cụ tính nhanh</h2>
          <Link to="/cong-cu" className="text-link">
            Tất cả công cụ
          </Link>
        </div>
        <div className="grid-2">
          {tools.slice(0, 4).map((t) => (
            <Link key={t.id} to={`/cong-cu/${t.id}`} className="card tool-card">
              <div className="icon-badge">
                <t.icon size={22} aria-hidden />
              </div>
              <div>
                <h3>{t.title}</h3>
                <p className="small muted">{t.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <InstallCard />

      <p className="footer-note">
        Nội dung là kiến thức phổ thông để bạn tự ra quyết định, không phải lời khuyên đầu tư cá nhân.
        <br />
        Kiến thức được tổng hợp từ sách và dữ liệu chính thức, xem <Link to="/nguon">danh mục nguồn tham khảo</Link>. Tiến độ học chỉ lưu
        trên thiết bị của bạn.
      </p>
    </div>
  )
}

// ---------- Lộ trình học ----------

export function Learn() {
  const { state, ordered, doneCount, nextUp, moduleDone, priority } = useProgress()
  return (
    <div className="narrow stack-lg fade-in">
      <header className="stack" style={{ gap: 8 }}>
        <h1>Lộ trình học</h1>
        <p className="muted">
          {modules.length} chương, {allLessons.length} bài. Cuối mỗi chương có một tình huống để tập ra quyết định. Đã học {doneCount} bài.
        </p>
        <p className="small">
          {state.profile ? 'Các chương đã được sắp theo câu trả lời của bạn. ' : 'Chưa biết bắt đầu từ đâu? '}
          <Link to="/bat-dau" className="text-link inline">
            {state.profile ? 'Xem hoặc đổi lộ trình' : 'Chọn lộ trình cho tôi'}
          </Link>
        </p>
      </header>
      {ordered.map((m) => {
        const mi = modules.indexOf(m)
        const Icon = moduleIcons[m.icon]
        const sc = scenarioByModule[m.id]
        const played = sc ? state.scenarios[sc.id] : undefined
        return (
          <section key={m.id} className="card stack">
            <div className="row">
              <div className="icon-badge">
                <Icon size={22} aria-hidden />
              </div>
              <div style={{ flex: 1 }}>
                <div className="eyebrow">
                  Chương {mi + 1}
                  {priority.has(m.id) && ' · Gợi ý cho bạn'}
                </div>
                <h2>{m.title}</h2>
              </div>
              <span className={`chip ${moduleDone(m) === m.lessons.length ? 'good' : ''}`}>
                {moduleDone(m) === m.lessons.length && <Check size={13} aria-label="Đã xong" />}
                {moduleDone(m)}/{m.lessons.length}
              </span>
            </div>
            <p className="muted small">{m.tagline}</p>
            <div>
              {m.lessons.map((l, i) => {
                const done = state.completed[l.id]
                const isNext = doneCount > 0 && nextUp?.lesson.id === l.id
                return (
                  <Link key={l.id} to={`/hoc/${m.id}/${l.id}`} className={`lesson-row ${isNext ? 'next' : ''}`} aria-current={isNext ? 'step' : undefined}>
                    <span className={`lesson-num ${done ? 'done' : ''}`}>{done ? <Check size={15} aria-label="Đã học" /> : i + 1}</span>
                    <span style={{ flex: 1 }}>
                      <span style={{ fontWeight: 500 }}>{l.title}</span>
                      <span className="small muted row" style={{ gap: 6 }}>
                        <Clock size={12} aria-hidden /> {l.minutes} phút
                        {done && ` · ${done.score}/${done.total} câu đúng`}
                        {isNext && <span className="chip good">Học tiếp</span>}
                      </span>
                    </span>
                    <ChevronRight size={18} className="muted" aria-hidden />
                  </Link>
                )
              })}
              {sc && (
                <Link to={`/tinh-huong/${sc.id}`} className="lesson-row scenario-row">
                  <span className={`lesson-num ${played ? 'done' : ''}`}>{played ? <Check size={15} aria-label="Đã chơi" /> : <Signpost size={15} aria-hidden />}</span>
                  <span style={{ flex: 1 }}>
                    <span style={{ fontWeight: 500 }}>Tình huống: {sc.title}</span>
                    <span className="small muted row" style={{ gap: 6 }}>
                      {sc.steps.length} quyết định
                      {played && ` · ${played.score}/${played.total} điểm`}
                    </span>
                  </span>
                  <ChevronRight size={18} className="muted" aria-hidden />
                </Link>
              )}
            </div>
          </section>
        )
      })}
      <div className="row" style={{ justifyContent: 'center' }}>
        <button
          type="button"
          className="btn ghost small"
          onClick={() => {
            if (window.confirm('Xoá toàn bộ tiến độ học, việc đã làm và lộ trình đã chọn trên thiết bị này?')) resetProgress()
          }}
        >
          <RotateCcw size={14} aria-hidden /> Xoá tiến độ học
        </button>
      </div>
    </div>
  )
}

// ---------- Công cụ ----------

const toolViews: Record<ToolId, () => React.JSX.Element> = {
  'lai-kep': LaiKep,
  'ngan-sach': NganSach,
  'quy-khan-cap': QuyKhanCap,
  'lam-phat': LamPhat,
  'khoan-vay': KhoanVay,
  'muc-tieu': MucTieu,
  'tu-do-tai-chinh': TuDoTaiChinh,
  'suc-khoe-tai-chinh': SucKhoe,
  'hoa-von': HoaVon,
}

export function Tools() {
  return (
    <div className="stack-lg fade-in">
      <header className="stack" style={{ gap: 8 }}>
        <h1>Công cụ</h1>
        <p className="muted">Đổi các con số để thấy kiến thức trong bài áp vào hoàn cảnh của bạn ra sao. Mọi phép tính chạy ngay trên máy bạn.</p>
      </header>
      <div className="grid-2">
        {tools.map((t) => (
          <Link key={t.id} to={`/cong-cu/${t.id}`} className="card tool-card">
            <div className="icon-badge">
              <t.icon size={22} aria-hidden />
            </div>
            <div>
              <h3>{t.title}</h3>
              <p className="small muted">{t.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export function ToolPage() {
  const { toolId = '' } = useParams()
  const meta = toolById[toolId as ToolId]
  if (!meta) return <Navigate to="/cong-cu" replace />
  const View = toolViews[meta.id]
  const related = allLessons.filter((l) => l.lesson.tool === meta.id)
  return (
    <div className="stack-lg fade-in">
      <header>
        <Link to="/cong-cu" className="back-link">
          <ChevronLeft size={16} aria-hidden /> Tất cả công cụ
        </Link>
        <h1>{meta.title}</h1>
        <p className="muted" style={{ marginTop: 6 }}>
          {meta.desc}
        </p>
      </header>
      <View />
      {related.length > 0 && (
        <section className="card stack" style={{ gap: 4 }}>
          <h2 style={{ fontSize: '1rem' }}>Bài học liên quan</h2>
          <div>
            {related.map((l) => (
              <Link key={l.lesson.id} to={lessonPath(l)} className="lesson-row">
                <BookOpen size={18} className="muted" aria-hidden />
                <span style={{ flex: 1, fontWeight: 500 }}>{l.lesson.title}</span>
                <ChevronRight size={18} className="muted" aria-hidden />
              </Link>
            ))}
          </div>
        </section>
      )}
      <p className="small muted">Kết quả chỉ để tham khảo và phụ thuộc vào các giả định bạn nhập. Lợi nhuận thực tế không đều và không được bảo đảm.</p>
    </div>
  )
}

// ---------- Ôn tập ----------

const REVIEW_SIZE = 8

export function Review() {
  const { state } = useProgress()
  const [round, setRound] = useState(0)
  const [result, setResult] = useState<number | null>(null)

  const learned = allLessons.filter((l) => state.completed[l.lesson.id])
  const fromLearned = learned.length >= 3

  const missedCount = Object.keys(state.missed).filter((k) => questionByKey[k]).length

  const { questions, due } = useMemo(() => {
    // Câu từng sai và đã tới hạn được hỏi trước, cũ nhất lên đầu; phần còn lại bốc ngẫu nhiên.
    const now = today()
    const due = Object.entries(state.missed)
      .filter(([key, m]) => m.due <= now && questionByKey[key])
      .sort((a, b) => a[1].due.localeCompare(b[1].due))
      .slice(0, REVIEW_SIZE)
      .map(([key]) => questionByKey[key].q)
    const pool: Question[] = (fromLearned ? learned : allLessons).flatMap((l) => l.lesson.quiz).filter((q) => !due.includes(q))
    const picked: Question[] = [...due]
    const copy = [...pool]
    while (picked.length < REVIEW_SIZE && copy.length > 0) {
      picked.push(copy.splice(Math.floor(Math.random() * copy.length), 1)[0])
    }
    return { questions: picked, due: new Set(due) }
    // Chỉ bốc lại câu hỏi khi bắt đầu lượt mới.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round])

  // Có kết quả thì cuộn để điểm số nằm giữa màn hình.
  const resultBox = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (result !== null) resultBox.current?.scrollIntoView({ block: 'center' })
  }, [result])

  return (
    <div className="narrow stack-lg fade-in">
      <header className="stack" style={{ gap: 8 }}>
        <h1>Ôn tập</h1>
        <p className="muted">
          {REVIEW_SIZE} câu hỏi {fromLearned ? 'từ những bài bạn đã học' : 'từ toàn bộ lộ trình'}. Tự kiểm tra giúp nhớ lâu hơn đọc lại.
        </p>
        <p className="small muted" role="status">
          {due.size > 0
            ? `Lượt này có ${due.size} câu bạn từng trả lời sai. Trả lời đúng thì câu đó quay lại sau 3 ngày, rồi 7 ngày, rồi được coi là đã nhớ.`
            : missedCount > 0
              ? `${missedCount} câu bạn từng trả lời sai đang chờ tới ngày hỏi lại.`
              : 'Câu nào trả lời sai sẽ được hỏi lại vào những ngày sau, thưa dần cho tới khi bạn nhớ.'}
        </p>
      </header>
      <section className="card stack">
        {result === null ? (
          <Quiz
            key={round}
            questions={questions}
            flagged={due}
            onAnswer={(q, correct) => {
              const key = questionKeys.get(q)
              if (key) recordAnswer(key, correct)
            }}
            onFinish={(score) => {
              addReviewXp(score)
              setResult(score)
            }}
          />
        ) : (
          <div ref={resultBox} className="stack fade-in" style={{ alignItems: 'center', textAlign: 'center' }}>
            <div className="result-score">
              {result}/{questions.length}
            </div>
            <p>{result >= questions.length - 1 ? 'Rất chắc kiến thức.' : result >= questions.length / 2 ? 'Khá ổn, ôn thêm vài lượt nữa nhé.' : 'Nên xem lại các bài học rồi quay lại thử tiếp.'}</p>
            <span className="chip good">+{result * 5} điểm thưởng</span>
            <div className="row wrap" style={{ justifyContent: 'center' }}>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setResult(null)
                  setRound((r) => r + 1)
                }}
              >
                <RotateCcw size={16} aria-hidden /> Lượt mới
              </button>
              <Link to="/hoc" className="btn ghost">
                Về lộ trình học
              </Link>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}

// ---------- Từ điển ----------

function fold(s: string) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
}

export function Glossary() {
  const [query, setQuery] = useState('')
  const q = fold(query.trim().replace(/\s+/g, ' '))
  // Thuật ngữ khớp tên xếp trước, khớp trong phần giải thích xếp sau.
  const inTerm = glossary.filter((t) => fold(t.term).includes(q))
  const items = q ? [...inTerm, ...glossary.filter((t) => !inTerm.includes(t) && fold(t.def).includes(q))] : glossary
  return (
    <div className="narrow stack-lg fade-in">
      <header className="stack" style={{ gap: 8 }}>
        <h1>Từ điển thuật ngữ</h1>
        <p className="muted">{glossary.length} thuật ngữ tài chính thường gặp, giải thích bằng một câu.</p>
      </header>
      <label className="search">
        <Search size={18} className="muted" aria-hidden />
        <span className="sr-only">Tìm thuật ngữ</span>
        <input type="search" placeholder="Tìm thuật ngữ, gõ không dấu cũng được" value={query} onChange={(e) => setQuery(e.target.value)} />
      </label>
      {q && items.length > 0 && (
        <p className="small muted" role="status" style={{ marginTop: -12 }}>
          {items.length} kết quả
        </p>
      )}
      <dl className="card" style={{ margin: 0, paddingTop: 6, paddingBottom: 6 }}>
        {items.map((t) => (
          <div key={t.term} className="term">
            <dt>{t.term}</dt>
            <dd>{t.def}</dd>
          </div>
        ))}
        {items.length === 0 && <p className="muted" style={{ padding: '14px 0' }}>Không tìm thấy thuật ngữ nào khớp với “{query}”.</p>}
      </dl>
    </div>
  )
}

// ---------- Nguồn tham khảo ----------

export function SourcesPage() {
  const groups = [
    { kind: 'book', title: 'Sách nên đọc' },
    { kind: 'paper', title: 'Nghiên cứu gốc' },
    { kind: 'data', title: 'Dữ liệu và văn bản chính thức' },
  ] as const
  return (
    <div className="narrow stack-lg fade-in">
      <header className="stack" style={{ gap: 8 }}>
        <h1>Nguồn tham khảo</h1>
        <p className="muted">
          Kiến thức trong ứng dụng được tổng hợp và diễn đạt lại từ các nguồn dưới đây. Mỗi bài học cũng ghi rõ nguồn của riêng nó ở cuối
          bài.
        </p>
      </header>
      {groups.map((g) => (
        <section key={g.kind} className="card stack">
          <h2>{g.title}</h2>
          {sources
            .filter((s) => s.kind === g.kind)
            .map((s) => (
              <SourceItem key={s.id} s={s} />
            ))}
        </section>
      ))}
      <section className="card stack">
        <h2>Ảnh tư liệu</h2>
        <p className="small muted">Ảnh đã được thu nhỏ để tải nhanh trên điện thoại, nội dung không chỉnh sửa.</p>
        {allPhotos.map((p) => (
          <div key={p.src} className="photo-row">
            <img src={p.src} alt="" loading="lazy" />
            <p className="small">
              {p.alt}. <PhotoCredit p={p} />
            </p>
          </div>
        ))}
      </section>
      <section className="card stack">
        <h2>Hình ảnh và phông chữ</h2>
        <p className="small">
          Toàn bộ hình minh hoạ động trong các bài học do KaiEconomic tự vẽ bằng SVG. Các con số trong hình lấy từ ví dụ của chính bài học
          và được tính bằng cùng công thức với phần Công cụ.
        </p>
        <p className="small">
          Biểu tượng: Lucide (giấy phép ISC). Phông chữ: Be Vietnam Pro (giấy phép SIL Open Font License 1.1).
        </p>
      </section>
    </div>
  )
}
