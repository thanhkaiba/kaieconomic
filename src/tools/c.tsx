import { useMemo, useState } from 'react'
import { LineChart } from '../components/LineChart'
import { MoneyField, NumField, ResultBar, Status, Tile } from '../components/ui'
import { breakEven } from '../lib/finance'
import { compactVnd, dec, duration, num, pct } from '../lib/format'

// ---------- Điểm hoà vốn ----------

export function HoaVon() {
  const [price, setPrice] = useState(30_000)
  const [variable, setVariable] = useState(11_000)
  const [fixed, setFixed] = useState(45_000_000)
  const [perDay, setPerDay] = useState(100)
  const [days, setDays] = useState(30)
  const [invest, setInvest] = useState(300_000_000)

  const r = breakEven(price, variable, fixed, perDay * days)
  const bePerDay = r.units / days
  const payback = r.profit > 0 ? invest / r.profit : Infinity
  const possible = Number.isFinite(r.units)

  // Trục ngang: số bán mỗi ngày, từ 0 tới quá điểm hoà vốn (hoặc mức dự kiến) một đoạn.
  const chart = useMemo(() => {
    const top = Math.max(perDay, possible ? bePerDay : 0, 10) * 1.5
    const step = Math.max(1, Math.ceil(top / 20))
    const xs = Array.from({ length: 21 }, (_, i) => i * step)
    return {
      step,
      revenue: xs.map((x) => x * days * price),
      cost: xs.map((x) => fixed + x * days * variable),
    }
  }, [price, variable, fixed, perDay, days, possible, bePerDay])

  const headline = possible ? `${num(Math.ceil(bePerDay))} đơn vị/ngày` : 'Không thể hoà vốn'

  return (
    <div className="tool-layout">
      <ResultBar label="Hoà vốn khi bán" value={headline} />
      <div className="card stack">
        <MoneyField label="Giá bán mỗi đơn vị" value={price} onChange={setPrice} />
        <MoneyField
          label="Chi phí biến đổi mỗi đơn vị"
          value={variable}
          onChange={setVariable}
          hint="Nguyên liệu, bao bì, phí sàn, phí giao hàng: những khoản chỉ phát sinh khi bán thêm một món."
        />
        <MoneyField
          label="Chi phí cố định mỗi tháng"
          value={fixed}
          onChange={setFixed}
          hint="Mặt bằng, lương nhân viên, điện nước, và cả lương của chính bạn."
        />
        <NumField label="Dự kiến bán mỗi ngày" value={perDay} onChange={setPerDay} suffix="đơn vị" min={0} max={500} />
        <NumField label="Số ngày bán mỗi tháng" value={days} onChange={setDays} suffix="ngày" min={1} max={31} />
        <MoneyField label="Vốn bỏ ra ban đầu" value={invest} onChange={setInvest} hint="Sửa sang, máy móc, tiền cọc. Dùng để tính thời gian thu hồi vốn." />
      </div>
      <div className="stack">
        <div className="card stack">
          <div>
            <div className="muted small">Hoà vốn khi bán</div>
            <div className="hero-figure">{headline}</div>
            {possible && (
              <div className="muted small">
                tức {num(Math.ceil(r.units))} đơn vị mỗi tháng, doanh thu khoảng {compactVnd(r.revenue)}
              </div>
            )}
          </div>
          <div className="tiles">
            <Tile label="Lãi gộp mỗi đơn vị" value={compactVnd(r.margin)} note={price > 0 ? `${pct(r.marginPct, 0)} giá bán` : undefined} />
            <Tile
              label={r.profit >= 0 ? 'Lãi mỗi tháng ở mức dự kiến' : 'Lỗ mỗi tháng ở mức dự kiến'}
              value={compactVnd(Math.abs(r.profit))}
              note={`khi bán ${num(perDay)} đơn vị/ngày`}
            />
            <Tile label="Thời gian thu hồi vốn" value={Number.isFinite(payback) ? duration(Math.ceil(payback)) : 'Chưa thể'} />
            <Tile
              label="Khoảng an toàn"
              value={r.profit > 0 ? pct(r.safetyPct, 0) : '0%'}
              note="doanh số có thể giảm chừng này trước khi lỗ"
            />
          </div>
          {!possible ? (
            <Status tone="bad">Mỗi đơn vị bán ra đang lỗ hoặc không để lại đồng nào. Bán càng nhiều càng lỗ: cần tăng giá hoặc giảm chi phí biến đổi.</Status>
          ) : r.profit < 0 ? (
            <Status tone="warn">
              Mức dự kiến còn thiếu {num(Math.ceil(bePerDay - perDay))} đơn vị mỗi ngày mới hoà vốn.
            </Status>
          ) : (
            <Status tone="good">Mức dự kiến đã vượt điểm hoà vốn {dec(bePerDay > 0 ? perDay / bePerDay : 0, 1)} lần.</Status>
          )}
          {possible && (
            <LineChart
              series={[
                { name: 'Doanh thu', color: 'var(--s1)', values: chart.revenue },
                { name: 'Tổng chi phí', color: 'var(--s2)', values: chart.cost },
              ]}
              xLabel={(i) => `${num(i * chart.step)}/ngày`}
              xTitle="Số bán mỗi ngày"
              summary={`Doanh thu và tổng chi phí mỗi tháng theo số đơn vị bán mỗi ngày. Hai đường gặp nhau ở khoảng ${num(Math.ceil(bePerDay))} đơn vị mỗi ngày.`}
            />
          )}
        </div>
        <p className="small muted">
          Bên trái điểm giao nhau là vùng lỗ, bên phải là vùng lãi. Con số mặc định là ví dụ quán cà phê trong bài học. Phép tính chưa gồm thuế
          và lãi vay.
        </p>
      </div>
    </div>
  )
}
