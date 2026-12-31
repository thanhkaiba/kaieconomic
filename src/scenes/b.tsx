import {
  Bitcoin,
  BriefcaseBusiness,
  Building2,
  Factory,
  Gem,
  House,
  Landmark,
  Lock,
  ShieldCheck,
  ShoppingBasket,
  Stethoscope,
  Umbrella,
  User,
  Wrench,
} from 'lucide-react'
import { Arrow, Coin, I, Node, Svg, T, d, fly } from './parts'

// ---------- Chương 3: Quản lý tiền ----------

export function ChiaLo() {
  const jars = [
    { cx: 70, share: 50, name: 'Thiết yếu', amount: '10 triệu', color: 'var(--s1)' },
    { cx: 180, share: 30, name: 'Mong muốn', amount: '6 triệu', color: 'var(--s2)' },
    { cx: 290, share: 20, name: 'Tương lai', amount: '4 triệu', color: 'var(--s3)' },
  ]
  return (
    <Svg label="Thu nhập 20 triệu được chia vào ba lọ: thiết yếu 50% là 10 triệu, mong muốn 30% là 6 triệu, tương lai 20% là 4 triệu.">
      <rect x={118} y={8} width={124} height={28} rx={8} fill="var(--tint-good)" stroke="var(--brand)" strokeWidth={1.5} />
      <T x={180} y={26} weight={700} size={12}>Thu nhập 20 triệu</T>
      {jars.map((j, i) => {
        const h = j.share * 1.5
        return (
          <g key={j.name}>
            <path
              d={`M180,36 C180,52 ${j.cx},46 ${j.cx},62`}
              pathLength={1}
              fill="none"
              stroke="var(--line-strong)"
              strokeWidth={1.5}
              className="draw"
              style={d(0.2 + i * 0.3, 0.6)}
            />
            <Coin className="fly-once" style={fly(180, 36, j.cx, 66, 0.7 + i * 0.3, 0.9)} />
            <rect x={j.cx - 31} y={70} width={62} height={88} rx={10} fill="var(--surface)" stroke="var(--ink)" strokeWidth={2} />
            <rect x={j.cx - 27} y={154 - h} width={54} height={h} rx={6} fill={j.color} className="grow-y" style={d(1.5 + i * 0.3, 1)} />
            <rect x={j.cx - 22} y={62} width={44} height={9} rx={3} fill="var(--ink)" />
            <T x={j.cx} y={176} weight={700} size={12}>
              {j.share}% {j.name}
            </T>
            <T x={j.cx} y={191} size={10.5} fill="var(--muted)">{j.amount}</T>
          </g>
        )
      })}
    </Svg>
  )
}

export function TraTruoc() {
  return (
    <Svg label="Hàng trên: tiêu trước nên chi tiêu chiếm hết lương, cuối tháng không còn gì để dành. Hàng dưới: trích 20% tiết kiệm ngay từ đầu rồi mới tiêu 80% còn lại.">
      <T x={20} y={24} anchor="start" weight={700} size={12}>Tiêu trước, còn lại mới để dành</T>
      <rect x={20} y={34} width={320} height={28} rx={6} fill="var(--surface)" stroke="var(--line-strong)" />
      <rect x={21} y={35} width={318} height={26} rx={5} fill="var(--s2)" className="grow-x" style={d(0.3, 1.8)} />
      <T x={180} y={52} weight={600} size={11} fill="#0b0b0b" className="fade" style={d(1.2)}>Chi tiêu lấn dần hết cả tháng lương</T>
      <T x={340} y={80} anchor="end" weight={600} size={11} fill="var(--bad)" className="fade" style={d(2.2)}>Cuối tháng: để dành được 0 ₫</T>

      <T x={20} y={118} anchor="start" weight={700} size={12}>Trả cho mình trước</T>
      <rect x={20} y={128} width={320} height={28} rx={6} fill="var(--surface)" stroke="var(--line-strong)" />
      <rect x={21} y={129} width={63} height={26} rx={5} fill="var(--s3)" className="grow-x" style={d(2.8, 0.6)} />
      <g className="pop" style={d(3.3)}>
        <I icon={Lock} x={36} y={142} s={13} color="#fff" sw={2.4} />
        <T x={62} y={146} weight={700} size={11} fill="#0b0b0b">20%</T>
      </g>
      <rect x={86} y={129} width={253} height={26} rx={5} fill="var(--s2)" className="grow-x" style={d(3.8, 1.4)} />
      <T x={212} y={146} weight={600} size={11} fill="#0b0b0b" className="fade" style={d(4.5)}>Thoải mái tiêu 80% còn lại</T>
      <T x={340} y={174} anchor="end" weight={600} size={11} fill="var(--good)" className="fade" style={d(5.2)}>Cuối tháng: đã có 20% từ ngày đầu</T>
    </Svg>
  )
}

export function CaiO() {
  const shocks = [
    { icon: Wrench, t: 'Xe hỏng', x: 56, y: 42, tx: 140, ty: 66 },
    { icon: Stethoscope, t: 'Ốm đau', x: 180, y: 14, tx: 180, ty: 42 },
    { icon: BriefcaseBusiness, t: 'Mất việc', x: 304, y: 42, tx: 220, ty: 66 },
  ]
  return (
    <Svg label="Một người đứng dưới chiếc ô mang tên quỹ khẩn cấp, che chắn trước ba cơn mưa: xe hỏng, ốm đau và mất việc.">
      <line x1={70} y1={170} x2={290} y2={170} stroke="var(--axis)" />
      <I icon={Umbrella} x={180} y={100} s={130} className="c-brand" sw={1.3} />
      <I icon={User} x={152} y={148} s={34} sw={1.8} />
      {shocks.map((s, i) => (
        <g key={s.t}>
          <line
            x1={s.x === 180 ? 180 : s.x + (s.tx > s.x ? 16 : -16)}
            y1={s.y + (s.x === 180 ? 13 : 6)}
            x2={s.tx}
            y2={s.ty}
            stroke="var(--bad)"
            strokeWidth={2}
            strokeLinecap="round"
            className="flow"
          />
          <g className="pop" style={d(0.3 + i * 0.4)}>
            <circle cx={s.x} cy={s.y} r={13} fill="var(--tint-bad)" />
            <I icon={s.icon} x={s.x} y={s.y} s={14} className="c-bad" />
          </g>
          <T x={s.x === 180 ? 200 : s.x} y={s.x === 180 ? 18 : s.y + 27} anchor={s.x === 180 ? 'start' : 'middle'} size={10.5} weight={600}>
            {s.t}
          </T>
        </g>
      ))}
      <T x={180} y={189} weight={700} size={12}>Quỹ khẩn cấp: 3–6 tháng chi tiêu thiết yếu</T>
    </Svg>
  )
}

export function LaiPhang() {
  const months = Array.from({ length: 12 }, (_, k) => k)
  const bar = (x0: number, k: number, h: number, color: string) => (
    <rect key={k} x={x0 + k * 12} y={152 - h} width={8} height={h} rx={2} fill={color} className="grow-y" style={d(0.2 + k * 0.12, 0.5)} />
  )
  return (
    <Svg label="Vay 12 triệu trong 12 tháng với lãi 1% mỗi tháng. Tính theo dư nợ giảm dần, tiền lãi nhỏ dần từ 120 nghìn về 10 nghìn, tổng 780 nghìn. Tính theo lãi phẳng, tháng nào cũng 120 nghìn, tổng 1 triệu 440 nghìn.">
      <T x={90} y={18} weight={700} size={12}>Dư nợ giảm dần</T>
      <T x={270} y={18} weight={700} size={12}>Lãi phẳng</T>
      <T x={90} y={33} size={11} fill="var(--muted)">tiền lãi từng tháng</T>
      <T x={270} y={33} size={11} fill="var(--muted)">tiền lãi từng tháng</T>
      {months.map((k) => bar(20, k, ((12 - k) / 12) * 96, 'var(--s3)'))}
      {months.map((k) => bar(200, k, 96, 'var(--s2)'))}
      <line x1={14} y1={56} x2={346} y2={56} stroke="var(--muted)" strokeWidth={1.5} strokeDasharray="6 4" />
      <T x={180} y={51} size={10.5} fill="var(--muted)">120.000 ₫</T>
      <line x1={14} y1={152} x2={166} y2={152} stroke="var(--axis)" />
      <line x1={194} y1={152} x2={346} y2={152} stroke="var(--axis)" />
      <T x={24} y={165} size={10.5} fill="var(--muted)">T1</T>
      <T x={156} y={165} size={10.5} fill="var(--muted)">T12</T>
      <T x={204} y={165} size={10.5} fill="var(--muted)">T1</T>
      <T x={336} y={165} size={10.5} fill="var(--muted)">T12</T>
      <T x={90} y={186} weight={700} size={11.5} className="fade" style={d(1.8)}>Tổng lãi 780.000 ₫</T>
      <T x={270} y={186} weight={700} size={11.5} fill="var(--bad)" className="fade" style={d(1.8)}>Tổng lãi 1.440.000 ₫</T>
    </Svg>
  )
}

export function GopQuy() {
  const people = Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4
    return { x: 180 + 92 * Math.cos(a), y: 92 + 66 * Math.sin(a), hit: i === 0 }
  })
  return (
    <Svg label="Tám người cùng góp một khoản nhỏ vào quỹ bảo hiểm ở giữa. Người gặp biến cố lớn nhận được khoản chi trả lớn từ quỹ.">
      {people.map((p, i) => (
        <g key={i}>
          <line x1={180} y1={92} x2={p.x} y2={p.y} stroke="var(--line-strong)" strokeDasharray="3 4" />
          {p.hit ? (
            <>
              <circle cx={p.x} cy={p.y} r={15} fill="var(--tint-bad)" stroke="var(--bad)" strokeWidth={1.5} />
              <I icon={Stethoscope} x={p.x} y={p.y} s={16} className="c-bad" />
              <Coin r={9} className="fly" style={fly(206, 92, p.x - 20, p.y, 1.5, 3)} />
            </>
          ) : (
            <>
              <circle cx={p.x} cy={p.y} r={12} fill="var(--surface)" stroke="var(--line-strong)" strokeWidth={1.5} />
              <I icon={User} x={p.x} y={p.y} s={14} />
              <Coin
                r={4}
                className="fly"
                style={fly(p.x + (180 - p.x) * 0.2, p.y + (92 - p.y) * 0.2, 180 + (p.x - 180) * 0.3, 92 + (p.y - 92) * 0.3, i * 0.35, 2.2)}
              />
            </>
          )}
        </g>
      ))}
      <circle cx={180} cy={92} r={27} fill="var(--brand)" />
      <I icon={ShieldCheck} x={180} y={92} s={26} color="var(--on-brand)" />
      <T x={12} y={190} anchor="start" size={10.5} weight={600}>Mỗi người góp một ít</T>
      <T x={348} y={190} anchor="end" size={10.5} weight={600} fill="var(--bad)">Ai gặp biến cố lớn được chi trả</T>
    </Svg>
  )
}

// ---------- Chương 4: Đầu tư cơ bản ----------

export function CauTuyet() {
  const balls = [
    { x: 47.8, y: 59.5, r: 8, amount: '100 triệu', when: 'Hôm nay', lx: 45.6, ly: 86, at: 0.3 },
    { x: 138.4, y: 81, r: 11.8, amount: '216 triệu', when: '10 năm', lx: 135.2, ly: 111, at: 2.7 },
    { x: 229.5, y: 100.9, r: 17.3, amount: '466 triệu', when: '20 năm', lx: 224.8, ly: 136, at: 4.1 },
    { x: 314.9, y: 116.5, r: 25.4, amount: '1 tỷ', when: '30 năm', lx: 308, ly: 160, at: 5.2 },
  ]
  return (
    <Svg label="Quả cầu tuyết lăn xuống dốc và lớn dần: 100 triệu hôm nay thành 216 triệu sau 10 năm, 466 triệu sau 20 năm và khoảng 1 tỷ sau 30 năm với lãi kép 8% mỗi năm.">
      <polygon points="20,60 340,150 340,200 20,200" fill="var(--tint-info)" opacity={0.7} />
      <line x1={20} y1={60} x2={340} y2={150} stroke="var(--ink)" strokeWidth={2} strokeLinecap="round" />
      <T x={348} y={22} anchor="end" size={11} weight={600} fill="var(--muted)">Lãi kép 8%/năm</T>
      {balls.map((b) => (
        <g key={b.when}>
          <g className="pop" style={d(b.at)}>
            <circle cx={b.x} cy={b.y} r={b.r} fill="var(--surface)" stroke="var(--s1)" strokeWidth={2.5} />
          </g>
          <T x={b.x} y={b.y - b.r - 7} weight={700} size={12} className="fade" style={d(b.at + 0.2)}>{b.amount}</T>
          <T x={b.lx} y={b.ly} size={10.5} fill="var(--muted)">{b.when}</T>
        </g>
      ))}
      <g className="roll">
        <circle r={8} fill="var(--s1)" opacity={0.35} />
      </g>
    </Svg>
  )
}

export function RuiRo() {
  const pts = [
    { x: 58, y: 152, t: 'Tiết kiệm', amp: 0.5, ly: -12 },
    { x: 102, y: 138, t: 'Trái phiếu', amp: 1.5, ly: 21 },
    { x: 148, y: 104, t: 'Bất động sản', amp: 3, ly: -15 },
    { x: 196, y: 118, t: 'Vàng', amp: 4, ly: 23 },
    { x: 240, y: 80, t: 'Quỹ cổ phiếu', amp: 6, ly: -17 },
    { x: 286, y: 62, t: 'Cổ phiếu lẻ', amp: 9, ly: 28 },
  ]
  return (
    <Svg label="Sơ đồ rủi ro và lợi nhuận kỳ vọng. Từ thấp đến cao: tiết kiệm, trái phiếu, vàng, bất động sản, quỹ cổ phiếu, cổ phiếu lẻ, tiền mã hoá. Kênh càng nhiều rủi ro thì giá càng rung lắc mạnh.">
      <Arrow x1={30} y1={172} x2={348} y2={172} color="var(--axis)" />
      <Arrow x1={30} y1={172} x2={30} y2={10} color="var(--axis)" />
      <T x={348} y={190} anchor="end" size={10.5} fill="var(--muted)">Rủi ro: giá rung lắc mạnh dần</T>
      <text x={18} y={150} fontSize={10.5} fontWeight={500} transform="rotate(-90 18 150)" style={{ fill: 'var(--muted)' }}>
        Lợi nhuận kỳ vọng
      </text>
      {pts.map((p, i) => (
        <g key={p.t} className="pop" style={d(0.2 + i * 0.35)}>
          <g className="jiggle" style={{ ...d(i * 0.13, 0.5 + i * 0.05), ['--amp' as string]: `${p.amp}px` }}>
            <circle cx={p.x} cy={p.y} r={6.5} fill="var(--s1)" stroke="var(--surface-2)" strokeWidth={2} />
          </g>
          <T x={p.x} y={p.y + p.ly} size={10.5} weight={600}>{p.t}</T>
        </g>
      ))}
      <g className="pop" style={d(2.4)}>
        <g className="jiggle" style={{ ...d(0, 0.45), ['--amp' as string]: '14px' }}>
          <circle cx={326} cy={46} r={6.5} fill="var(--surface-2)" stroke="var(--s1)" strokeWidth={2} strokeDasharray="3 2" />
        </g>
        <T x={346} y={16} anchor="end" size={10.5} weight={600}>Tiền mã hoá (khó đoán)</T>
      </g>
    </Svg>
  )
}

export function GiayNo() {
  const ticks = [
    { x: 44, t: 'Hôm nay' },
    { x: 134, t: 'Năm 1' },
    { x: 224, t: 'Năm 2' },
    { x: 314, t: 'Năm 3: đáo hạn' },
  ]
  return (
    <Svg label="Bạn đưa tiền gốc cho bên đi vay. Mỗi năm bạn nhận lại một khoản lãi, và nhận lại tiền gốc khi đáo hạn ở năm thứ ba.">
      <Node icon={User} x={44} y={58} r={20} />
      <T x={44} y={93} weight={600}>Bạn</T>
      <Node icon={Landmark} x={316} y={58} r={20} />
      <T x={316} y={93} weight={600}>Bên đi vay</T>
      <Arrow x1={72} y1={48} x2={288} y2={48} />
      <T x={180} y={40} size={10.5} fill="var(--muted)">đưa tiền gốc</T>
      <Arrow x1={288} y1={70} x2={72} y2={70} />
      <T x={180} y={86} size={10.5} fill="var(--muted)">trả lãi định kỳ, cuối kỳ hoàn gốc</T>
      <Coin r={9} className="fly-once" style={fly(76, 48, 284, 48, 0.3, 1.4)} />
      {[2.0, 3.2, 4.4].map((at) => (
        <Coin key={at} r={5} className="fly-once" style={fly(284, 70, 76, 70, at, 1.1)} />
      ))}
      <Coin r={9} className="fly-once" style={fly(284, 70, 76, 70, 5.6, 1.4)} />

      <line x1={44} y1={150} x2={314} y2={150} stroke="var(--axis)" strokeWidth={1.5} />
      {ticks.map((k, i) => (
        <g key={k.t}>
          <line x1={k.x} y1={145} x2={k.x} y2={155} stroke="var(--muted)" strokeWidth={1.5} />
          <T x={i === 3 ? 348 : k.x} y={170} anchor={i === 3 ? 'end' : 'middle'} size={10.5} fill="var(--muted)">{k.t}</T>
        </g>
      ))}
      <T x={44} y={134} size={10.5} weight={600} fill="var(--bad)" className="fade" style={d(0.5)}>− gốc</T>
      <Coin x={134} y={132} r={5} className="pop" style={d(3.1)} />
      <Coin x={224} y={132} r={5} className="pop" style={d(4.3)} />
      <Coin x={296} y={132} r={5} className="pop" style={d(5.5)} />
      <Coin x={316} y={128} r={9} className="pop" style={d(7.0)} />
      <T x={180} y={192} size={10.5} fill="var(--muted)" className="fade" style={d(7.4)}>
        Rủi ro nằm ở chỗ: bên đi vay có trả được không
      </T>
    </Svg>
  )
}

function slice(cx: number, cy: number, r: number, deg: number) {
  const a = ((deg - 90) * Math.PI) / 180
  return `M${cx},${cy} L${cx},${cy - r} A${r},${r} 0 0 1 ${cx + r * Math.cos(a)},${cy + r * Math.sin(a)} Z`
}

export function CoPhan() {
  return (
    <Svg label="Hôm nay công ty trị giá 100 tỷ, phần 10% của bạn là 10 tỷ. Mười năm sau công ty trị giá 300 tỷ, phần 10% của bạn thành 30 tỷ.">
      <T x={86} y={20} weight={700} size={12}>Hôm nay</T>
      <g className="pop" style={d(0.2)}>
        <circle cx={86} cy={96} r={30} fill="var(--brand-soft)" stroke="var(--brand)" strokeWidth={2} />
        <path d={slice(86, 96, 30, 36)} fill="var(--coin)" stroke="var(--coin-edge)" strokeWidth={1.5} strokeLinejoin="round" />
      </g>
      <T x={86} y={160} size={10.5} fill="var(--muted)">Công ty trị giá 100 tỷ</T>
      <T x={86} y={176} size={11} weight={700}>Phần của bạn: 10 tỷ</T>

      <Arrow x1={134} y1={96} x2={190} y2={96} className="fade" style={d(1)} />
      <T x={162} y={86} size={11} fill="var(--muted)" className="fade" style={d(1)}>làm ăn tốt</T>

      <T x={264} y={20} weight={700} size={12}>10 năm sau</T>
      <g className="pop" style={d(1.6, 0.9)}>
        <circle cx={264} cy={88} r={52} fill="var(--brand-soft)" stroke="var(--brand)" strokeWidth={2} />
        <path d={slice(264, 88, 52, 36)} fill="var(--coin)" stroke="var(--coin-edge)" strokeWidth={1.5} strokeLinejoin="round" />
      </g>
      <T x={264} y={160} size={10.5} fill="var(--muted)">Công ty trị giá 300 tỷ</T>
      <T x={264} y={176} size={11} weight={700}>Phần của bạn: 30 tỷ</T>
      <T x={180} y={195} size={11} fill="var(--muted)">Tỷ lệ sở hữu vẫn là 10%, giá trị tăng gấp ba</T>
    </Svg>
  )
}

export function RoQuy() {
  const ys = [44, 82, 120, 158]
  const rows = [60, 100, 140]
  const cols = [278, 308, 338]
  return (
    <Svg label="Tiền của nhiều nhà đầu tư gom vào một quỹ, và quỹ mua cổ phần của nhiều doanh nghiệp khác nhau.">
      <T x={44} y={16} size={10.5} weight={700}>Nhiều người góp</T>
      <T x={180} y={16} size={10.5} weight={700}>Một quỹ</T>
      <T x={304} y={16} size={10.5} weight={700}>Nhiều doanh nghiệp</T>
      {ys.map((y, i) => (
        <g key={y}>
          <circle cx={40} cy={y} r={13} fill="var(--surface)" stroke="var(--line-strong)" strokeWidth={1.5} />
          <I icon={User} x={40} y={y} s={15} />
          <Coin r={5} className="fly" style={fly(58, y, 148, 100, i * 0.6, 2.2)} />
        </g>
      ))}
      {rows.map((y, r) => (
        <g key={y}>
          <path
            d={`M212,100 C240,100 236,${y} 262,${y}`}
            pathLength={1}
            fill="none"
            stroke="var(--line-strong)"
            strokeWidth={1.5}
            className="draw"
            style={d(0.6 + r * 0.2, 0.7)}
          />
          {cols.map((x, c) => (
            <g key={x} className="pop" style={d(1.3 + (r * 3 + c) * 0.12)}>
              <rect x={x - 12} y={y - 12} width={24} height={24} rx={6} fill="var(--surface)" stroke="var(--line-strong)" strokeWidth={1.5} />
              <I icon={(r + c) % 2 === 0 ? Building2 : Factory} x={x} y={y} s={14} className="c-muted" />
            </g>
          ))}
        </g>
      ))}
      <circle cx={180} cy={100} r={31} fill="var(--brand)" />
      <I icon={ShoppingBasket} x={180} y={100} s={30} color="var(--on-brand)" />
      <T x={180} y={150} size={10.5} fill="var(--muted)">chuyên gia quản lý</T>
      <T x={352} y={176} anchor="end" size={10.5} fill="var(--muted)">một công ty gặp chuyện</T>
      <T x={352} y={190} anchor="end" size={10.5} fill="var(--muted)">không kéo sập tất cả</T>
    </Svg>
  )
}

export function BaKenh() {
  const panels = [
    { x: 12, icon: Gem, name: 'Vàng', path: 'M0,50 L14,48 26,52 40,49 54,51 66,46 76,34 88,22 104,8', a: 'Đứng yên rất lâu,', b: 'rồi tăng mạnh' },
    { x: 128, icon: House, name: 'Nhà đất', path: 'M0,56 H26 V46 H58 V36 H84 V24 H104', a: 'Lên chậm từng nấc,', b: 'khó bán nhanh' },
    { x: 244, icon: Bitcoin, name: 'Tiền mã hoá', path: 'M0,50 L10,14 20,40 30,6 42,58 54,34 64,62 76,20 88,48 104,26', a: 'Lên xuống cực mạnh,', b: 'rất khó đoán' },
  ]
  return (
    <Svg label="Ba kiểu chuyển động giá: vàng đứng yên lâu rồi tăng mạnh, nhà đất lên chậm từng nấc và khó bán nhanh, tiền mã hoá lên xuống cực mạnh.">
      {panels.map((p, i) => (
        <g key={p.name}>
          <I icon={p.icon} x={p.x + 10} y={22} s={18} />
          <T x={p.x + 24} y={26} anchor="start" weight={700} size={12}>{p.name}</T>
          <rect x={p.x} y={40} width={104} height={76} rx={8} fill="var(--surface)" stroke="var(--line)" />
          <path
            d={p.path}
            transform={`translate(${p.x}, 46)`}
            pathLength={1}
            fill="none"
            stroke="var(--s1)"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="draw"
            style={d(0.3 + i * 1.3, 1.5)}
          />
          <T x={p.x + 52} y={138} size={10.5} weight={600}>{p.a}</T>
          <T x={p.x + 52} y={153} size={10.5} weight={600}>{p.b}</T>
        </g>
      ))}
      <T x={180} y={184} size={11} fill="var(--muted)">Trục ngang là thời gian, trục dọc là giá</T>
    </Svg>
  )
}

function Basket({ cx, cy, eggs }: { cx: number; cy: number; eggs: number }) {
  return (
    <g>
      <path d={`M${cx - 22},${cy} Q${cx},${cy - 34} ${cx + 22},${cy}`} fill="none" stroke="var(--gold-deep)" strokeWidth={2.5} />
      {Array.from({ length: eggs }, (_, i) => {
        const row = Math.floor(i / 3)
        const n = Math.min(3, eggs - row * 3)
        const col = i % 3
        return (
          <ellipse
            key={i}
            cx={cx + (col - (n - 1) / 2) * 13}
            cy={cy - 4 - row * 9}
            rx={5.5}
            ry={7}
            fill="var(--surface)"
            stroke="var(--ink)"
            strokeWidth={1.3}
          />
        )
      })}
      <path d={`M${cx - 26},${cy} H${cx + 26} L${cx + 19},${cy + 22} H${cx - 19} Z`} fill="var(--coin)" stroke="var(--gold-deep)" strokeWidth={2} strokeLinejoin="round" />
    </g>
  )
}

function Splat({ cx, n, delay }: { cx: number; n: number; delay: number }) {
  return (
    <g className="crack" style={d(delay)}>
      {Array.from({ length: n }, (_, i) => {
        const x = cx + (i - (n - 1) / 2) * 15
        return (
          <g key={i}>
            <ellipse cx={x} cy={165} rx={8} ry={3} fill="var(--surface)" stroke="var(--ink)" strokeWidth={1} />
            <circle cx={x} cy={164.5} r={2.6} fill="var(--coin)" />
          </g>
        )
      })}
    </g>
  )
}

export function GioTrung() {
  return (
    <Svg label="Bên trái: sáu quả trứng trong một giỏ, giỏ rơi thì vỡ hết. Bên phải: sáu quả trứng chia đều vào ba giỏ, một giỏ rơi thì vẫn còn bốn quả.">
      <T x={90} y={20} weight={700} size={12}>Một giỏ</T>
      <T x={272} y={20} weight={700} size={12}>Nhiều giỏ</T>
      <line x1={16} y1={168} x2={344} y2={168} stroke="var(--axis)" />
      <line x1={180} y1={30} x2={180} y2={160} stroke="var(--line-strong)" strokeDasharray="3 4" />
      <g className="drop" style={d(0.6)}>
        <Basket cx={90} cy={78} eggs={6} />
      </g>
      <Splat cx={90} n={6} delay={0.6} />
      <T x={90} y={188} weight={700} size={11.5} fill="var(--bad)" className="crack" style={d(0.6)}>Mất tất cả</T>

      <Basket cx={210} cy={78} eggs={2} />
      <Basket cx={266} cy={78} eggs={2} />
      <g className="drop" style={d(2.2)}>
        <Basket cx={322} cy={78} eggs={2} />
      </g>
      <Splat cx={322} n={2} delay={2.2} />
      <T x={272} y={188} weight={700} size={11.5} fill="var(--good)" className="crack" style={d(2.2)}>Mất một phần, còn hai giỏ</T>
    </Svg>
  )
}

export function DinhKy() {
  const months = [
    { price: 20_000, units: 100 },
    { price: 16_000, units: 125 },
    { price: 12_500, units: 160 },
    { price: 20_000, units: 100 },
  ].map((m, i) => ({ ...m, x: 60 + i * 80, y: 36 + ((20_000 - m.price) / 1000) * 7 }))
  const fmt = new Intl.NumberFormat('vi-VN')
  return (
    <Svg label="Mỗi tháng đầu tư 2 triệu. Giá chứng chỉ quỹ lần lượt là 20.000, 16.000, 12.500 và 20.000 đồng, số lượng mua được là 100, 125, 160 và 100. Giá thấp thì mua được nhiều hơn.">
      <path
        d={`M${months.map((m) => `${m.x},${m.y}`).join(' L')}`}
        pathLength={1}
        fill="none"
        stroke="var(--s1)"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="draw"
        style={d(0.2, 3)}
      />
      <line x1={24} y1={166} x2={336} y2={166} stroke="var(--axis)" />
      {months.map((m, i) => {
        const h = m.units / 4
        const at = 0.2 + i * 0.95
        return (
          <g key={i}>
            <g className="pop" style={d(at)}>
              <circle cx={m.x} cy={m.y} r={5} fill="var(--s1)" stroke="var(--surface-2)" strokeWidth={2} />
            </g>
            <T x={m.x} y={i === 1 || i === 2 ? m.y + 18 : m.y - 10} size={10.5} weight={600} className="fade" style={d(at)}>{fmt.format(m.price)} ₫</T>
            <path
              d={`M${m.x - 15},166 V${166 - h + 4} q0,-4 4,-4 h22 q4,0 4,4 V166 Z`}
              fill="var(--s2)"
              className="grow-y"
              style={d(at + 0.2, 0.6)}
            />
            <T x={m.x} y={166 - h - 6} size={11.5} weight={700} className="fade" style={d(at + 0.6)}>{m.units}</T>
            <T x={m.x} y={181} size={10.5} fill="var(--muted)">Tháng {i + 1}</T>
          </g>
        )
      })}
      <g>
        <line x1={52} y1={193} x2={66} y2={193} stroke="var(--s1)" strokeWidth={2.5} strokeLinecap="round" />
        <T x={70} y={196.5} anchor="start" size={10.5} fill="var(--muted)">giá một chứng chỉ quỹ</T>
        <rect x={190} y={188.5} width={9} height={9} rx={2} fill="var(--s2)" />
        <T x={203} y={196.5} anchor="start" size={10.5} fill="var(--muted)">số lượng mua được với 2 triệu</T>
      </g>
    </Svg>
  )
}
