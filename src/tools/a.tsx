import { useMemo, useState } from 'react'
import { LineChart } from '../components/LineChart'
import { MoneyField, NumField, ResultBar, Status, Tile } from '../components/ui'
import {
  fireNumber,
  futurePrice,
  growthSeries,
  monthlyForGoal,
  monthsToTarget,
  purchasingPower,
  realRate,
  rule72,
} from '../lib/finance'
import { compactVnd, dec, duration, pct, vnd } from '../lib/format'

const yearLabel = (i: number) => (i === 0 ? 'Hôm nay' : `Năm ${i}`)

export function LaiKep() {
  const [principal, setPrincipal] = useState(50_000_000)
  const [monthly, setMonthly] = useState(3_000_000)
  const [rate, setRate] = useState(8)
  const [years, setYears] = useState(20)
  const [inflation, setInflation] = useState(4)

  const series = useMemo(() => growthSeries(principal, monthly, rate, years), [principal, monthly, rate, years])
  const end = series[series.length - 1]
  const interest = end.value - end.contributed
  const share = end.value > 0 ? (interest / end.value) * 100 : 0
  const real = purchasingPower(end.value, inflation, years)

  return (
    <div className="tool-layout">
      <ResultBar label={`Sau ${years} năm bạn có`} value={compactVnd(end.value)} />
      <div className="card stack">
        <MoneyField label="Số tiền ban đầu" value={principal} onChange={setPrincipal} />
        <MoneyField label="Góp thêm mỗi tháng" value={monthly} onChange={setMonthly} />
        <NumField label="Lợi nhuận kỳ vọng" value={rate} onChange={setRate} suffix="%/năm" min={0} max={20} step={0.5} hint="Tiết kiệm ngân hàng thường khoảng 4–7%/năm tuỳ thời kỳ. Quỹ cổ phiếu dài hạn có thể cao hơn nhưng không đều và không được bảo đảm." />
        <NumField label="Thời gian" value={years} onChange={setYears} suffix="năm" min={1} max={40} />
        <NumField label="Lạm phát giả định" value={inflation} onChange={setInflation} suffix="%/năm" min={0} max={12} step={0.5} />
      </div>
      <div className="stack">
        <div className="card stack">
          <div>
            <div className="muted small">Sau {years} năm bạn có</div>
            <div className="hero-figure">{compactVnd(end.value)}</div>
            <div className="muted small">{vnd(end.value)}</div>
          </div>
          <div className="tiles">
            <Tile label="Tiền bạn bỏ vào" value={compactVnd(end.contributed)} />
            <Tile label="Tiền lãi sinh ra" value={compactVnd(interest)} note={`${pct(share, 0)} tài khoản là tiền lãi`} />
            <Tile label="Sức mua tính theo hôm nay" value={compactVnd(real)} note={`sau lạm phát ${pct(inflation)}/năm`} />
          </div>
          <LineChart
            series={[
              { name: 'Giá trị tài khoản', color: 'var(--s1)', values: series.map((p) => p.value), area: true },
              { name: 'Tiền bạn bỏ vào', color: 'var(--s2)', values: series.map((p) => p.contributed) },
            ]}
            xLabel={yearLabel}
            xTitle="Thời điểm"
            summary={`Giá trị tài khoản tăng từ ${compactVnd(principal)} lên ${compactVnd(end.value)} sau ${years} năm, trong khi tổng tiền bỏ vào là ${compactVnd(end.contributed)}.`}
          />
        </div>
        {rate > 0 && (
          <p className="small muted">
            Theo quy tắc 72, với {pct(rate)}/năm, tiền nhân đôi sau khoảng {dec(rule72(rate))} năm. Khoảng cách giữa hai
            đường chính là phần lãi kép tạo ra: càng về sau càng rộng.
          </p>
        )}
      </div>
    </div>
  )
}

export function LamPhat() {
  const [amount, setAmount] = useState(100_000_000)
  const [inflation, setInflation] = useState(4)
  const [years, setYears] = useState(10)
  const [saving, setSaving] = useState(5)

  const values = useMemo(
    () => Array.from({ length: years + 1 }, (_, y) => purchasingPower(amount, inflation, y)),
    [amount, inflation, years],
  )
  const left = values[years]
  const lost = amount > 0 ? (1 - left / amount) * 100 : 0
  const real = realRate(saving, inflation)

  return (
    <div className="tool-layout">
      <ResultBar label={`Sức mua còn lại sau ${years} năm`} value={compactVnd(left)} />
      <div className="card stack">
        <MoneyField label="Số tiền hôm nay" value={amount} onChange={setAmount} />
        <NumField label="Lạm phát trung bình" value={inflation} onChange={setInflation} suffix="%/năm" min={0} max={15} step={0.5} hint="Việt Nam những năm gần đây thường quanh mức 3–4,5%/năm." />
        <NumField label="Sau bao nhiêu năm" value={years} onChange={setYears} suffix="năm" min={1} max={40} />
        <NumField label="Lãi suất tiết kiệm của bạn" value={saving} onChange={setSaving} suffix="%/năm" min={0} max={15} step={0.5} />
      </div>
      <div className="stack">
        <div className="card stack">
          <div>
            <div className="muted small">
              Nếu để yên {compactVnd(amount)} tiền mặt, sau {years} năm nó chỉ còn mua được lượng hàng tương đương
            </div>
            <div className="hero-figure">{compactVnd(left)}</div>
            <div className="muted small">của hôm nay, tức mất {pct(lost, 0)} sức mua</div>
          </div>
          <div className="tiles">
            <Tile label={`Món đồ giá ${compactVnd(amount)} hôm nay`} value={compactVnd(futurePrice(amount, inflation, years))} note={`là giá sau ${years} năm`} />
            <Tile
              label="Lãi suất thực khi gửi tiết kiệm"
              value={pct(real, 2)}
              note={real > 0 ? 'Sức mua vẫn tăng' : real === 0 ? 'Vừa đủ giữ sức mua' : 'Sức mua đang giảm dù có lãi'}
            />
          </div>
          <LineChart
            series={[{ name: 'Sức mua còn lại', color: 'var(--s1)', values, area: true }]}
            xLabel={yearLabel}
            xTitle="Thời điểm"
            summary={`Sức mua của ${compactVnd(amount)} giảm dần còn ${compactVnd(left)} sau ${years} năm với lạm phát ${pct(inflation)} mỗi năm.`}
          />
        </div>
        <div className="row wrap">
          {real > 0 ? <Status tone="good">Lãi tiết kiệm đang thắng lạm phát</Status> : <Status tone="warn">Lãi tiết kiệm không thắng được lạm phát</Status>}
        </div>
      </div>
    </div>
  )
}

export function MucTieu() {
  const [target, setTarget] = useState(300_000_000)
  const [current, setCurrent] = useState(50_000_000)
  const [years, setYears] = useState(5)
  const [rate, setRate] = useState(5)

  const monthly = monthlyForGoal(target, current, rate, years)
  const series = useMemo(() => growthSeries(current, monthly, rate, years), [current, monthly, rate, years])
  const contributed = monthly * years * 12
  const fromInterest = Math.max(0, target - current - contributed)
  const noInterest = monthlyForGoal(target, current, 0, years)

  return (
    <div className="tool-layout">
      <ResultBar label="Mỗi tháng cần góp" value={monthly === 0 ? '0 ₫' : compactVnd(Math.ceil(monthly / 1000) * 1000)} />
      <div className="card stack">
        <MoneyField label="Số tiền mục tiêu" value={target} onChange={setTarget} />
        <MoneyField label="Hiện đã có" value={current} onChange={setCurrent} />
        <NumField label="Thời hạn" value={years} onChange={setYears} suffix="năm" min={1} max={30} />
        <NumField label="Lợi nhuận kỳ vọng" value={rate} onChange={setRate} suffix="%/năm" min={0} max={15} step={0.5} hint="Mục tiêu dưới 2 năm: dùng lãi tiết kiệm. Đừng giả định quá lạc quan." />
      </div>
      <div className="stack">
        <div className="card stack">
          <div>
            <div className="muted small">Mỗi tháng bạn cần góp</div>
            <div className="hero-figure">{monthly === 0 ? '0 ₫' : vnd(Math.ceil(monthly / 1000) * 1000)}</div>
            {monthly === 0 && <Status tone="good">Số tiền hiện có đã đủ để tự lớn tới mục tiêu</Status>}
          </div>
          <div className="tiles">
            <Tile label="Tổng tiền bạn tự góp" value={compactVnd(contributed)} />
            <Tile label="Tiền lãi góp sức" value={compactVnd(fromInterest)} />
            <Tile label="Nếu không có lãi" value={compactVnd(noInterest)} note="cần góp mỗi tháng" />
          </div>
          <LineChart
            series={[{ name: 'Số tiền tích luỹ', color: 'var(--s1)', values: series.map((p) => p.value), area: true }]}
            xLabel={yearLabel}
            xTitle="Thời điểm"
            reference={{ value: target, label: 'Mục tiêu' }}
            summary={`Số tiền tích luỹ tăng từ ${compactVnd(current)} tới mục tiêu ${compactVnd(target)} sau ${years} năm khi góp ${compactVnd(monthly)} mỗi tháng.`}
          />
        </div>
      </div>
    </div>
  )
}

export function TuDoTaiChinh() {
  const [expense, setExpense] = useState(20_000_000)
  const [assets, setAssets] = useState(200_000_000)
  const [monthly, setMonthly] = useState(8_000_000)
  const [rate, setRate] = useState(5)
  const [withdraw, setWithdraw] = useState(4)

  const goal = fireNumber(expense, withdraw)
  const months = monthsToTarget(assets, monthly, rate, goal)
  const reachable = Number.isFinite(months)
  const horizon = reachable ? Math.max(1, Math.ceil(months / 12)) : 40
  const series = useMemo(() => growthSeries(assets, monthly, rate, horizon), [assets, monthly, rate, horizon])
  const progress = goal > 0 ? Math.min(100, (assets / goal) * 100) : 0

  return (
    <div className="tool-layout">
      <ResultBar label={`Tới đích ${compactVnd(goal)} sau`} value={goal <= 0 ? '—' : reachable ? duration(months) : 'trên 100 năm'} />
      <div className="card stack">
        <MoneyField label="Chi tiêu mỗi tháng (giá hôm nay)" value={expense} onChange={setExpense} />
        <MoneyField label="Tài sản đầu tư hiện có" value={assets} onChange={setAssets} hint="Không tính nhà đang ở và quỹ khẩn cấp." />
        <MoneyField label="Đầu tư thêm mỗi tháng" value={monthly} onChange={setMonthly} />
        <NumField label="Lợi nhuận thực (đã trừ lạm phát)" value={rate} onChange={setRate} suffix="%/năm" min={0} max={10} step={0.5} hint="Ví dụ lợi nhuận 9% và lạm phát 4% thì lợi nhuận thực khoảng 5%." />
        <NumField label="Tỷ lệ rút mỗi năm" value={withdraw} onChange={setWithdraw} suffix="%" min={2.5} max={5} step={0.25} hint="4% là mốc kinh điển. 3–3,5% thận trọng hơn." />
      </div>
      <div className="stack">
        <div className="card stack">
          <div>
            <div className="muted small">Con số tự do tài chính của bạn</div>
            <div className="hero-figure">{compactVnd(goal)}</div>
            <div className="muted small">bằng {dec(100 / withdraw)} lần chi tiêu một năm, tính theo giá hôm nay</div>
          </div>
          <div className="tiles">
            <Tile label="Thời gian để tới đích" value={goal <= 0 ? '—' : reachable ? duration(months) : 'Trên 100 năm'} />
            <Tile label="Đã đi được" value={goal <= 0 ? '—' : pct(progress, 1)} note="của quãng đường" />
            <Tile label="Khi tới đích, mỗi tháng rút được" value={compactVnd(expense)} note="theo sức mua hôm nay" />
          </div>
          {!reachable && <Status tone="warn">Với mức góp hiện tại bạn chưa tới được đích. Thử tăng mức góp hoặc giảm chi tiêu.</Status>}
          <LineChart
            series={[{ name: 'Tài sản đầu tư', color: 'var(--s1)', values: series.map((p) => p.value), area: true }]}
            xLabel={yearLabel}
            xTitle="Thời điểm"
            reference={{ value: goal, label: 'Đích' }}
            summary={`Tài sản đầu tư tăng từ ${compactVnd(assets)} hướng tới đích ${compactVnd(goal)} ${reachable ? `sau khoảng ${duration(months)}` : 'nhưng chưa chạm tới trong 40 năm'}.`}
          />
        </div>
        <p className="small muted">
          Mọi con số ở đây tính theo sức mua hôm nay, vì đã dùng lợi nhuận thực. Quy tắc rút 4% dựa trên dữ liệu lịch sử thị trường Mỹ và
          chỉ là mốc tham khảo, không phải lời bảo đảm.
        </p>
      </div>
    </div>
  )
}
