import type { CSSProperties, ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

/** Khung vẽ chung: mọi hình đều dùng hệ toạ độ 360×200. */
export function Svg({ label, children, h = 200 }: { label: string; children: ReactNode; h?: number }) {
  return (
    <svg viewBox={`0 0 360 ${h}`} role="img" aria-label={label}>
      {children}
    </svg>
  )
}

type Vars = CSSProperties & Record<`--${string}`, string | number>

/** Độ trễ (giây) và thời lượng cho các lớp animation. */
export function d(delay: number, duration?: number): Vars {
  const v: Vars = { '--d': `${delay}s` }
  if (duration !== undefined) v['--t'] = `${duration}s`
  return v
}

/** Tham số cho lớp .fly / .fly-once: bay từ (x0,y0) đến (x1,y1). */
export function fly(x0: number, y0: number, x1: number, y1: number, delay = 0, duration = 2.4): Vars {
  return {
    '--x0': `${x0}px`,
    '--y0': `${y0}px`,
    '--x1': `${x1}px`,
    '--y1': `${y1}px`,
    '--d': `${delay}s`,
    '--t': `${duration}s`,
  }
}

interface TProps {
  x: number
  y: number
  children: ReactNode
  size?: number
  weight?: number
  anchor?: 'start' | 'middle' | 'end'
  fill?: string
  className?: string
  style?: CSSProperties
}

export function T({ x, y, children, size = 11.5, weight = 500, anchor = 'middle', fill, className, style }: TProps) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fontWeight={weight}
      textAnchor={anchor}
      className={className}
      style={fill ? { fill, ...style } : style}
    >
      {children}
    </text>
  )
}

/** Biểu tượng đặt tâm tại (x, y). */
export function I({
  icon: Icon,
  x,
  y,
  s = 20,
  className = 'c-ink',
  sw = 2,
  color,
}: {
  icon: LucideIcon
  x: number
  y: number
  s?: number
  className?: string
  sw?: number
  /** Màu cụ thể (ghi đè className) */
  color?: string
}) {
  return (
    <Icon
      x={x - s / 2}
      y={y - s / 2}
      width={s}
      height={s}
      strokeWidth={sw}
      className={color ? undefined : className}
      style={color ? { color } : undefined}
      aria-hidden
    />
  )
}

/** Biểu tượng nằm trong một vòng tròn nền. */
export function Node({
  icon,
  x,
  y,
  r = 19,
  fill = 'var(--surface)',
  stroke = 'var(--line-strong)',
  iconClass,
  className,
  style,
}: {
  icon: LucideIcon
  x: number
  y: number
  r?: number
  fill?: string
  stroke?: string
  iconClass?: string
  className?: string
  style?: CSSProperties
}) {
  return (
    <g className={className} style={style}>
      <circle cx={x} cy={y} r={r} fill={fill} stroke={stroke} strokeWidth={1.5} />
      <I icon={icon} x={x} y={y} s={r} className={iconClass} />
    </g>
  )
}

export function Coin({
  x = 0,
  y = 0,
  r = 6.5,
  className,
  style,
}: {
  x?: number
  y?: number
  r?: number
  className?: string
  style?: CSSProperties
}) {
  return (
    <g className={className} style={style}>
      <circle cx={x} cy={y} r={r} fill="var(--coin)" stroke="var(--coin-edge)" strokeWidth={1.2} />
      <text x={x} y={y + r * 0.42} fontSize={r * 1.15} fontWeight={700} textAnchor="middle" style={{ fill: '#7a4f00' }}>
        ₫
      </text>
    </g>
  )
}

/** Mũi tên thẳng từ (x1,y1) đến (x2,y2). */
export function Arrow({
  x1,
  y1,
  x2,
  y2,
  color = 'var(--muted)',
  className,
  style,
  w = 1.6,
}: {
  x1: number
  y1: number
  x2: number
  y2: number
  color?: string
  className?: string
  style?: CSSProperties
  w?: number
}) {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const h = 6
  const p = (da: number) => `${x2 - h * Math.cos(a + da)},${y2 - h * Math.sin(a + da)}`
  return (
    <g className={className} style={style} stroke={color} fill="none" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      <polyline points={`${p(0.5)} ${x2},${y2} ${p(-0.5)}`} />
    </g>
  )
}
