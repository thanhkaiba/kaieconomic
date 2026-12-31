import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { compactVnd, vnd } from '../lib/format'
import { useWidth } from './ui'

export interface Series {
  name: string
  color: string
  values: number[]
  /** Tô nhạt vùng dưới đường */
  area?: boolean
}

interface Props {
  series: Series[]
  /** Nhãn trục ngang cho từng điểm, ví dụ "Năm 3" */
  xLabel: (index: number) => string
  /** Đường tham chiếu nằm ngang (mục tiêu, ngưỡng...) */
  reference?: { value: number; label: string }
  /** Mô tả ngắn cho trình đọc màn hình */
  summary: string
  /** Tên cột đầu trong bảng số liệu */
  xTitle: string
}

/** Bước chia trục tròn số (1, 2, 2,5, 5 × 10^k) sao cho có khoảng 4 vạch. */
function niceStep(max: number): number {
  if (max <= 0) return 1
  const rough = max / 4
  const pow = Math.pow(10, Math.floor(Math.log10(rough)))
  const n = rough / pow
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * pow
}

/**
 * Biểu đồ đường: nét 2px, lưới mờ, nhãn trực tiếp ở cuối đường,
 * rê chuột (hoặc chạm) để xem số liệu từng năm, kèm bảng số liệu bên dưới.
 */
export function LineChart({ series, xLabel, reference, summary, xTitle }: Props) {
  const [ref, width] = useWidth<HTMLDivElement>()
  const [hoverRaw, setHover] = useState<number | null>(null)

  const n = series[0]?.values.length ?? 0
  // Dữ liệu vừa ngắn lại (đổi số năm) thì điểm đang xem có thể không còn tồn tại.
  const hover = hoverRaw !== null && hoverRaw < n ? hoverRaw : null
  const height = Math.round(Math.min(300, Math.max(200, width * 0.5)))
  const m = { top: 14, right: 78, bottom: 26, left: 6 }
  const w = width - m.left - m.right
  const h = height - m.top - m.bottom

  const rawMax = Math.max(reference?.value ?? 0, ...series.flatMap((s) => s.values))
  const step = niceStep(rawMax)
  const yMax = Math.max(step, Math.ceil((rawMax * 1.02) / step) * step)
  const x = (i: number) => m.left + (n <= 1 ? 0 : (i / (n - 1)) * w)
  const y = (v: number) => m.top + h - (v / yMax) * h
  const ticks = Array.from({ length: Math.round(yMax / step) }, (_, i) => (i + 1) * step)

  // Nhãn cuối đường: đẩy ra xa nhau nếu hai đường kết thúc sát nhau.
  const ends = series
    .map((s, i) => ({ i, y: y(s.values[n - 1]), value: s.values[n - 1] }))
    .sort((a, b) => a.y - b.y)
  for (let k = 1; k < ends.length; k++) {
    if (ends[k].y - ends[k - 1].y < 15) ends[k].y = ends[k - 1].y + 15
  }

  const xTickIdx = n <= 1 ? [0] : Array.from(new Set([0, Math.round((n - 1) / 2), n - 1]))

  // Chiều rộng thật của ô chú thích, để giữ nó nằm trọn trong biểu đồ.
  const tip = useRef<HTMLDivElement>(null)
  const [tipW, setTipW] = useState(180)
  useLayoutEffect(() => {
    const wNow = tip.current?.offsetWidth
    if (wNow && wNow !== tipW) setTipW(wNow)
  })

  // Chạm ra ngoài biểu đồ thì ẩn ô chú thích.
  useEffect(() => {
    if (hover === null) return
    const away = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setHover(null)
    }
    document.addEventListener('pointerdown', away)
    return () => document.removeEventListener('pointerdown', away)
  }, [hover, ref])

  const onMove = (clientX: number, target: SVGElement) => {
    const box = target.getBoundingClientRect()
    const px = clientX - box.left - m.left
    setHover(Math.max(0, Math.min(n - 1, Math.round((px / w) * (n - 1)))))
  }

  return (
    <div className="stack" style={{ gap: 12 }}>
      {series.length > 1 && (
        <div className="legend">
          {series.map((s) => (
            <span key={s.name}>
              <i className="swatch line" style={{ background: s.color }} />
              {s.name}
            </span>
          ))}
        </div>
      )}
      <div className="chart" ref={ref}>
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={summary}
          // Kéo ngang để dò số liệu, kéo dọc vẫn cuộn trang như thường.
          style={{ touchAction: 'pan-y' }}
          onPointerDown={(e) => onMove(e.clientX, e.currentTarget)}
          onPointerMove={(e) => (e.pointerType === 'mouse' || e.buttons > 0) && onMove(e.clientX, e.currentTarget)}
          onPointerLeave={(e) => e.pointerType === 'mouse' && setHover(null)}
        >
          {ticks.map((t) => (
            <g key={t}>
              <line x1={m.left} x2={m.left + w} y1={y(t)} y2={y(t)} stroke="var(--grid)" />
              <text x={m.left + 2} y={y(t) - 4} style={{ fontVariantNumeric: 'tabular-nums' }}>
                {compactVnd(t)}
              </text>
            </g>
          ))}
          <line x1={m.left} x2={m.left + w} y1={y(0)} y2={y(0)} stroke="var(--axis)" />
          {xTickIdx.map((i) => (
            <text key={i} x={x(i)} y={height - 8} textAnchor={i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'}>
              {xLabel(i)}
            </text>
          ))}

          {series.map((s) =>
            s.area ? (
              <path
                key={`${s.name}-area`}
                d={`M${x(0)},${y(0)} ${s.values.map((v, i) => `L${x(i)},${y(v)}`).join(' ')} L${x(n - 1)},${y(0)} Z`}
                fill={s.color}
                opacity={0.1}
              />
            ) : null,
          )}
          {reference && (
            <g>
              <line
                x1={m.left}
                x2={m.left + w}
                y1={y(reference.value)}
                y2={y(reference.value)}
                stroke="var(--muted)"
                strokeWidth={1.5}
                strokeDasharray="6 4"
              />
              {/* Đặt giữa và viền nền quanh chữ, để không đè lên nhãn trục bên trái lẫn nhãn cuối đường bên phải. */}
              <text
                x={m.left + w * 0.58}
                y={y(reference.value) - 6}
                textAnchor="middle"
                style={{ fill: 'var(--ink)', fontWeight: 600, paintOrder: 'stroke', stroke: 'var(--surface)', strokeWidth: 4, strokeLinejoin: 'round' }}
              >
                {reference.label}: {compactVnd(reference.value)}
              </text>
            </g>
          )}
          {series.map((s) => (
            <path
              key={s.name}
              d={s.values.map((v, i) => `${i === 0 ? 'M' : 'L'}${x(i)},${y(v)}`).join(' ')}
              fill="none"
              stroke={s.color}
              strokeWidth={2}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          ))}
          {series.map((s) => (
            <circle key={s.name} cx={x(n - 1)} cy={y(s.values[n - 1])} r={4} fill={s.color} stroke="var(--surface)" strokeWidth={2} />
          ))}
          {ends.map((e) => (
            <text key={e.i} x={x(n - 1) + 9} y={e.y + 4} style={{ fill: 'var(--ink)', fontWeight: 600, fontSize: 12 }}>
              {compactVnd(e.value)}
            </text>
          ))}

          {hover !== null && (
            <g pointerEvents="none">
              <line x1={x(hover)} x2={x(hover)} y1={m.top} y2={y(0)} stroke="var(--axis)" />
              {series.map((s) => (
                <circle key={s.name} cx={x(hover)} cy={y(s.values[hover])} r={4.5} fill={s.color} stroke="var(--surface)" strokeWidth={2} />
              ))}
            </g>
          )}
        </svg>
        {hover !== null && (
          <div
            ref={tip}
            className="chart-tip"
            style={{
              left: Math.max(tipW / 2 + 2, Math.min(width - tipW / 2 - 2, x(hover))),
              top: Math.max(64, Math.min(...series.map((s) => y(s.values[hover]))) - 10),
            }}
          >
            <div className="muted">{xLabel(hover)}</div>
            {series.map((s) => (
              <div key={s.name} className="row" style={{ gap: 6 }}>
                <i className="swatch" style={{ background: s.color }} />
                {s.name}: <b>{compactVnd(s.values[hover])}</b>
              </div>
            ))}
          </div>
        )}
      </div>
      <p className="small muted" style={{ marginTop: -4 }}>
        Chạm hoặc kéo trên biểu đồ để xem số liệu từng mốc.
      </p>
      <details className="data-table">
        <summary>Xem bảng số liệu</summary>
        <div className="table-wrap" style={{ maxHeight: 320, overflowY: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>{xTitle}</th>
                {series.map((s) => (
                  <th key={s.name} className="num">
                    {s.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: n }, (_, i) => (
                <tr key={i}>
                  <td>{xLabel(i)}</td>
                  {series.map((s) => (
                    <td key={s.name} className="num">
                      {vnd(s.values[i])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  )
}
