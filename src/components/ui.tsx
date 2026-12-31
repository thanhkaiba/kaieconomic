import { Fragment, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { AlertTriangle, CircleCheck, CircleX } from 'lucide-react'
import { num } from '../lib/format'

/** Hiển thị chuỗi có **in đậm**. */
export function Rich({ text }: { text: string }) {
  const parts = text.split('**')
  return (
    <>
      {parts.map((p, i) => (i % 2 === 1 ? <strong key={i}>{p}</strong> : <Fragment key={i}>{p}</Fragment>))}
    </>
  )
}

export function ProgressBar({ value, label, tone }: { value: number; label?: string; tone?: Tone }) {
  const pct = Math.round(Math.max(0, Math.min(1, value)) * 100)
  return (
    <div className="progress-track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <div className="progress-fill" style={{ width: `${pct}%`, background: tone ? `var(--${tone})` : undefined }} />
    </div>
  )
}

export function ProgressRing({ value, size = 64 }: { value: number; size?: number }) {
  const r = (size - 8) / 2
  const c = 2 * Math.PI * r
  const v = Math.max(0, Math.min(1, value))
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`Hoàn thành ${Math.round(v * 100)}%`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--brand-soft)" strokeWidth={8} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="var(--brand)"
        strokeWidth={8}
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - v)}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        style={{ transition: 'stroke-dashoffset 0.6s ease' }}
      />
      <text x="50%" y="50%" dy="0.35em" textAnchor="middle" fontSize={size * 0.24} fontWeight={700} fill="var(--ink)">
        {Math.round(v * 100)}%
      </text>
    </svg>
  )
}

export type Tone = 'good' | 'warn' | 'bad'

export function Status({ tone, children }: { tone: Tone; children: ReactNode }) {
  const Icon = tone === 'good' ? CircleCheck : tone === 'warn' ? AlertTriangle : CircleX
  return (
    <span className={`status ${tone}`}>
      <Icon size={14} aria-hidden /> {children}
    </span>
  )
}

/** Dòng kết quả chính, dính dưới thanh trên cùng để luôn thấy khi đang chỉnh số. */
export function ResultBar({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="result-bar" role="status">
      <span className="small">{label}</span>
      <b>{value}</b>
    </div>
  )
}

export function Tile({ label, value, note }: { label: string; value: ReactNode; note?: ReactNode }) {
  return (
    <div className="tile">
      <div className="tile-label">{label}</div>
      <div className="tile-value">{value}</div>
      {note && <div className="tile-note">{note}</div>}
    </div>
  )
}

/** Vị trí con trỏ ngay sau chữ số thứ `k` trong chuỗi đã có dấu chấm phân cách. */
function caretAfterDigits(text: string, k: number): number {
  if (k <= 0) return 0
  let seen = 0
  for (let i = 0; i < text.length; i++) {
    if (text[i] >= '0' && text[i] <= '9' && ++seen === k) return i + 1
  }
  return text.length
}

/** Ô nhập số tiền, tự thêm dấu chấm phân cách hàng nghìn. */
export function MoneyField({
  label,
  value,
  onChange,
  hint,
}: {
  label: string
  value: number
  onChange: (v: number) => void
  hint?: string
}) {
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  // Số chữ số nằm bên trái con trỏ sau lần gõ gần nhất, để đặt lại con trỏ sau khi chèn dấu chấm.
  const caret = useRef<number | null>(null)
  const [, bump] = useState(0)
  const shown = value === 0 ? '' : num(value)

  useLayoutEffect(() => {
    const el = input.current
    if (caret.current === null || !el || document.activeElement !== el) return
    const pos = caretAfterDigits(el.value, caret.current)
    el.setSelectionRange(pos, pos)
    caret.current = null
  })

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="input-wrap">
        <input
          id={id}
          ref={input}
          inputMode="numeric"
          autoComplete="off"
          value={shown}
          placeholder="0"
          onChange={(e) => {
            const raw = e.target.value
            const at = e.target.selectionStart ?? raw.length
            let digits = raw.replace(/\D/g, '')
            let before = raw.slice(0, at).replace(/\D/g, '').length
            // Xoá lùi đúng vào dấu chấm: số chữ số không đổi, nên xoá chữ số đứng trước con trỏ.
            if (digits === shown.replace(/\D/g, '') && raw.length < shown.length && before > 0) {
              digits = digits.slice(0, before - 1) + digits.slice(before)
              before -= 1
            }
            digits = digits.slice(0, 12)
            const next = digits ? Number(digits) : 0
            // Số 0 ở đầu bị bỏ khi định dạng lại, nên con trỏ cũng lùi theo.
            const dropped = digits.length - (next === 0 ? 0 : String(next).length)
            caret.current = Math.max(0, before - dropped)
            onChange(next)
            bump((n) => n + 1)
          }}
        />
        <span className="suffix">₫</span>
      </div>
      {hint && <span className="hint">{hint}</span>}
    </div>
  )
}

/** Ô nhập số có thanh trượt (lãi suất, số năm...). Nhận cả dấu phẩy lẫn dấu chấm thập phân. */
export function NumField({
  label,
  value,
  onChange,
  suffix,
  min,
  max,
  step = 1,
  hint,
}: {
  label: string
  value: number
  onChange: (v: number) => void
  suffix: string
  min: number
  max: number
  step?: number
  hint?: string
}) {
  const id = useId()
  // Chữ đang gõ dở (ví dụ ô trống hoặc "7,"): giữ nguyên trên màn hình, chỉ ghi nhận khi là số hợp lệ.
  const [draft, setDraft] = useState<string | null>(null)
  const decimals = (String(step).split('.')[1] ?? '').length
  const snap = (v: number) => {
    const stepped = Number((Math.round(v / step) * step).toFixed(decimals))
    return Math.max(min, Math.min(max, stepped))
  }
  const commit = (text: string) => {
    const v = Number(text.trim().replace(',', '.'))
    if (text.trim() !== '' && Number.isFinite(v)) onChange(snap(v))
  }
  const vi = (v: number) => String(v).replace('.', ',')
  // "20%/năm" viết liền, "30 năm" có khoảng trắng.
  const withUnit = (v: number) => (suffix.startsWith('%') ? `${vi(v)}${suffix}` : `${vi(v)} ${suffix}`)
  const shown = Number.isFinite(value) ? vi(value) : ''
  // Số đang gõ nằm ngoài khoảng cho phép: nói rõ app đang tính với số nào.
  const typed = draft === null || draft.trim() === '' ? null : Number(draft.replace(',', '.'))
  const outOfRange = typed !== null && Number.isFinite(typed) && (typed < min || typed > max)
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="input-wrap">
        <input
          id={id}
          type="text"
          inputMode={decimals === 0 ? 'numeric' : 'decimal'}
          autoComplete="off"
          value={draft ?? shown}
          onChange={(e) => {
            const text = e.target.value.replace(/[^\d.,]/g, '').slice(0, 8)
            setDraft(text)
            commit(text)
          }}
          onBlur={() => setDraft(null)}
        />
        <span className="suffix">{suffix}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={label}
        style={{ '--fill': `${max > min ? ((Math.max(min, Math.min(max, value)) - min) / (max - min)) * 100 : 0}%` } as CSSProperties}
        onChange={(e) => {
          setDraft(null)
          onChange(Number(e.target.value))
        }}
      />
      <div className="range-ends" aria-hidden>
        <span>{vi(min)}</span>
        <span>{withUnit(max)}</span>
      </div>
      {outOfRange && (
        <span className="hint warn" role="status">
          Chỉ nhận từ {vi(min)} đến {withUnit(max)}. Đang tính với {shown}.
        </span>
      )}
      {hint && <span className="hint">{hint}</span>}
    </div>
  )
}

export function Segmented<T extends string | number>({
  options,
  value,
  onChange,
  label,
}: {
  options: { value: T; label: string }[]
  value: T
  onChange: (v: T) => void
  label: string
}) {
  return (
    <div className="segmented" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={String(o.value)} type="button" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  )
}

export interface Part {
  name: string
  value: number
  color: string
  /** Chữ in trong ô, mặc định là phần trăm */
  text?: string
  /** Dùng chữ tối trên nền sáng (ví dụ màu vàng) */
  darkText?: boolean
}

/** Thanh chia phần: một tổng thể chia thành các phần theo tỷ lệ. */
export function SegBar({ parts, label }: { parts: Part[]; label: string }) {
  const total = parts.reduce((s, p) => s + p.value, 0)
  const shown = parts.filter((p) => p.value > 0)
  return (
    <div className="stack" style={{ gap: 10 }}>
      <div
        className="segbar"
        role="img"
        aria-label={`${label}: ${shown.map((p) => `${p.name} ${Math.round((p.value / total) * 100)}%`).join(', ')}`}
      >
        {shown.map((p) => {
          const share = p.value / total
          return (
            <div
              key={p.name}
              title={`${p.name}: ${Math.round(share * 100)}%`}
              style={{ flexGrow: p.value, flexBasis: 0, background: p.color, color: '#0b0b0b' }}
            >
              {share >= 0.09 ? (p.text ?? `${Math.round(share * 100)}%`) : ''}
            </div>
          )
        })}
      </div>
      <div className="legend">
        {shown.map((p) => (
          <span key={p.name}>
            <i className="swatch" style={{ background: p.color }} />
            {p.name}
          </span>
        ))}
      </div>
    </div>
  )
}

/** Đo chiều rộng thật của phần tử để vẽ biểu đồ đúng tỷ lệ 1 đơn vị = 1px. */
export function useWidth<T extends HTMLElement>(fallback = 600) {
  const ref = useRef<T>(null)
  const [width, setWidth] = useState(fallback)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => setWidth(Math.max(240, el.clientWidth))
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [ref, width] as const
}
