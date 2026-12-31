import { Fragment, useEffect, useId, useRef, useState, type ReactNode } from 'react'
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

export function ProgressBar({ value, label }: { value: number; label?: string }) {
  const pct = Math.round(Math.max(0, Math.min(1, value)) * 100)
  return (
    <div className="progress-track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <div className="progress-fill" style={{ width: `${pct}%` }} />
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

export function Tile({ label, value, note }: { label: string; value: ReactNode; note?: ReactNode }) {
  return (
    <div className="tile">
      <div className="tile-label">{label}</div>
      <div className="tile-value">{value}</div>
      {note && <div className="tile-note">{note}</div>}
    </div>
  )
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
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="input-wrap">
        <input
          id={id}
          inputMode="numeric"
          autoComplete="off"
          value={value === 0 ? '' : num(value)}
          placeholder="0"
          onChange={(e) => {
            const digits = e.target.value.replace(/\D/g, '').slice(0, 14)
            onChange(digits ? Number(digits) : 0)
          }}
        />
        <span className="suffix">₫</span>
      </div>
      {hint && <span className="hint">{hint}</span>}
    </div>
  )
}

/** Ô nhập số có thanh trượt (lãi suất, số năm...). */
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
  const clamp = (v: number) => Math.max(min, Math.min(max, v))
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="input-wrap">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={Number.isFinite(value) ? value : ''}
          onChange={(e) => onChange(e.target.value === '' ? min : clamp(Number(e.target.value)))}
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
        onChange={(e) => onChange(Number(e.target.value))}
      />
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
              style={{ flexGrow: p.value, flexBasis: 0, background: p.color, color: p.darkText ? '#0b0b0b' : '#fff' }}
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
