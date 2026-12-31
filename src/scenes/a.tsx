import { useId, useState } from 'react'
import {
  ArrowDown,
  ArrowUp,
  Box,
  BriefcaseBusiness,
  Building2,
  Car,
  CreditCard,
  DollarSign,
  Fuel,
  HandCoins,
  Minus,
  Moon,
  PiggyBank,
  Scissors,
  ShoppingBasket,
  Smartphone,
  Soup,
  Sun,
  Thermometer,
  TreeDeciduous,
  TrendingUp,
  Truck,
  User,
  Wallet,
  Wheat,
  X,
} from 'lucide-react'
import { Arrow, Coin, I, Node, Svg, T, d, fly } from './parts'

// ---------- Chương 1: Kinh tế quanh ta ----------

export function TraoDoi() {
  return (
    <Svg label="Bên trái: thợ cắt tóc muốn đổi công cắt tóc lấy phở nhưng chủ quán không cần cắt tóc. Bên phải: một đồng tiền đi vòng qua thợ cắt tóc, chủ quán phở và người nông dân.">
      <T x={88} y={20} weight={700} size={12}>Đổi hàng lấy hàng</T>
      <Node icon={Scissors} x={40} y={86} />
      <T x={40} y={122} size={10.5}>Thợ cắt tóc</T>
      <Node icon={Soup} x={136} y={86} />
      <T x={136} y={122} size={10.5}>Chủ quán phở</T>
      <Arrow x1={64} y1={80} x2={112} y2={80} className="fade" style={d(0.5)} />
      <T x={88} y={72} size={10} fill="var(--muted)" className="fade" style={d(0.5)}>cắt tóc nhé?</T>
      <g className="pop" style={d(1.4)}>
        <circle cx={88} cy={97} r={9} fill="var(--tint-bad)" />
        <I icon={X} x={88} y={97} s={12} className="c-bad" sw={3} />
      </g>
      <T x={88} y={152} size={10.5} fill="var(--bad)" className="fade" style={d(1.9)}>«Tôi đâu cần cắt tóc»</T>
      <T x={88} y={168} size={10.5} fill="var(--muted)" className="fade" style={d(2.3)}>Không ai đổi được gì</T>

      <line x1={182} y1={12} x2={182} y2={188} stroke="var(--line-strong)" strokeDasharray="3 4" />

      <T x={275} y={20} weight={700} size={12}>Có tiền làm trung gian</T>
      <polygon points="275,62 322,138 228,138" fill="none" stroke="var(--line-strong)" strokeDasharray="3 4" />
      <Node icon={Scissors} x={275} y={62} r={17} />
      <Node icon={Soup} x={322} y={138} r={17} />
      <Node icon={Wheat} x={228} y={138} r={17} />
      <T x={311} y={96} size={10} anchor="start" fill="var(--muted)">mua phở</T>
      <T x={239} y={96} size={10} anchor="end" fill="var(--muted)">cắt tóc</T>
      <T x={275} y={152} size={10} fill="var(--muted)">mua rau</T>
      <T x={322} y={172} size={10.5}>Quán phở</T>
      <T x={228} y={172} size={10.5}>Nông dân</T>
      <g className="coin-tri">
        <Coin x={15} y={-15} r={8} />
      </g>
    </Svg>
  )
}

const one = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 1 })
const whole = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 0 })

export function SucMua() {
  const id = useId()
  const rows = [0, 10, 20, 30].map((years) => {
    const price = 50_000 * Math.pow(1.04, years)
    return { years, price, bowls: 250_000 / price }
  })
  return (
    <Svg label="Với lạm phát 4% mỗi năm, 250.000 đồng mua được 5 bát phở hôm nay, 3,4 bát sau 10 năm, 2,3 bát sau 20 năm và 1,5 bát sau 30 năm.">
      <T x={12} y={20} anchor="start" weight={700} size={12}>Cầm 250.000 ₫ đi ăn phở</T>
      <T x={348} y={20} anchor="end" size={10.5} fill="var(--muted)">lạm phát 4%/năm</T>
      {rows.map((r, i) => {
        const y = 52 + i * 40
        return (
          <g key={r.years} className="rise" style={d(0.3 + i * 0.7)}>
            <line x1={12} y1={y + 18} x2={348} y2={y + 18} stroke="var(--line)" />
            <T x={12} y={y + 4} anchor="start" weight={600}>
              {r.years === 0 ? 'Hôm nay' : `Sau ${r.years} năm`}
            </T>
            <clipPath id={`${id}-${i}`}>
              <rect x={94} y={y - 14} width={r.bowls * 23} height={28} />
            </clipPath>
            <g opacity={0.18}>
              {[0, 1, 2, 3, 4].map((b) => (
                <I key={b} icon={Soup} x={105.5 + b * 23} y={y} s={20} className="c-muted" />
              ))}
            </g>
            <g clipPath={`url(#${id}-${i})`}>
              {[0, 1, 2, 3, 4].map((b) => (
                <I key={b} icon={Soup} x={105.5 + b * 23} y={y} s={20} className="c-brand" />
              ))}
            </g>
            <T x={218} y={y + 4} anchor="start" weight={700}>{one.format(r.bowls)} bát</T>
            <T x={348} y={y + 4} anchor="end" size={10.5} fill="var(--muted)">
              {whole.format(Math.round(r.price / 100) * 100)} ₫/bát
            </T>
          </g>
        )
      })}
    </Svg>
  )
}

export function LaiSuat() {
  const [up, setUp] = useState(true)
  const cards = up
    ? [
        { icon: HandCoins, who: 'Người đi vay', text: 'Trả lãi nhiều hơn, ngại vay', tone: 'bad' },
        { icon: PiggyBank, who: 'Người gửi tiền', text: 'Nhận lãi nhiều hơn', tone: 'good' },
        { icon: Thermometer, who: 'Nền kinh tế', text: 'Chi tiêu chậm lại, giá cả hạ nhiệt', tone: 'info' },
      ]
    : [
        { icon: HandCoins, who: 'Người đi vay', text: 'Vay rẻ hơn, dễ mua nhà xe', tone: 'good' },
        { icon: PiggyBank, who: 'Người gửi tiền', text: 'Nhận lãi ít đi', tone: 'bad' },
        { icon: Thermometer, who: 'Nền kinh tế', text: 'Chi tiêu sôi động, giá dễ tăng', tone: 'info' },
      ]
  return (
    <>
      <Svg h={118} label={`Đồng hồ lãi suất đang chỉ mức ${up ? 'cao' : 'thấp'}.`}>
        <path d="M100,100 A80,80 0 0 1 260,100" fill="none" stroke="var(--line-strong)" strokeWidth={10} strokeLinecap="round" />
        <path d="M100,100 A80,80 0 0 1 180,20" fill="none" stroke="var(--s3)" strokeWidth={10} strokeLinecap="round" opacity={up ? 0.25 : 1} />
        <path d="M180,20 A80,80 0 0 1 260,100" fill="none" stroke="var(--s2)" strokeWidth={10} strokeLinecap="round" opacity={up ? 1 : 0.25} />
        <T x={84} y={114} size={11} fill="var(--muted)">Thấp</T>
        <T x={276} y={114} size={11} fill="var(--muted)">Cao</T>
        <g className="needle" style={{ transform: `rotate(${up ? 52 : -52}deg)`, transformOrigin: '180px 100px' }}>
          <line x1={180} y1={100} x2={180} y2={36} stroke="var(--ink)" strokeWidth={3} strokeLinecap="round" />
        </g>
        <circle cx={180} cy={100} r={7} fill="var(--ink)" />
        <T x={180} y={72} size={11} weight={700}>Lãi suất</T>
      </Svg>
      <div className="scene-controls">
        <button type="button" aria-pressed={!up} onClick={() => setUp(false)}>
          Giảm lãi suất
        </button>
        <button type="button" aria-pressed={up} onClick={() => setUp(true)}>
          Tăng lãi suất
        </button>
      </div>
      <div className="scene-cards">
        {cards.map((c) => (
          <div key={c.who} className={`scene-card ${c.tone}`}>
            <c.icon size={20} aria-hidden />
            <b>{c.who}</b>
            <span>{c.text}</span>
          </div>
        ))}
      </div>
    </>
  )
}

const cungCauCases = [
  { id: 'can-bang', label: 'Cân bằng', demand: 4, supply: 4, note: 'Người mua và hàng bán tương đương nhau' },
  { id: 'cau-tang', label: 'Vé máy bay dịp Tết', demand: 7, supply: 4, note: 'Người muốn mua tăng vọt, số ghế có hạn' },
  { id: 'cung-tang', label: 'Nông sản được mùa', demand: 4, supply: 7, note: 'Hàng nhiều lên, người mua vẫn vậy' },
  { id: 'cung-giam', label: 'Dịch bệnh làm thiếu hàng', demand: 4, supply: 2, note: 'Hàng ít đi, người mua vẫn vậy' },
] as const

export function CungCau() {
  const [idx, setIdx] = useState(0)
  const c = cungCauCases[idx]
  const deg = Math.max(-16, Math.min(16, (c.supply - c.demand) * 5))
  const a = (deg * Math.PI) / 180
  const L = 104
  const left = { x: 180 - L * Math.cos(a), y: 58 - L * Math.sin(a) }
  const right = { x: 180 + L * Math.cos(a), y: 58 + L * Math.sin(a) }
  const price = c.demand > c.supply ? 'up' : c.demand < c.supply ? 'down' : 'flat'

  const pan = (pos: { x: number; y: number }, n: number, Icon: typeof User, cls: string) => (
    <g className="pan" style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}>
      <line x1={0} y1={0} x2={-32} y2={40} stroke="var(--muted)" />
      <line x1={0} y1={0} x2={32} y2={40} stroke="var(--muted)" />
      <path d="M-38,40 H38 Q30,52 0,52 Q-30,52 -38,40 Z" fill="var(--surface)" stroke="var(--ink)" strokeWidth={1.5} />
      {Array.from({ length: n }, (_, i) => {
        const row = Math.floor(i / 4)
        const inRow = Math.min(4, n - row * 4)
        const col = i % 4
        return <I key={i} icon={Icon} x={(col - (inRow - 1) / 2) * 15} y={28 - row * 14} s={13} className={cls} />
      })}
    </g>
  )

  return (
    <>
      <Svg label={`Cán cân cung cầu. Tình huống: ${c.label}. ${c.note}. Giá ${price === 'up' ? 'tăng' : price === 'down' ? 'giảm' : 'ổn định'}.`}>
        <line x1={180} y1={58} x2={180} y2={128} stroke="var(--ink)" strokeWidth={3} strokeLinecap="round" />
        <path d="M156,130 H204" stroke="var(--ink)" strokeWidth={3} strokeLinecap="round" />
        <g className="beam" style={{ transform: `rotate(${deg}deg)`, transformOrigin: '180px 58px' }}>
          <line x1={76} y1={58} x2={284} y2={58} stroke="var(--ink)" strokeWidth={3} strokeLinecap="round" />
        </g>
        <circle cx={180} cy={58} r={5} fill="var(--ink)" />
        {pan(left, c.demand, User, 'c-brand')}
        {pan(right, c.supply, Box, 'c-gold')}
        <T x={70} y={176} weight={600}>Cầu</T>
        <T x={70} y={191} size={10} fill="var(--muted)">người muốn mua</T>
        <T x={290} y={176} weight={600}>Cung</T>
        <T x={290} y={191} size={10} fill="var(--muted)">hàng để bán</T>
        <g key={price} className="pop">
          <rect x={140} y={146} width={80} height={30} rx={15} fill="var(--surface)" stroke="var(--line-strong)" />
          <I icon={price === 'up' ? ArrowUp : price === 'down' ? ArrowDown : Minus} x={156} y={161} s={14} sw={2.6} />
          <T x={189} y={165} weight={700} size={11.5}>
            {price === 'up' ? 'Giá tăng' : price === 'down' ? 'Giá giảm' : 'Giá ổn'}
          </T>
        </g>
      </Svg>
      <div className="scene-controls">
        {cungCauCases.map((s, i) => (
          <button key={s.id} type="button" aria-pressed={i === idx} onClick={() => setIdx(i)}>
            {s.label}
          </button>
        ))}
      </div>
      <p className="scene-note">{c.note}</p>
    </>
  )
}

export function ChuKy() {
  const wave = 'M40,142 C66,142 78,84 104,84 S150,134 176,134 S222,58 248,58 S278,100 298,100 S330,48 344,40'
  return (
    <Svg label="Đường cong kinh tế lên xuống qua các pha tăng trưởng, đỉnh, suy thoái và đáy, nhưng xu hướng dài hạn đi lên.">
      <line x1={40} y1={160} x2={344} y2={72} stroke="var(--muted)" strokeWidth={1.5} strokeDasharray="6 4" className="fade" style={d(3.6)} />
      <T x={348} y={136} anchor="end" size={10.5} fill="var(--muted)" className="fade" style={d(3.6)}>Xu hướng dài hạn</T>
      <path d={wave} pathLength={1} fill="none" stroke="var(--s1)" strokeWidth={3} strokeLinecap="round" className="draw" style={d(0.2, 3.4)} />
      {[
        { x: 77.7, y: 104.4, t: 'Tăng trưởng', at: 0.5, anchor: 'end' as const, dx: -8 },
        { x: 104, y: 84, t: 'Đỉnh', at: 1.1, anchor: 'middle' as const, dx: 0, dy: -12 },
        { x: 133.2, y: 101.6, t: 'Suy thoái', at: 1.6, anchor: 'start' as const, dx: 8 },
        { x: 176, y: 134, t: 'Đáy', at: 2.0, anchor: 'middle' as const, dx: 0, dy: 20 },
      ].map((p) => (
        <g key={p.t} className="pop" style={d(p.at)}>
          <circle cx={p.x} cy={p.y} r={4.5} fill="var(--s1)" stroke="var(--surface-2)" strokeWidth={2} />
          <T x={p.x + (p.dx ?? 0)} y={p.y + (p.dy ?? 4)} anchor={p.anchor} weight={600} size={11}>{p.t}</T>
        </g>
      ))}
      <g className="pop" style={d(3.5)}>
        <circle cx={344} cy={40} r={5} fill="var(--s1)" stroke="var(--surface-2)" strokeWidth={2} className="pulse" />
      </g>
      <line x1={40} y1={178} x2={344} y2={178} stroke="var(--axis)" />
      <T x={40} y={193} anchor="start" size={10.5} fill="var(--muted)">Thời gian</T>
      <T x={344} y={193} anchor="end" size={10.5} fill="var(--muted)">nhiều năm</T>
    </Svg>
  )
}

export function TyGia() {
  const steps = [
    { icon: DollarSign, a: 'Đô la', b: 'lên giá' },
    { icon: Fuel, a: 'Xăng dầu nhập', b: 'đắt hơn' },
    { icon: Truck, a: 'Cước vận', b: 'chuyển tăng' },
    { icon: ShoppingBasket, a: 'Rau, thịt', b: 'tăng giá' },
  ]
  return (
    <Svg label="Chuỗi tác động: đô la lên giá làm xăng dầu nhập khẩu đắt hơn, cước vận chuyển tăng, rồi giá rau thịt tăng.">
      {steps.map((s, i) => {
        const x = 48 + i * 88
        return (
          <g key={s.a}>
            {i > 0 && <Arrow x1={x - 62} y1={78} x2={x - 28} y2={78} className="fade" style={d(i * 0.9 - 0.3)} />}
            <g className="pop" style={d(i * 0.9)}>
              <circle cx={x} cy={78} r={23} fill="var(--surface)" stroke="var(--line-strong)" strokeWidth={1.5} />
              <I icon={s.icon} x={x} y={78} s={22} />
              <circle cx={x + 18} cy={59} r={9} fill="var(--s2)" />
              <I icon={ArrowUp} x={x + 18} y={59} s={12} color="#fff" sw={3} />
            </g>
            <g className="fade" style={d(i * 0.9 + 0.2)}>
              <T x={x} y={122} size={10.5} weight={600}>{s.a}</T>
              <T x={x} y={136} size={10.5} weight={600}>{s.b}</T>
            </g>
          </g>
        )
      })}
      <T x={180} y={176} size={11} fill="var(--muted)" className="fade" style={d(3.6)}>
        Bạn không cầm tờ đô la nào, nhưng vẫn trả thêm tiền
      </T>
    </Svg>
  )
}

// ---------- Chương 2: Dòng tiền cá nhân ----------

function Tank({
  x,
  name,
  thu,
  chi,
  wIn,
  wOut,
  rising,
  result,
}: {
  x: number
  name: string
  thu: string
  chi: string
  wIn: number
  wOut: number
  rising: boolean
  result: string
}) {
  return (
    <g>
      <T x={x + 48} y={16} weight={700} size={12}>{name}</T>
      <line x1={x + 26} y1={38} x2={x + 26} y2={160} stroke="var(--water)" strokeWidth={wIn} className="flow" />
      <rect x={x + 14} y={30} width={24} height={8} rx={2} fill="var(--ink)" />
      <T x={x + 44} y={44} anchor="start" size={10.5}>{thu}</T>
      <rect x={x + 1} y={62} width={94} height={99} fill="var(--water)" opacity={0.5} className={rising ? 'level-up' : 'level-down'} />
      <path d={`M${x},58 V162 H${x + 96} V58`} fill="none" stroke="var(--ink)" strokeWidth={2} strokeLinejoin="round" />
      <path d={`M${x + 96},150 h12 v36`} fill="none" stroke="var(--water)" strokeWidth={wOut} className="flow" />
      <text
        x={x + 48}
        y={116}
        fontSize={12.5}
        fontWeight={700}
        textAnchor="middle"
        style={{ fill: rising ? 'var(--good)' : 'var(--bad)', paintOrder: 'stroke', stroke: 'var(--surface-2)', strokeWidth: 4 }}
      >
        {result}
      </text>
      <T x={x + 48} y={179} size={10.5}>{chi}</T>
      <T x={x + 48} y={194} size={10.5} weight={600} fill={rising ? 'var(--good)' : 'var(--bad)'}>
        {rising ? 'Bể đầy dần' : 'Bể cạn dần'}
      </T>
    </g>
  )
}

export function BeNuoc() {
  return (
    <Svg label="Hai bể nước. Anh An thu 40 triệu nhưng chi 42 triệu nên bể cạn dần. Chị Bình thu 15 triệu, chi 12 triệu nên bể đầy dần.">
      <Tank x={36} name="Anh An" thu="Thu 40 triệu" chi="Chi 42 triệu" wIn={9} wOut={10} rising={false} result="−2 triệu/tháng" />
      <Tank x={212} name="Chị Bình" thu="Thu 15 triệu" chi="Chi 12 triệu" wIn={4} wOut={3} rising result="+3 triệu/tháng" />
    </Svg>
  )
}

export function TaiSan() {
  const ys = [56, 104, 152]
  const assets = [
    { icon: Building2, t: 'Nhà cho thuê' },
    { icon: TrendingUp, t: 'Cổ phiếu, quỹ' },
    { icon: PiggyBank, t: 'Tiền gửi có lãi' },
  ]
  const liabilities = [
    { icon: Car, t: 'Xe để đi lại' },
    { icon: Smartphone, t: 'Điện thoại trả góp' },
    { icon: CreditCard, t: 'Nợ tiêu dùng' },
  ]
  return (
    <Svg label="Tiền chảy từ tài sản như nhà cho thuê, cổ phiếu, tiền gửi vào ví của bạn, và chảy từ ví ra tiêu sản như xe, điện thoại trả góp, nợ tiêu dùng.">
      <T x={56} y={18} weight={700} size={12} fill="var(--good)">Tài sản: tiền vào</T>
      <T x={304} y={18} weight={700} size={12} fill="var(--bad)">Tiêu sản: tiền ra</T>
      {ys.map((y, i) => (
        <g key={y}>
          <line x1={72} y1={y} x2={156} y2={102} stroke="var(--line-strong)" strokeDasharray="3 4" />
          <line x1={204} y1={102} x2={288} y2={y} stroke="var(--line-strong)" strokeDasharray="3 4" />
          <Node icon={assets[i].icon} x={56} y={y} r={15} iconClass="c-good" />
          <T x={56} y={y + 27} size={10}>{assets[i].t}</T>
          <Node icon={liabilities[i].icon} x={304} y={y} r={15} iconClass="c-bad" />
          <T x={304} y={y + 27} size={10}>{liabilities[i].t}</T>
          <Coin className="fly" style={fly(74, y, 154, 102, i * 0.8)} />
          <Coin className="fly" style={fly(206, 102, 286, y, 0.4 + i * 0.8)} />
        </g>
      ))}
      <circle cx={180} cy={102} r={26} fill="var(--brand)" />
      <I icon={Wallet} x={180} y={102} s={26} color="var(--on-brand)" />
      <T x={180} y={146} weight={600}>Ví của bạn</T>
    </Svg>
  )
}

export function TaiSanRong() {
  const scale = 120 / 2.76
  const bars = [
    { x: 50, v: 2.76, label: 'Những gì có', color: 'var(--s1)', at: 0.2 },
    { x: 152, v: 1.62, label: 'Những gì nợ', color: 'var(--s2)', at: 1.0 },
    { x: 254, v: 1.14, label: 'Tài sản ròng', color: 'var(--s3)', at: 1.9 },
  ]
  const fmt = new Intl.NumberFormat('vi-VN', { minimumFractionDigits: 2 })
  return (
    <Svg label="Biểu đồ ba cột: những gì có 2,76 tỷ, trừ những gì nợ 1,62 tỷ, bằng tài sản ròng 1,14 tỷ.">
      <line x1={30} y1={166} x2={330} y2={166} stroke="var(--axis)" />
      {bars.map((b) => {
        const h = b.v * scale
        return (
          <g key={b.label}>
            <path
              d={`M${b.x},166 V${166 - h + 4} q0,-4 4,-4 h48 q4,0 4,4 V166 Z`}
              fill={b.color}
              className="grow-y"
              style={d(b.at, 0.8)}
            />
            <T x={b.x + 28} y={166 - h - 8} weight={700} size={12.5} className="fade" style={d(b.at + 0.6)}>
              {fmt.format(b.v)} tỷ
            </T>
            <T x={b.x + 28} y={184} size={11}>{b.label}</T>
          </g>
        )
      })}
      <T x={129} y={124} size={22} weight={700} className="pop" style={d(0.8)}>−</T>
      <T x={231} y={124} size={22} weight={700} className="pop" style={d(1.7)}>=</T>
    </Svg>
  )
}

export function ThuNhap() {
  return (
    <Svg label="Ban ngày người đi làm kiếm được tiền, ban đêm thì ngừng. Cây tài sản thì ra tiền cả ngày lẫn đêm.">
      <rect x={0} y={0} width={360} height={128} rx={10} className="sky" />
      <rect x={0} y={122} width={360} height={78} rx={10} fill="var(--tint-good)" />
      <g className="day-only">
        <I icon={Sun} x={32} y={26} s={24} className="c-gold" />
        <T x={52} y={30} anchor="start" size={11} weight={600}>Ban ngày</T>
      </g>
      <g className="night-only" style={{ color: '#f5e7b0' }}>
        <I icon={Moon} x={328} y={26} s={22} color="#f5e7b0" />
        <T x={308} y={30} anchor="end" size={11} weight={600} fill="#f5e7b0">Ban đêm</T>
        <T x={116} y={78} anchor="start" size={13} weight={700} fill="#f5e7b0">Zzz</T>
      </g>

      <Node icon={BriefcaseBusiness} x={92} y={100} r={20} />
      <g className="day-only">
        <Coin className="fly" style={fly(92, 74, 92, 44, 0, 1.6)} />
        <Coin className="fly" style={fly(92, 74, 92, 44, 0.8, 1.6)} />
      </g>

      <I icon={TreeDeciduous} x={268} y={84} s={74} className="c-good" sw={1.6} />
      <Coin className="fly" style={fly(250, 84, 250, 126, 0, 2)} />
      <Coin className="fly" style={fly(286, 78, 286, 126, 0.7, 2)} />
      <Coin className="fly" style={fly(268, 92, 268, 126, 1.4, 2)} />

      <T x={92} y={150} weight={700} size={12}>Thu nhập chủ động</T>
      <T x={92} y={166} size={10} fill="var(--muted)">Ngừng làm là ngừng có tiền</T>
      <T x={268} y={150} weight={700} size={12}>Thu nhập thụ động</T>
      <T x={268} y={166} size={10} fill="var(--muted)">Tài sản vẫn sinh tiền khi bạn ngủ</T>
    </Svg>
  )
}
