import {
  Banknote,
  Calculator,
  ChartCandlestick,
  ChartPie,
  Check,
  Clock,
  CreditCard,
  Handshake,
  HeartPulse,
  Hourglass,
  House,
  Landmark,
  PiggyBank,
  ReceiptText,
  Repeat,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Store,
  TrendingUp,
  Umbrella,
  User,
  Users,
  Wallet,
} from 'lucide-react'
import { growthSeries } from '../lib/finance'
import { Arrow, Coin, I, Node, Svg, T, d, fly } from './parts'

// ---------- Chương: Bắt tay đầu tư ----------

export function NenMong() {
  const pillars = [
    { x: 54, icon: CreditCard, a: 'Hết nợ', b: 'lãi cao' },
    { x: 138, icon: Umbrella, a: 'Quỹ', b: 'khẩn cấp' },
    { x: 222, icon: HeartPulse, a: 'Bảo hiểm', b: 'y tế' },
    { x: 306, icon: Hourglass, a: 'Tiền chưa', b: 'cần 5 năm' },
  ]
  return (
    <Svg label="Ngôi nhà hai tầng. Tầng một có bốn cây cột: hết nợ lãi cao, quỹ khẩn cấp, bảo hiểm y tế và tiền chưa cần dùng trong 5 năm. Tầng hai là đầu tư, chỉ xây được khi bốn cột đã đứng vững.">
      <rect x={24} y={150} width={312} height={4} rx={2} fill="var(--line-strong)" />
      {pillars.map((p, i) => (
        <g key={p.x}>
          <rect
            x={p.x - 22}
            y={98}
            width={44}
            height={52}
            rx={4}
            fill="var(--surface)"
            stroke="var(--line-strong)"
            strokeWidth={1.5}
            className="grow-y"
            style={d(0.2 + i * 0.5, 0.6)}
          />
          <g className="pop" style={d(0.6 + i * 0.5)}>
            <I icon={p.icon} x={p.x} y={119} s={20} className="c-brand" />
            <circle cx={p.x + 14} cy={139} r={6.5} fill="var(--good)" />
            <I icon={Check} x={p.x + 14} y={139} s={9} sw={3} color="var(--surface)" />
          </g>
          <T x={p.x} y={169} size={11} weight={600}>{p.a}</T>
          <T x={p.x} y={183} size={11} weight={600}>{p.b}</T>
        </g>
      ))}
      <rect x={24} y={88} width={312} height={10} rx={3} fill="var(--line-strong)" className="fade" style={d(2.4)} />
      <g className="rise" style={d(2.9, 0.7)}>
        <rect x={108} y={38} width={144} height={50} rx={4} fill="var(--brand-soft)" stroke="var(--brand)" strokeWidth={1.5} />
        <I icon={TrendingUp} x={140} y={63} s={22} className="c-brand" />
        <T x={152} y={60} anchor="start" size={10.5} fill="var(--muted)">Tầng hai</T>
        <T x={152} y={75} anchor="start" size={13} weight={700}>Đầu tư</T>
      </g>
      <path d="M96,38 L180,10 L264,38 Z" fill="var(--brand)" className="pop" style={d(3.5)} />
    </Svg>
  )
}

export function HaiCua() {
  const doors = [
    { x: 95, title: 'Công ty quản lý quỹ', icon: ChartPie, what: 'Chứng chỉ quỹ mở', how: 'Đặt số tiền, khớp cuối ngày', at: 0.9 },
    { x: 265, title: 'Công ty chứng khoán', icon: ChartCandlestick, what: 'Cổ phiếu, ETF', how: 'Đặt lệnh trên sàn', at: 1.5 },
  ]
  return (
    <Svg label="Hai cánh cửa để bắt đầu đầu tư. Cửa công ty quản lý quỹ dẫn tới chứng chỉ quỹ mở: đặt số tiền, khớp giá cuối ngày. Cửa công ty chứng khoán dẫn tới cổ phiếu và ETF: đặt lệnh trên sàn. Cả hai đều phải có tên trong danh sách cấp phép của Uỷ ban Chứng khoán Nhà nước.">
      <Node icon={User} x={180} y={86} r={17} className="pop" style={d(0.1)} />
      <Arrow x1={160} y1={86} x2={146} y2={86} className="fade" style={d(0.7)} />
      <Arrow x1={200} y1={86} x2={214} y2={86} className="fade" style={d(1.3)} />
      {doors.map((o) => (
        <g key={o.x}>
          <T x={o.x} y={18} size={11} weight={700}>{o.title}</T>
          <g className="pop" style={d(o.at)}>
            <rect x={o.x - 50} y={28} width={100} height={116} rx={8} fill="var(--surface)" stroke="var(--line-strong)" strokeWidth={1.5} />
            <path d={`M${o.x - 50},56 Q${o.x},18 ${o.x + 50},56`} fill="none" stroke="var(--line-strong)" strokeWidth={1.5} />
            <circle cx={o.x + 36} cy={92} r={3} fill="var(--line-strong)" />
            <I icon={o.icon} x={o.x} y={84} s={30} className="c-brand" />
            <T x={o.x} y={124} size={11} weight={600}>{o.what}</T>
          </g>
          <T x={o.x} y={160} size={10.5} fill="var(--muted)" className="fade" style={d(o.at + 0.5)}>{o.how}</T>
          <g className="pop" style={d(2.4)}>
            <circle cx={o.x + 44} cy={34} r={9} fill="var(--good)" stroke="var(--surface-2)" strokeWidth={2} />
            <I icon={Check} x={o.x + 44} y={34} s={11} sw={3} color="var(--surface)" />
          </g>
        </g>
      ))}
      <g className="fade" style={d(2.8)}>
        <I icon={ShieldCheck} x={84} y={184} s={15} className="c-good" />
        <T x={96} y={188} anchor="start" size={11} weight={600}>Cả hai đều phải có tên trên ssc.gov.vn</T>
      </g>
    </Svg>
  )
}

export function DatLenh() {
  const steps = [
    { x: 48, icon: Smartphone, a: 'Đặt lệnh', b: '2.000.000 ₫' },
    { x: 136, icon: Clock, a: 'Giờ chốt sổ', b: 'Hết nhận lệnh' },
    { x: 224, icon: Calculator, a: 'Tính NAV', b: '25.000 ₫' },
    { x: 312, icon: Wallet, a: 'Nhận về', b: '80 chứng chỉ' },
  ]
  return (
    <Svg label="Bốn bước của một lệnh mua quỹ mở: đặt lệnh 2 triệu đồng trước giờ chốt sổ; sau khi thị trường đóng cửa quỹ tính NAV là 25.000 đồng; bạn nhận về 80 chứng chỉ quỹ.">
      <T x={92} y={20} size={10.5} fill="var(--muted)">Trước giờ chốt</T>
      <T x={268} y={20} size={10.5} fill="var(--muted)">Sau khi thị trường đóng cửa</T>
      <line x1={180} y1={10} x2={180} y2={126} stroke="var(--line-strong)" strokeDasharray="3 4" />
      {steps.slice(0, 3).map((s, i) => (
        <Arrow key={s.x} x1={s.x + 24} y1={62} x2={s.x + 64} y2={62} className="fade" style={d(0.5 + i * 0.8)} />
      ))}
      {steps.map((s, i) => (
        <g key={s.x} className="pop" style={d(0.1 + i * 0.8)}>
          <Node icon={s.icon} x={s.x} y={62} r={20} iconClass={i === 3 ? 'c-brand' : 'c-ink'} />
          <T x={s.x} y={100} size={11} weight={700}>{s.a}</T>
          <T x={s.x} y={115} size={10.5} fill="var(--muted)">{s.b}</T>
        </g>
      ))}
      <Coin r={7} className="fly" style={fly(70, 62, 290, 62, 3.2, 3.2)} />
      <g className="pop" style={d(3)}>
        <rect x={68} y={138} width={224} height={30} rx={15} fill="var(--brand-soft)" />
        <T x={180} y={158} size={12.5} weight={700}>2.000.000 ÷ 25.000 = 80</T>
      </g>
      <T x={180} y={190} size={10.5} fill="var(--muted)">Lúc đặt lệnh chưa ai biết giá. Ai cũng như nhau.</T>
    </Svg>
  )
}

export function PhiAnMon() {
  const years = 25
  const top = 4_400_000_000
  const X = (i: number) => 40 + (i * 260) / years
  const Y = (v: number) => 170 - (140 * v) / top
  const low = growthSeries(100_000_000, 3_000_000, 9, years).map((p, i) => [X(i), Y(p.value)] as const)
  const high = growthSeries(100_000_000, 3_000_000, 8, years).map((p, i) => [X(i), Y(p.value)] as const)
  const line = (pts: readonly (readonly [number, number])[]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  const wedge = `${line(low)} ${[...high].reverse().map(([x, y]) => `L${x.toFixed(1)},${y.toFixed(1)}`).join(' ')} Z`
  const endLow = low[years]
  const endHigh = high[years]
  return (
    <Svg label="Hai đường tăng trưởng của cùng một khoản đầu tư trong 25 năm. Đường phí thấp, lợi nhuận còn 9% mỗi năm, kết thúc ở khoảng 4,3 tỷ. Đường phí cao hơn 1%, lợi nhuận còn 8% mỗi năm, kết thúc ở khoảng 3,6 tỷ. Khoảng chênh khoảng 700 triệu là phần phí ăn mất.">
      <line x1={40} y1={170} x2={304} y2={170} stroke="var(--line-strong)" />
      <path d={wedge} fill="var(--tint-bad)" className="fade" style={d(3.3, 0.8)} />
      <path d={line(high)} pathLength={1} fill="none" stroke="var(--s2)" strokeWidth={2.5} strokeLinecap="round" className="draw" style={d(0.3, 3)} />
      <path d={line(low)} pathLength={1} fill="none" stroke="var(--s1)" strokeWidth={2.5} strokeLinecap="round" className="draw" style={d(0.3, 3)} />
      <g>
        <line x1={44} y1={22} x2={60} y2={22} stroke="var(--s1)" strokeWidth={2.5} strokeLinecap="round" />
        <T x={66} y={26} anchor="start" size={11} weight={600}>Phí thấp: còn 9%/năm</T>
        <line x1={44} y1={40} x2={60} y2={40} stroke="var(--s2)" strokeWidth={2.5} strokeLinecap="round" />
        <T x={66} y={44} anchor="start" size={11} weight={600}>Phí cao hơn 1%: còn 8%/năm</T>
      </g>
      <g className="pop" style={d(3.2)}>
        <circle cx={endLow[0]} cy={endLow[1]} r={4.5} fill="var(--s1)" stroke="var(--surface-2)" strokeWidth={2} />
        <T x={308} y={endLow[1] + 4} anchor="start" size={12} weight={700}>4,3 tỷ</T>
        <circle cx={endHigh[0]} cy={endHigh[1]} r={4.5} fill="var(--s2)" stroke="var(--surface-2)" strokeWidth={2} />
        <T x={308} y={endHigh[1] + 4} anchor="start" size={12} weight={700}>3,6 tỷ</T>
      </g>
      <g className="pop" style={d(3.9)}>
        <line x1={274} y1={142} x2={288} y2={62} stroke="var(--bad)" strokeWidth={1.2} />
        <T x={300} y={157} anchor="end" size={11.5} weight={700} fill="var(--bad)">Phí ăn mất ~700 triệu</T>
      </g>
      <T x={40} y={188} anchor="start" size={10.5} fill="var(--muted)">Hôm nay</T>
      <T x={300} y={188} anchor="end" size={10.5} fill="var(--muted)">25 năm</T>
    </Svg>
  )
}

export function TuDong() {
  const W = 280
  const bar = (y: number, stock: number, at: number) => (
    <g>
      <rect x={40} y={y} width={W * stock - 1} height={18} rx={3} fill="var(--s1)" className="grow-x" style={d(at, 0.8)} />
      <rect x={40 + W * stock + 1} y={y} width={W * (1 - stock) - 1} height={18} rx={3} fill="var(--s2)" className="fade" style={d(at + 0.7)} />
      <T x={46} y={y + 13} anchor="start" size={10.5} weight={600} fill="#0b0b0b" className="fade" style={d(at + 0.7)}>Cổ phiếu {Math.round(stock * 100)}%</T>
      <T x={40 + W * stock + (W * (1 - stock)) / 2} y={y + 13} size={10.5} weight={600} fill="#0b0b0b" className="fade" style={d(at + 0.9)}>
        {stock > 0.75 ? 'Trái phiếu' : `Trái phiếu ${Math.round((1 - stock) * 100)}%`}
      </T>
    </g>
  )
  return (
    <Svg label="Phía trên: mỗi tháng tiền tự động chuyển từ lương sang tài khoản đầu tư. Phía dưới: sau một năm tăng giá, danh mục lệch thành 78% cổ phiếu và 22% trái phiếu; dồn tiền góp mới vào trái phiếu để đưa về mức đã chọn là 70 và 30.">
      <line x1={70} y1={36} x2={290} y2={36} stroke="var(--line-strong)" strokeWidth={1.5} className="flow" />
      <Node icon={Banknote} x={50} y={36} r={19} />
      <Node icon={Repeat} x={180} y={36} r={19} fill="var(--brand-soft)" stroke="var(--brand)" iconClass="c-brand" />
      <Node icon={TrendingUp} x={310} y={36} r={19} />
      {[0, 1.1, 2.2].map((t) => (
        <Coin key={t} r={5.5} className="fly" style={fly(72, 36, 288, 36, t, 3.3)} />
      ))}
      <T x={50} y={73} size={11} weight={600}>Lương về</T>
      <T x={180} y={73} size={11} weight={600}>Tự động chuyển</T>
      <T x={310} y={73} size={11} weight={600}>Đầu tư</T>

      <T x={40} y={99} anchor="start" size={10.5} fill="var(--muted)">Sau một năm tăng giá: lệch 78 / 22</T>
      {bar(105, 0.78, 0.8)}
      <T x={40} y={145} anchor="start" size={10.5} fill="var(--muted)">Dồn tiền góp mới vào trái phiếu</T>
      {bar(151, 0.7, 2.4)}
      <g className="fade" style={d(3.4)}>
        <line x1={40 + W * 0.7} y1={103} x2={40 + W * 0.7} y2={177} stroke="var(--ink)" strokeWidth={1.5} strokeDasharray="3 3" />
        <T x={40 + W * 0.7} y={191} size={10.5} weight={700}>Mức đã chọn: 70 / 30</T>
      </g>
    </Svg>
  )
}

// ---------- Chương: Khởi nghiệp và kinh doanh nhỏ ----------

export function ThuNho() {
  return (
    <Svg label="Hai cách trả lời câu hỏi có ai mua không. Bán thử hai tháng tốn 15 triệu. Mở quán ngay tốn 300 triệu, gấp hai mươi lần, cho cùng một câu trả lời.">
      <T x={180} y={16} size={11.5} weight={700}>Có ai mua không?</T>
      <line x1={180} y1={28} x2={180} y2={166} stroke="var(--line-strong)" strokeDasharray="3 4" />
      <line x1={24} y1={160} x2={336} y2={160} stroke="var(--line-strong)" />

      <Node icon={ShoppingCart} x={66} y={118} r={22} className="pop" style={d(0.1)} />
      <rect x={112} y={154} width={36} height={6} rx={2} fill="var(--coin)" stroke="var(--coin-edge)" className="grow-y" style={d(0.5, 0.4)} />
      <T x={130} y={146} size={12} weight={700} className="pop" style={d(0.9)}>15 triệu</T>

      <Node icon={Store} x={236} y={118} r={22} className="pop" style={d(1.3)} />
      <rect x={282} y={40} width={36} height={120} rx={3} fill="var(--coin)" stroke="var(--coin-edge)" className="grow-y" style={d(1.7, 2.2)} />
      <T x={300} y={32} size={12} weight={700} className="pop" style={d(3.9)}>300 triệu</T>

      <T x={96} y={178} size={11} weight={700}>Bán thử 2 tháng</T>
      <T x={96} y={193} size={10.5} fill="var(--good)" weight={600}>Sai thì mất ít</T>
      <T x={268} y={178} size={11} weight={700}>Mở quán ngay</T>
      <T x={268} y={193} size={10.5} fill="var(--bad)" weight={600}>Sai thì mất nhiều</T>
    </Svg>
  )
}

export function LaiGop() {
  // 1px = 100 đồng: cả thanh dài 300px là giá bán 30.000 đồng.
  const rows = [
    {
      y: 36,
      title: 'Bán tại quán',
      parts: [
        { w: 110, label: 'Chi phí 11.000', color: 'var(--s2)' },
        { w: 190, label: 'Lãi gộp 19.000', color: 'var(--s3)', bold: true },
      ],
      at: 0.2,
    },
    {
      y: 104,
      title: 'Bán qua ứng dụng giao hàng',
      parts: [
        { w: 110, label: 'Chi phí 11.000', color: 'var(--s2)' },
        { w: 75, label: 'Phí 7.500', color: 'var(--s4)' },
        { w: 115, label: 'Lãi gộp 11.500', color: 'var(--s3)', bold: true },
      ],
      at: 1.8,
    },
  ]
  return (
    <Svg label="Một ly cà phê giá 30.000 đồng. Bán tại quán: chi phí biến đổi 11.000 đồng, lãi gộp 19.000 đồng. Bán qua ứng dụng giao hàng: thêm phí ứng dụng 7.500 đồng nên lãi gộp chỉ còn 11.500 đồng, giảm gần 40 phần trăm.">
      {rows.map((r) => {
        let x = 30
        return (
          <g key={r.y}>
            <T x={30} y={r.y - 8} anchor="start" size={11} weight={700}>{r.title}</T>
            <T x={330} y={r.y - 8} anchor="end" size={10.5} fill="var(--muted)">Giá bán 30.000 ₫</T>
            {r.parts.map((p, i) => {
              const x0 = x
              x += p.w
              const at = r.at + i * 0.5
              return (
                <g key={p.label}>
                  <rect x={x0 + (i ? 1 : 0)} y={r.y} width={p.w - (i ? 1 : 0) - (i < r.parts.length - 1 ? 1 : 0)} height={30} rx={4} fill={p.color} className="grow-x" style={d(at, 0.5)} />
                  <T x={x0 + p.w / 2} y={r.y + 19} size={10.5} weight={p.bold ? 700 : 600} fill="#0b0b0b" className="fade" style={d(at + 0.4)}>{p.label}</T>
                </g>
              )
            })}
          </g>
        )
      })}
      <g className="pop" style={d(3.6)}>
        <rect x={52} y={154} width={256} height={30} rx={15} fill="var(--tint-warn)" />
        <T x={180} y={174} size={11.5} weight={700}>Cùng một ly, phần để lại giảm gần 40%</T>
      </g>
    </Svg>
  )
}

export function HoaVonScene() {
  // Trục ngang: 0–140 ly mỗi ngày. Trục dọc: 0–130 triệu mỗi tháng.
  const X = (cups: number) => 44 + (cups * 286) / 140
  const Y = (tr: number) => 168 - (tr * 144) / 130
  const cost = (cups: number) => 45 + cups * 0.33
  const rev = (cups: number) => cups * 0.9
  const be = 45 / (0.9 - 0.33)
  return (
    <Svg label="Biểu đồ điểm hoà vốn của quán cà phê. Đường tổng chi phí bắt đầu từ 45 triệu mỗi tháng dù chưa bán ly nào. Đường doanh thu bắt đầu từ 0 và dốc hơn. Hai đường gặp nhau ở khoảng 79 ly mỗi ngày: bên trái là vùng lỗ, bên phải là vùng lãi.">
      <path d={`M${X(0)},${Y(45)} L${X(be)},${Y(cost(be))} L${X(0)},${Y(0)} Z`} fill="var(--tint-bad)" className="fade" style={d(2.6, 0.6)} />
      <path d={`M${X(be)},${Y(cost(be))} L${X(140)},${Y(rev(140))} L${X(140)},${Y(cost(140))} Z`} fill="var(--tint-good)" className="fade" style={d(2.9, 0.6)} />
      <line x1={44} y1={168} x2={334} y2={168} stroke="var(--line-strong)" />
      <line x1={44} y1={168} x2={44} y2={20} stroke="var(--line-strong)" />
      <line x1={X(0)} y1={Y(45)} x2={X(140)} y2={Y(cost(140))} pathLength={1} stroke="var(--s2)" strokeWidth={2.5} strokeLinecap="round" className="draw" style={d(0.3, 1.1)} />
      <line x1={X(0)} y1={Y(0)} x2={X(140)} y2={Y(rev(140))} pathLength={1} stroke="var(--s1)" strokeWidth={2.5} strokeLinecap="round" className="draw" style={d(1.2, 1.4)} />
      <g className="fade" style={d(0.5)}>
        <T x={52} y={70} anchor="start" size={10.5} fill="var(--muted)">Chưa bán ly nào đã tốn</T>
        <T x={52} y={85} anchor="start" size={11} weight={700}>45 triệu mỗi tháng</T>
        <circle cx={X(0)} cy={Y(45)} r={4} fill="var(--s2)" stroke="var(--surface-2)" strokeWidth={2} />
      </g>
      <T x={300} y={30} anchor="end" size={11} weight={600} className="fade" style={d(2.4)}>Doanh thu</T>
      <T x={330} y={100} anchor="end" size={11} weight={600} className="fade" style={d(1.4)}>Tổng chi phí</T>
      <T x={52} y={138} anchor="start" size={11} weight={700} fill="var(--bad)" className="fade" style={d(2.8)}>Vùng lỗ</T>
      <T x={327} y={62} anchor="end" size={11} weight={700} fill="var(--good)" className="fade" style={d(3.1)}>Vùng lãi</T>
      <g className="pop" style={d(3.4)}>
        <line x1={X(be)} y1={Y(cost(be))} x2={X(be)} y2={168} stroke="var(--ink)" strokeDasharray="3 3" />
        <circle cx={X(be)} cy={Y(cost(be))} r={5.5} fill="var(--ink)" stroke="var(--surface-2)" strokeWidth={2} />
        <T x={X(be)} y={186} size={11.5} weight={700}>Hoà vốn: 79 ly/ngày</T>
      </g>
      <T x={44} y={186} anchor="start" size={10.5} fill="var(--muted)">0</T>
      <T x={334} y={186} anchor="end" size={10.5} fill="var(--muted)">140 ly</T>
    </Svg>
  )
}

export function DuongBang() {
  return (
    <Svg label="Tiền trong tài khoản của một xưởng may theo thời gian. Bắt đầu có 100 triệu. Ứng trước 160 triệu tiền vải và lương nên đến ngày 30 tài khoản âm 60 triệu. Khách chỉ trả 200 triệu vào ngày 90. Trong 60 ngày ở giữa xưởng thiếu tiền dù đơn hàng có lãi.">
      <T x={12} y={18} anchor="start" size={10.5} fill="var(--muted)">Tiền trong tài khoản</T>
      <path d="M106,120 L140,150 L320,150 L320,120 Z" fill="var(--tint-bad)" className="fade" style={d(2.2, 0.6)} />
      <line x1={44} y1={120} x2={338} y2={120} stroke="var(--line-strong)" strokeDasharray="4 4" />
      <T x={40} y={124} anchor="end" size={10.5} fill="var(--muted)">0 ₫</T>
      <path
        d="M50,70 L140,150 L320,150 L320,50 L338,50"
        pathLength={1}
        fill="none"
        stroke="var(--s1)"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="draw"
        style={d(0.3, 3.6)}
      />
      <g className="pop" style={d(0.2)}>
        <circle cx={50} cy={70} r={4.5} fill="var(--s1)" stroke="var(--surface-2)" strokeWidth={2} />
        <T x={58} y={62} anchor="start" size={11} weight={700}>Có 100 triệu</T>
      </g>
      <T x={150} y={104} anchor="start" size={11} weight={600} className="fade" style={d(1.2)}>Ứng trước 160 triệu</T>
      <T x={230} y={140} size={11} weight={700} fill="var(--bad)" className="fade" style={d(2.4)}>Thiếu 60 triệu suốt 60 ngày</T>
      <g className="pop" style={d(3.7)}>
        <circle cx={320} cy={50} r={4.5} fill="var(--s1)" stroke="var(--surface-2)" strokeWidth={2} />
        <T x={312} y={44} anchor="end" size={11} weight={700}>Khách trả 200 triệu</T>
      </g>
      <T x={50} y={186} anchor="start" size={10.5} fill="var(--muted)">Hôm nay</T>
      <T x={140} y={186} size={10.5} fill="var(--muted)">Ngày 30</T>
      <T x={338} y={186} anchor="end" size={10.5} fill="var(--muted)">Ngày 90</T>
      <line x1={140} y1={150} x2={140} y2={172} stroke="var(--line-strong)" strokeDasharray="2 3" />
    </Svg>
  )
}

export function NguonVon() {
  const items = [
    { x: 54, icon: PiggyBank, a: 'Tiền của mình', b: 'Mất tiền mình' },
    { x: 138, icon: Users, a: 'Người thân', b: 'Dễ mất lòng' },
    { x: 222, icon: Landmark, a: 'Vay ngân hàng', b: 'Trả dù lỗ' },
    { x: 306, icon: Handshake, a: 'Góp vốn', b: 'Chia quyền' },
  ]
  // Thanh thua lỗ: cả thanh là 200 triệu, vạch dừng ở 150 triệu, đã lỗ 120 triệu.
  const W = 280
  return (
    <Svg label="Bốn nguồn vốn và cái giá của từng nguồn: tiền của mình thì mất tiền mình, người thân thì dễ mất lòng, vay ngân hàng thì phải trả dù lỗ, góp vốn thì phải chia quyền. Phía dưới là thanh thua lỗ: đã lỗ 120 triệu, vạch dừng kẻ sẵn ở 150 triệu.">
      {items.map((it, i) => (
        <g key={it.x} className="pop" style={d(0.1 + i * 0.4)}>
          <Node icon={it.icon} x={it.x} y={30} r={19} />
          <T x={it.x} y={66} size={11} weight={700}>{it.a}</T>
          <T x={it.x} y={81} size={10.5} fill="var(--muted)">{it.b}</T>
        </g>
      ))}
      <T x={40} y={114} anchor="start" size={11} weight={600} className="fade" style={d(2)}>Đã lỗ 120 triệu</T>
      <rect x={40} y={122} width={W} height={18} rx={4} fill="var(--surface)" stroke="var(--line-strong)" />
      <rect x={40} y={122} width={W * 0.6} height={18} rx={4} fill="var(--bad)" className="grow-x" style={d(2, 1.8)} />
      <g className="pop" style={d(3.9)}>
        <line x1={40 + W * 0.75} y1={106} x2={40 + W * 0.75} y2={148} stroke="var(--ink)" strokeWidth={2.5} strokeLinecap="round" />
        <T x={40 + W * 0.75} y={164} size={11.5} weight={700}>Vạch dừng: 150 triệu</T>
      </g>
      <T x={180} y={188} size={10.5} fill="var(--muted)" className="fade" style={d(4.3)}>Kẻ vạch trước khi bắt đầu, không phải lúc đang lỗ</T>
    </Svg>
  )
}

export function LaChan() {
  return (
    <Svg label="So sánh trách nhiệm khi việc kinh doanh nợ nần. Hộ kinh doanh: khoản nợ đi thẳng tới tài sản gia đình, chủ nợ đòi được vào tài sản riêng. Công ty TNHH: khoản nợ dừng lại ở vốn điều lệ đã góp, tài sản gia đình được tách riêng. Ngoại lệ là khi chủ đã bảo lãnh cá nhân cho khoản nợ.">
      <line x1={180} y1={8} x2={180} y2={162} stroke="var(--line-strong)" strokeDasharray="3 4" />
      <T x={90} y={17} size={12} weight={700}>Hộ kinh doanh</T>
      <T x={270} y={17} size={12} weight={700}>Công ty TNHH</T>

      {/* Hộ kinh doanh: không có vách ngăn */}
      <Node icon={ReceiptText} x={38} y={72} r={18} stroke="var(--bad)" iconClass="c-bad" />
      <line x1={60} y1={72} x2={118} y2={72} stroke="var(--bad)" strokeWidth={1.5} className="flow" />
      <circle r={4.5} fill="var(--bad)" className="fly" style={fly(60, 72, 120, 72, 0.4, 1.8)} />
      <Node icon={House} x={142} y={72} r={18} fill="var(--tint-bad)" stroke="var(--bad)" iconClass="c-bad" className="pop" style={d(0.6)} />
      <T x={38} y={106} size={10.5} fill="var(--muted)">Khoản nợ</T>
      <T x={142} y={106} size={10.5} fill="var(--muted)">Tài sản nhà</T>
      <T x={90} y={132} size={11} weight={600} fill="var(--bad)">Chủ nợ đòi được vào</T>
      <T x={90} y={147} size={11} weight={600} fill="var(--bad)">tài sản riêng của bạn</T>

      {/* Công ty TNHH: vách ngăn ở mức vốn điều lệ */}
      <Node icon={ReceiptText} x={212} y={72} r={18} stroke="var(--bad)" iconClass="c-bad" />
      <line x1={234} y1={72} x2={252} y2={72} stroke="var(--bad)" strokeWidth={1.5} className="flow" />
      <circle r={4.5} fill="var(--bad)" className="fly" style={fly(234, 72, 254, 72, 0.4, 1.8)} />
      <g className="pop" style={d(1.2)}>
        <rect x={258} y={46} width={12} height={54} rx={4} fill="var(--brand)" />
        <T x={264} y={39} size={10.5} weight={700}>Vốn điều lệ</T>
      </g>
      <Node icon={House} x={322} y={72} r={18} fill="var(--tint-good)" stroke="var(--good)" iconClass="c-good" className="pop" style={d(1.8)} />
      <g className="pop" style={d(2.2)}>
        <circle cx={336} cy={58} r={7} fill="var(--good)" stroke="var(--surface-2)" strokeWidth={2} />
        <I icon={Check} x={336} y={58} s={9} sw={3} color="var(--surface)" />
      </g>
      <T x={212} y={106} size={10.5} fill="var(--muted)">Khoản nợ</T>
      <T x={322} y={106} size={10.5} fill="var(--muted)">Tài sản nhà</T>
      <T x={270} y={132} size={11} weight={600} fill="var(--good)">Trách nhiệm dừng ở</T>
      <T x={270} y={147} size={11} weight={600} fill="var(--good)">vốn điều lệ đã góp</T>

      <T x={180} y={186} size={10.5} fill="var(--muted)">Ngoại lệ: khi bạn đã bảo lãnh cá nhân cho khoản nợ</T>
    </Svg>
  )
}
