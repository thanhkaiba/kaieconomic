import { useState } from 'react'
import { Flag, TreeDeciduous, User } from 'lucide-react'
import { Coin, I, Svg, T, d, fly } from './parts'

type Pt = [number, number]

function bezier(p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt {
  const u = 1 - t
  const f = (i: 0 | 1) => u * u * u * p0[i] + 3 * u * u * t * p1[i] + 3 * u * t * t * p2[i] + t * t * t * p3[i]
  return [f(0), f(1)]
}

// ---------- Chương 5: Tâm lý và cạm bẫy ----------

export function CamXuc() {
  const up: [Pt, Pt, Pt, Pt] = [[16, 152], [70, 152], [110, 46], [180, 46]]
  const down: [Pt, Pt, Pt, Pt] = [[180, 46], [250, 46], [290, 150], [344, 156]]
  const marks = [
    { p: bezier(...up, 0.42), t: 'Lạc quan', side: 'left', at: 0.9 },
    { p: bezier(...up, 0.72), t: 'Hào hứng', side: 'left', at: 1.4 },
    { p: bezier(...down, 0.42), t: 'Lo lắng', side: 'right', at: 2.6 },
    { p: bezier(...down, 0.72), t: 'Sợ hãi', side: 'right', at: 3.0 },
  ] as const
  return (
    <Svg label="Vòng cảm xúc của đám đông theo giá: lạc quan, hào hứng, hưng phấn ở đỉnh là lúc rủi ro cao nhất, rồi lo lắng, sợ hãi và hoảng loạn ở đáy là lúc giá thường rẻ nhất.">
      <path
        d="M16,152 C70,152 110,46 180,46 S290,150 344,156"
        pathLength={1}
        fill="none"
        stroke="var(--s1)"
        strokeWidth={3}
        strokeLinecap="round"
        className="draw"
        style={d(0.2, 3.4)}
      />
      {marks.map((m) => (
        <g key={m.t} className="pop" style={d(m.at)}>
          <circle cx={m.p[0]} cy={m.p[1]} r={4.5} fill="var(--s1)" stroke="var(--surface-2)" strokeWidth={2} />
          <T x={m.p[0] + (m.side === 'left' ? -9 : 9)} y={m.p[1] - 3} anchor={m.side === 'left' ? 'end' : 'start'} size={11} weight={600}>
            {m.t}
          </T>
        </g>
      ))}
      <g className="pop" style={d(1.9)}>
        <circle cx={180} cy={46} r={6} fill="var(--bad)" stroke="var(--surface-2)" strokeWidth={2} />
        <T x={180} y={30} size={11.5} weight={700}>Hưng phấn: «Mua ngay kẻo lỡ!»</T>
        <T x={180} y={14} size={10.5} weight={600} fill="var(--bad)">Rủi ro cao nhất</T>
      </g>
      <g className="pop" style={d(3.5)}>
        <circle cx={344} cy={156} r={6} fill="var(--good)" stroke="var(--surface-2)" strokeWidth={2} />
        <T x={350} y={177} anchor="end" size={11.5} weight={700}>Hoảng loạn: «Bán hết!»</T>
        <T x={350} y={192} anchor="end" size={10.5} weight={600} fill="var(--good)">Giá thường rẻ nhất</T>
      </g>
      <T x={16} y={177} anchor="start" size={10.5} fill="var(--muted)">Giá theo thời gian</T>
    </Svg>
  )
}

export function Ponzi() {
  const rows = [
    { y: 70, n: 2, gap: 136, at: 0.9 },
    { y: 106, n: 4, gap: 68, at: 1.9 },
    { y: 142, n: 8, gap: 34, at: 2.9 },
  ]
  const xs = (n: number, gap: number) => Array.from({ length: n }, (_, i) => 180 + (i - (n - 1) / 2) * gap)
  const parentY = [34, 70, 106]
  return (
    <Svg label="Mô hình Ponzi: kẻ tổ chức ở trên cùng, mỗi tầng dưới đông gấp đôi tầng trên. Tiền của tầng dưới chảy lên trả cho tầng trên. Khi không còn đủ người mới, hệ thống sụp đổ và kẻ tổ chức ôm tiền bỏ trốn.">
      {/* Tiền chảy ngược lên */}
      <g className="hide-at" style={d(6.2)}>
        {rows.map((r, ri) =>
          xs(r.n, r.gap).map((x, i) => {
            const px = xs(r.n / 2, r.gap * 2)[Math.floor(i / 2)]
            return (
              <Coin
                key={`${ri}-${i}`}
                r={3.5}
                className="fly"
                style={fly(x, r.y - 10, px, parentY[ri] + 12, r.at + 0.6 + (i % 2) * 0.5, 1.6)}
              />
            )
          }),
        )}
      </g>

      <g className="runaway" style={d(7.2)}>
        <circle cx={180} cy={34} r={14} fill="var(--coin)" stroke="var(--coin-edge)" strokeWidth={1.5} className="pop" style={d(0)} />
        <I icon={User} x={180} y={34} s={16} color="#5c3b00" />
        <T x={202} y={38} anchor="start" size={10.5} weight={700}>Kẻ tổ chức</T>
      </g>

      {/* Dấu vết ở lại sau khi kẻ tổ chức biến mất, để khung hình cuối vẫn kể đủ câu chuyện. */}
      <g className="fade" style={d(8.3)}>
        <circle cx={180} cy={34} r={14} fill="none" stroke="var(--bad)" strokeWidth={1.5} strokeDasharray="3 3" />
        <T x={202} y={38} anchor="start" size={10.5} weight={700} fill="var(--bad)">Ôm tiền bỏ trốn</T>
      </g>

      {rows.map((r) => (
        <g key={r.y} className="collapse" style={d(6.4)}>
          {xs(r.n, r.gap).map((x, i) => (
            <g key={x} className="pop" style={d(r.at + i * 0.06)}>
              <circle cx={x} cy={r.y} r={10} fill="var(--surface)" stroke="var(--ink)" strokeWidth={1.5} />
              <I icon={User} x={x} y={r.y} s={12} />
            </g>
          ))}
        </g>
      ))}
      <T x={266} y={74} anchor="start" size={11} fill="var(--muted)" className="fade" style={d(1.6)}>nhận «lãi» thật</T>

      <g className="hide-at" style={d(7.4)}>
        <g className="fade" style={d(4.2)}>
          {xs(16, 17).map((x) => (
            <circle key={x} cx={x} cy={170} r={5} fill="none" stroke="var(--muted)" strokeDasharray="2.5 2.5" />
          ))}
          <T x={180} y={192} size={10.5} fill="var(--muted)">Cần 16 người mới, rồi 32, rồi 64…</T>
        </g>
      </g>
      <g className="fade" style={d(7.9)}>
        <T x={180} y={178} size={12.5} weight={700} fill="var(--bad)">Hết người mới: sụp đổ</T>
        <T x={180} y={193} size={10.5} fill="var(--muted)">Người vào sau mất trắng</T>
      </g>
    </Svg>
  )
}

const levers = [
  { L: 1, label: 'Không vay' },
  { L: 2, label: 'Vay thêm 100 triệu' },
  { L: 3, label: 'Vay thêm 200 triệu' },
]

export function DonBay() {
  const [chg, setChg] = useState(-30)
  const sign = chg > 0 ? '+' : chg < 0 ? '−' : ''
  return (
    <div className="lev">
      <label className="lev-slider">
        <span>
          Giá tài sản thay đổi: <b style={{ color: chg < 0 ? 'var(--bad)' : chg > 0 ? 'var(--good)' : 'inherit' }}>{sign}{Math.abs(chg)}%</b>
        </span>
        <input type="range" min={-50} max={50} step={5} value={chg} onChange={(e) => setChg(Number(e.target.value))} />
      </label>
      {levers.map(({ L, label }) => {
        const capital = Math.max(0, 100 * (1 + (L * chg) / 100))
        const delta = capital - 100
        const wiped = capital === 0
        return (
          <div key={L} className="lev-row">
            <span>
              <b>{label}</b> <span className="muted">(đầu tư {L * 100} triệu)</span>
            </span>
            <span className="lev-value" style={{ color: delta < 0 ? 'var(--bad)' : delta > 0 ? 'var(--good)' : 'inherit' }}>
              {wiped ? 'Mất trắng vốn' : `${Math.round(capital)} triệu (${delta > 0 ? '+' : delta < 0 ? '−' : ''}${Math.round(Math.abs(delta))}%)`}
            </span>
            <div className="lev-track" role="img" aria-label={`${label}: vốn còn ${Math.round(capital)} triệu`}>
              <div className="lev-fill" style={{ width: `${(capital / 250) * 100}%`, background: delta < 0 ? 'var(--bad)' : 'var(--s3)' }} />
              <div className="lev-mark" />
            </div>
          </div>
        )
      })}
      <p className="small muted">
        Vốn của bạn là 100 triệu (vạch đứt). Chưa tính lãi vay. Trên thực tế, bên cho vay sẽ bán giải chấp trước khi vốn về 0.
      </p>
    </div>
  )
}

function IncomePanel({ x, title, spendEnd, verdict, tone, at }: { x: number; title: string; spendEnd: number; verdict: string; tone: string; at: number }) {
  const top = 40
  const income: [Pt, Pt] = [[x, top + 70], [x + 150, top + 12]]
  const spend: [Pt, Pt] = [[x, top + 80], [x + 150, top + spendEnd]]
  const line = (p: [Pt, Pt]) => `M${p[0][0]},${p[0][1]} L${p[1][0]},${p[1][1]}`
  return (
    <g>
      <T x={x + 75} y={20} weight={700} size={11.5}>{title}</T>
      <polygon
        points={`${income[0]} ${income[1]} ${spend[1]} ${spend[0]}`}
        fill="var(--s3)"
        opacity={0.28}
        className="fade"
        style={d(at + 1.6)}
      />
      <path d={line(income)} pathLength={1} fill="none" stroke="var(--s1)" strokeWidth={2.5} strokeLinecap="round" className="draw" style={d(at, 1.4)} />
      <path d={line(spend)} pathLength={1} fill="none" stroke="var(--s2)" strokeWidth={2.5} strokeLinecap="round" className="draw" style={d(at + 0.2, 1.4)} />
      <T x={x + 150} y={top + 4} anchor="end" size={10.5} weight={600}>Thu nhập</T>
      <T x={x + 2} y={top + 97} anchor="start" size={10.5} weight={600}>Chi tiêu</T>
      <line x1={x} y1={152} x2={x + 150} y2={152} stroke="var(--axis)" />
      <T x={x} y={166} anchor="start" size={10.5} fill="var(--muted)">Mới đi làm</T>
      <T x={x + 150} y={166} anchor="end" size={10.5} fill="var(--muted)">10 năm sau</T>
      <T x={x + 75} y={188} size={11.5} weight={700} fill={tone} className="fade" style={d(at + 1.8)}>{verdict}</T>
    </g>
  )
}

export function LoiSong() {
  return (
    <Svg label="Hai biểu đồ thu nhập và chi tiêu trong 10 năm. Bên trái chi tiêu bám sát thu nhập nên khoản để dành không tăng. Bên phải chi tiêu tăng chậm hơn nên khoản để dành lớn dần.">
      <IncomePanel x={16} title="Lương tăng, tiêu tăng theo" spendEnd={22} verdict="Để dành: vẫn giậm chân" tone="var(--bad)" at={0.2} />
      <IncomePanel x={194} title="Chỉ tiêu thêm nửa phần tăng" spendEnd={51} verdict="Để dành: lớn dần" tone="var(--good)" at={2.2} />
    </Svg>
  )
}

// ---------- Chương 6: Kế hoạch tài chính ----------

export function LenNui() {
  const flags = [
    { x: 80, y: 150, at: 1.0 },
    { x: 190, y: 104, at: 2.0 },
    { x: 298, y: 46, at: 3.0 },
  ]
  return (
    <Svg label="Đường lên núi với ba lá cờ: mục tiêu ngắn hạn dưới 2 năm để ở tiết kiệm, trung hạn 2 đến 7 năm thêm quỹ trái phiếu, dài hạn trên 7 năm chủ yếu là quỹ cổ phiếu.">
      <polygon points="0,196 60,150 110,162 180,100 232,120 300,42 360,100 360,200 0,200" fill="var(--tint-info)" />
      <path
        d="M14,188 L80,150 L190,104 L298,46"
        pathLength={1}
        fill="none"
        stroke="var(--brand)"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="draw"
        style={d(0.2, 3)}
      />
      {flags.map((f) => (
        <g key={f.x} className="pop" style={d(f.at)}>
          <circle cx={f.x} cy={f.y} r={4} fill="var(--brand)" />
          <I icon={Flag} x={f.x + 7} y={f.y - 11} s={20} className="c-bad" sw={2.2} />
        </g>
      ))}
      <g className="fade" style={d(1.2)}>
        <T x={100} y={176} anchor="start" weight={700} size={11.5}>Ngắn hạn</T>
        <T x={100} y={190} anchor="start" size={11}>dưới 2 năm: tiết kiệm</T>
      </g>
      <g className="fade" style={d(2.2)}>
        <T x={168} y={66} anchor="end" weight={700} size={11.5}>Trung hạn</T>
        <T x={168} y={80} anchor="end" size={11}>2–7 năm: thêm quỹ trái phiếu</T>
      </g>
      <g className="fade" style={d(3.2)}>
        <T x={278} y={18} anchor="end" weight={700} size={11.5}>Dài hạn</T>
        <T x={278} y={32} anchor="end" size={11}>trên 7 năm: quỹ cổ phiếu là chính</T>
      </g>
    </Svg>
  )
}

export function CayTien() {
  const fruits: Pt[] = [[52, 66], [86, 58], [70, 84], [44, 92], [96, 88], [68, 44]]
  return (
    <Svg label="Một cây tài sản ra quả dần. Thanh bên phải cho thấy thu nhập từ tài sản tăng dần so với chi tiêu, chạm 100% là tự do tài chính.">
      <line x1={14} y1={152} x2={130} y2={152} stroke="var(--axis)" />
      <I icon={TreeDeciduous} x={70} y={92} s={118} className="c-good" sw={1.3} />
      {fruits.map((f, i) => (
        <Coin key={i} x={f[0]} y={f[1]} r={6} className="pop" style={d(0.5 + i * 0.7)} />
      ))}
      <T x={70} y={170} size={10.5} weight={600}>Tài sản đầu tư</T>

      <T x={150} y={26} anchor="start" weight={700} size={11.5}>Quả hái mỗi năm so với chi tiêu</T>
      <rect x={150} y={38} width={194} height={18} rx={9} fill="var(--brand-soft)" />
      <rect x={150} y={38} width={194} height={18} rx={9} fill="var(--brand)" className="grow-x" style={{ ...d(0.5, 4.2), animationTimingFunction: 'linear' }} />
      <T x={150} y={72} anchor="start" size={11} fill="var(--muted)">0%</T>
      <T x={247} y={72} size={11} fill="var(--muted)">50%</T>
      <T x={344} y={72} anchor="end" size={11} fill="var(--muted)">100%</T>
      <g className="pop" style={d(4.8)}>
        <I icon={Flag} x={344} y={26} s={18} className="c-bad" sw={2.2} />
      </g>
      <T x={150} y={104} anchor="start" weight={700} size={13} fill="var(--good)" className="fade" style={d(4.9)}>Đủ 100%: tự do tài chính</T>
      <T x={150} y={128} anchor="start" size={10.5}>Vườn cây ≈ 25 lần chi tiêu một năm</T>
      <T x={150} y={144} anchor="start" size={10.5}>Quả hái mỗi năm ≈ 4% vườn cây</T>
      <T x={150} y={170} anchor="start" size={11} fill="var(--muted)">Mốc tham khảo, không phải bảo đảm.</T>
    </Svg>
  )
}

export function BacThang() {
  const steps = ['Biết con số', 'Ngân sách', 'Quỹ khởi đầu', 'Trả nợ lãi cao', 'Quỹ đủ + bảo hiểm', 'Đầu tư định kỳ', 'Xem lại hằng năm']
  return (
    <Svg label={`Bảy bậc thang: ${steps.join(', ')}.`}>
      <line x1={10} y1={184} x2={350} y2={184} stroke="var(--axis)" />
      {steps.map((s, i) => {
        const x = 14 + i * 47.5
        const top = 164 - i * 19
        return (
          <g key={s}>
            <path
              d={`M${x},184 V${top + 5} q0,-5 5,-5 h35 q5,0 5,5 V184 Z`}
              fill="var(--brand)"
              opacity={0.6 + i * 0.07}
              className="grow-y"
              style={d(0.2 + i * 0.45, 0.5)}
            />
            <g className="fade" style={d(0.5 + i * 0.45)}>
              <T x={x + 22.5} y={top + 16} weight={700} size={12} fill="var(--on-brand)">{i + 1}</T>
              <T x={x + 45} y={top - 6} anchor="end" size={10.5} weight={600}>{s}</T>
            </g>
          </g>
        )
      })}
    </Svg>
  )
}
