import { Fragment, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { MoneyField, NumField, ProgressBar, ResultBar, SegBar, Segmented, Status, Tile, type Tone } from '../components/ui'
import { lessonById, lessonPath } from '../data'
import { loanAnnuity, loanEqualPrincipal, loanFlat, monthsToTarget } from '../lib/finance'
import { compactVnd, duration, pct, vnd } from '../lib/format'

// ---------- Chia ngân sách ----------

const presets = {
  '50-30-20': [
    { name: 'Thiết yếu', share: 50, color: 'var(--s1)', note: 'Nhà ở, ăn uống, điện nước, đi lại, học phí, trả nợ tối thiểu' },
    { name: 'Mong muốn', share: 30, color: 'var(--s2)', note: 'Ăn ngoài, mua sắm, du lịch, giải trí' },
    { name: 'Tương lai', share: 20, color: 'var(--s3)', note: 'Tiết kiệm, đầu tư, trả nợ nhanh hơn' },
  ],
  '6-lo': [
    { name: 'Thiết yếu', share: 55, color: 'var(--s1)', note: 'Chi phí sinh hoạt bắt buộc' },
    { name: 'Hưởng thụ', share: 10, color: 'var(--s2)', note: 'Tự thưởng cho bản thân, tiêu hết mỗi tháng' },
    { name: 'Giáo dục', share: 10, color: 'var(--s3)', note: 'Sách, khoá học, phát triển bản thân' },
    { name: 'Tiết kiệm dài hạn', share: 10, color: 'var(--s4)', dark: true, note: 'Các khoản lớn: mua xe, sửa nhà, cưới hỏi' },
    { name: 'Tự do tài chính', share: 10, color: 'var(--s5)', note: 'Chỉ để đầu tư, không tiêu' },
    { name: 'Cho đi', share: 5, color: 'var(--s6)', note: 'Biếu tặng, từ thiện' },
  ],
} as const

export function NganSach() {
  const [income, setIncome] = useState(20_000_000)
  const [preset, setPreset] = useState<keyof typeof presets>('50-30-20')
  const [essential, setEssential] = useState(0)
  const [wants, setWants] = useState(0)
  const parts = presets[preset]

  const actualSaving = income - essential - wants
  const hasActual = essential > 0 || wants > 0
  const rows =
    preset === '50-30-20' && hasActual && income > 0
      ? [
          { name: 'Thiết yếu', actual: essential, limit: income * 0.5, over: essential > income * 0.5 },
          { name: 'Mong muốn', actual: wants, limit: income * 0.3, over: wants > income * 0.3 },
        ]
      : []

  return (
    <div className="tool-layout">
      <div className="card stack">
        <MoneyField label="Thu nhập mỗi tháng (sau thuế)" value={income} onChange={setIncome} />
        <div className="field">
          <span className="field-label">Cách chia</span>
          <Segmented
            label="Cách chia ngân sách"
            value={preset}
            onChange={setPreset}
            options={[
              { value: '50-30-20', label: '50 / 30 / 20' },
              { value: '6-lo', label: '6 chiếc lọ' },
            ]}
          />
        </div>
        {preset === '50-30-20' && (
          <>
            <p className="small muted">Không bắt buộc: nhập chi tiêu thực tế để so với kế hoạch.</p>
            <MoneyField label="Thực chi cho thiết yếu" value={essential} onChange={setEssential} />
            <MoneyField label="Thực chi cho mong muốn" value={wants} onChange={setWants} />
          </>
        )}
      </div>
      <div className="stack">
        <div className="card stack">
          <h2>Kế hoạch cho {compactVnd(income)} mỗi tháng</h2>
          <SegBar
            label="Tỷ lệ chia ngân sách"
            parts={parts.map((p) => ({ name: p.name, value: p.share, color: p.color, darkText: 'dark' in p }))}
          />
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Nhóm</th>
                  <th className="num">Tỷ lệ</th>
                  <th className="num">Mỗi tháng</th>
                </tr>
              </thead>
              <tbody>
                {parts.map((p) => (
                  <Fragment key={p.name}>
                    <tr className="with-note">
                      <td>
                        <div className="row" style={{ gap: 8 }}>
                          <i className="swatch" style={{ background: p.color }} />
                          <b>{p.name}</b>
                        </div>
                      </td>
                      <td className="num">{p.share}%</td>
                      <td className="num">
                        <b>{compactVnd((income * p.share) / 100)}</b>
                      </td>
                    </tr>
                    <tr className="note-row">
                      <td colSpan={3} className="small muted">
                        {p.note}
                      </td>
                    </tr>
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        {rows.length > 0 && (
          <div className="card stack">
            <h2>Thực tế so với kế hoạch</h2>
            {rows.map((r) => (
              <div key={r.name} className="stack" style={{ gap: 6 }}>
                <div className="stack" style={{ gap: 4, alignItems: 'flex-start' }}>
                  <span>
                    <b>{r.name}</b>: {vnd(r.actual)} / {vnd(r.limit)}
                  </span>
                  {r.over ? <Status tone="warn">Vượt {compactVnd(r.actual - r.limit)}</Status> : <Status tone="good">Trong hạn mức</Status>}
                </div>
                <ProgressBar value={r.actual / r.limit} label={`${r.name} so với hạn mức`} tone={r.over ? 'warn' : undefined} />
              </div>
            ))}
            <div className="stack" style={{ gap: 4, alignItems: 'flex-start' }}>
              <span>
                <b>Còn lại cho tương lai</b>: {vnd(actualSaving)} ({pct((actualSaving / income) * 100, 0)})
              </span>
              {actualSaving >= income * 0.2 ? (
                <Status tone="good">Đạt mốc 20%</Status>
              ) : actualSaving > 0 ? (
                <Status tone="warn">Dưới mốc 20%</Status>
              ) : (
                <Status tone="bad">Đang tiêu hết hoặc vượt thu nhập</Status>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ---------- Quỹ khẩn cấp ----------

export function QuyKhanCap() {
  const [essential, setEssential] = useState(12_000_000)
  const [months, setMonths] = useState(6)
  const [have, setHave] = useState(10_000_000)
  const [saving, setSaving] = useState(3_000_000)

  const target = essential * months
  const missing = Math.max(0, target - have)
  const time = monthsToTarget(have, saving, 0, target)
  const covered = essential > 0 ? have / essential : 0

  return (
    <div className="tool-layout">
      <ResultBar label="Quỹ khẩn cấp mục tiêu" value={compactVnd(target)} />
      <div className="card stack">
        <MoneyField label="Chi tiêu thiết yếu mỗi tháng" value={essential} onChange={setEssential} hint="Nhà ở, ăn uống, điện nước, đi lại, học phí, trả nợ." />
        <div className="field">
          <span className="field-label">Muốn dự phòng bao nhiêu tháng</span>
          <Segmented
            label="Số tháng dự phòng"
            value={months}
            onChange={setMonths}
            options={[3, 6, 9, 12].map((m) => ({ value: m, label: `${m} tháng` }))}
          />
          <span className="hint">3 tháng nếu việc ổn định. 6 tháng nếu là trụ cột. 9–12 tháng nếu thu nhập thất thường.</span>
        </div>
        <MoneyField label="Quỹ hiện có" value={have} onChange={setHave} />
        <MoneyField label="Để dành thêm mỗi tháng" value={saving} onChange={setSaving} />
      </div>
      <div className="card stack">
        <div>
          <div className="muted small">Quỹ khẩn cấp mục tiêu</div>
          <div className="hero-figure">{compactVnd(target)}</div>
        </div>
        <div className="stack" style={{ gap: 6 }}>
          <div className="spread small">
            <span>Đã có {compactVnd(have)}</span>
            <span className="muted">{pct(target > 0 ? Math.min(100, (have / target) * 100) : 0, 0)}</span>
          </div>
          <ProgressBar value={target > 0 ? have / target : 0} label="Tiến độ quỹ khẩn cấp" />
        </div>
        <div className="tiles">
          <Tile label="Còn thiếu" value={compactVnd(missing)} />
          <Tile label="Thời gian để đủ" value={missing === 0 ? 'Đã đủ' : duration(time)} />
          <Tile label="Quỹ hiện tại trụ được" value={`${new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 1 }).format(covered)} tháng`} />
        </div>
        {missing === 0 ? (
          <Status tone="good">Quỹ đã đủ. Phần dư có thể chuyển sang đầu tư.</Status>
        ) : covered < 1 ? (
          <Status tone="bad">Chưa đủ một tháng chi tiêu. Ưu tiên việc này trước mọi khoản đầu tư.</Status>
        ) : (
          <Status tone="warn">Đang trên đường. Giữ nhịp để dành đều mỗi tháng.</Status>
        )}
        <p className="small muted">
          Để quỹ ở nơi an toàn và rút được ngay, ví dụ tài khoản tiết kiệm linh hoạt hoặc vài sổ kỳ hạn ngắn. Quỹ này không dùng để đầu tư.
        </p>
      </div>
    </div>
  )
}

// ---------- Khoản vay ----------

type Method = 'annuity' | 'equal' | 'flat'

export function KhoanVay() {
  const [amount, setAmount] = useState(500_000_000)
  const [rate, setRate] = useState(10)
  const [months, setMonths] = useState(60)
  const [method, setMethod] = useState<Method>('annuity')
  const [income, setIncome] = useState(0)

  const all = {
    annuity: loanAnnuity(amount, rate, months),
    equal: loanEqualPrincipal(amount, rate, months),
    flat: loanFlat(amount, rate, months),
  }
  const r = all[method]
  const flat = all.flat
  const ratio = income > 0 ? (r.firstPayment / income) * 100 : null
  const ratioTone: Tone = ratio === null ? 'good' : ratio <= 35 ? 'good' : ratio <= 40 ? 'warn' : 'bad'
  const names: Record<Method, string> = {
    annuity: 'Trả đều',
    equal: 'Gốc đều',
    flat: 'Lãi phẳng',
  }

  return (
    <div className="tool-layout">
      <ResultBar label={method === 'equal' ? 'Tháng đầu tiên trả' : 'Mỗi tháng trả'} value={compactVnd(r.firstPayment)} />
      <div className="card stack">
        <MoneyField label="Số tiền vay" value={amount} onChange={setAmount} />
        <NumField label="Lãi suất công bố" value={rate} onChange={setRate} suffix="%/năm" min={0} max={40} step={0.5} />
        <NumField label="Thời hạn vay" value={months} onChange={setMonths} suffix="tháng" min={1} max={360} />
        <div className="field">
          <span className="field-label">Cách tính lãi</span>
          <Segmented
            label="Cách tính lãi"
            value={method}
            onChange={setMethod}
            options={[
              { value: 'annuity', label: 'Trả đều' },
              { value: 'equal', label: 'Gốc đều' },
              { value: 'flat', label: 'Lãi phẳng' },
            ]}
          />
          <span className="hint">
            {method === 'annuity' && 'Mỗi tháng trả một số tiền bằng nhau. Lãi tính trên dư nợ còn lại.'}
            {method === 'equal' && 'Tiền gốc chia đều, lãi tính trên dư nợ còn lại nên số tiền trả giảm dần. Phổ biến khi vay mua nhà.'}
            {method === 'flat' && 'Lãi luôn tính trên số tiền vay ban đầu. Thường gặp ở vay tiêu dùng, trả góp.'}
          </span>
        </div>
        <MoneyField label="Thu nhập mỗi tháng (không bắt buộc)" value={income} onChange={setIncome} hint="Để xem khoản trả chiếm bao nhiêu phần thu nhập." />
      </div>
      <div className="stack">
        <div className="card stack">
          <div>
            <div className="muted small">{method === 'equal' ? 'Tháng đầu tiên bạn trả' : 'Mỗi tháng bạn trả'}</div>
            <div className="hero-figure">{vnd(r.firstPayment)}</div>
            {method === 'equal' && <div className="muted small">giảm dần còn {vnd(r.lastPayment)} ở tháng cuối</div>}
          </div>
          {ratio !== null && (
            <Status tone={ratioTone}>
              Chiếm {pct(ratio, 0)} thu nhập{ratioTone === 'good' ? ', trong ngưỡng an toàn' : ratioTone === 'warn' ? ', sát ngưỡng 35–40%' : ', vượt ngưỡng an toàn 40%'}
            </Status>
          )}
          <SegBar
            label="Tổng số tiền phải trả"
            parts={[
              { name: `Tiền gốc ${compactVnd(amount)}`, value: amount, color: 'var(--s1)' },
              { name: `Tiền lãi ${compactVnd(r.totalInterest)}`, value: r.totalInterest, color: 'var(--s2)' },
            ]}
          />
          <div className="tiles">
            <Tile label="Tổng tiền lãi" value={compactVnd(r.totalInterest)} />
            <Tile label="Tổng phải trả" value={compactVnd(r.totalPaid)} />
            {method === 'flat' && rate > 0 && <Tile label="Lãi suất thực tế" value={`${pct(flat.effectiveRatePct)}/năm`} note={`không phải ${pct(rate)} như công bố`} />}
          </div>
          {method === 'flat' && rate > 0 && (
            <Status tone="bad">Lãi phẳng {pct(rate)} tương đương {pct(flat.effectiveRatePct)}/năm theo dư nợ giảm dần</Status>
          )}
        </div>
        <div className="card stack">
          <h2>So sánh ba cách tính với cùng con số</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Cách tính</th>
                  <th className="num">Tháng đầu</th>
                  <th className="num">Tổng lãi</th>
                </tr>
              </thead>
              <tbody>
                {(Object.keys(all) as Method[]).map((k) => (
                  <tr key={k}>
                    <td>{k === method ? <b>{names[k]}</b> : names[k]}</td>
                    <td className="num">{compactVnd(all[k].firstPayment)}</td>
                    <td className="num">{compactVnd(all[k].totalInterest)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="small muted">Trước khi ký, hãy hỏi rõ lãi tính theo cách nào và tổng số tiền phải trả, gồm cả các loại phí.</p>
        </div>
      </div>
    </div>
  )
}

// ---------- Sức khoẻ tài chính ----------

interface Check {
  name: string
  value: string
  tone: Tone
  verdict: string
  advice: string
  lesson: string
}

export function SucKhoe() {
  const [income, setIncome] = useState(20_000_000)
  const [essential, setEssential] = useState(10_000_000)
  const [wants, setWants] = useState(5_000_000)
  const [debtPay, setDebtPay] = useState(2_000_000)
  const [cash, setCash] = useState(30_000_000)
  const [assets, setAssets] = useState(150_000_000)
  const [debts, setDebts] = useState(60_000_000)

  const flow = income - essential - wants - debtPay
  // Không có thu nhập mà vẫn chi hoặc trả nợ: coi như vượt mọi ngưỡng (hiển thị "—").
  const savingRate = income > 0 ? (flow / income) * 100 : flow < 0 ? -Infinity : 0
  const debtRatio = income > 0 ? (debtPay / income) * 100 : debtPay > 0 ? Infinity : 0
  const monthsCovered = essential + debtPay > 0 ? cash / (essential + debtPay) : 0
  const net = assets - debts
  const one = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 1 })

  const checks: Check[] = [
    {
      name: 'Tỷ lệ tiết kiệm',
      value: pct(savingRate, 0),
      tone: savingRate >= 20 ? 'good' : savingRate >= 10 ? 'warn' : 'bad',
      verdict: savingRate >= 20 ? 'Tốt' : savingRate >= 10 ? 'Tạm ổn' : savingRate >= 0 ? 'Thấp' : 'Đang chi vượt thu',
      advice:
        savingRate >= 20
          ? `Mỗi tháng bạn dư ${compactVnd(flow)}. Hãy chắc rằng khoản này được chuyển đi tự động.`
          : flow < 0
            ? `Mỗi tháng bạn đang thiếu ${compactVnd(-flow)}. Việc đầu tiên là đưa chi tiêu về dưới mức thu nhập.`
            : `Mỗi tháng bạn dư ${compactVnd(flow)}. Mốc nên hướng tới là 20% thu nhập, tức ${compactVnd(income * 0.2)}.`,
      lesson: 'tra-cho-minh-truoc',
    },
    {
      name: 'Gánh nặng trả nợ',
      value: pct(debtRatio, 0),
      tone: debtRatio <= 35 ? 'good' : debtRatio <= 40 ? 'warn' : 'bad',
      verdict: debtRatio === 0 ? 'Không có nợ phải trả' : debtRatio <= 35 ? 'Trong ngưỡng an toàn' : debtRatio <= 40 ? 'Sát ngưỡng' : 'Quá sức',
      advice:
        debtRatio <= 35
          ? 'Tiền trả nợ hằng tháng nên giữ dưới 35–40% thu nhập. Bạn đang ở vùng an toàn.'
          : 'Tiền trả nợ đang chiếm phần lớn thu nhập. Ưu tiên trả khoản lãi cao nhất và tránh vay thêm.',
      lesson: 'no-tot-no-xau',
    },
    {
      name: 'Quỹ khẩn cấp',
      value: `${one.format(monthsCovered)} tháng`,
      tone: monthsCovered >= 3 ? 'good' : monthsCovered >= 1 ? 'warn' : 'bad',
      verdict: monthsCovered >= 6 ? 'Vững vàng' : monthsCovered >= 3 ? 'Đủ mức tối thiểu' : monthsCovered >= 1 ? 'Còn mỏng' : 'Gần như chưa có',
      advice:
        monthsCovered >= 3
          ? 'Tiền mặt sẵn có đủ cho bạn trụ vài tháng nếu mất thu nhập.'
          : `Mục tiêu tối thiểu là 3 tháng chi tiêu thiết yếu và trả nợ, tức ${compactVnd((essential + debtPay) * 3)}.`,
      lesson: 'quy-khan-cap',
    },
    {
      name: 'Tài sản ròng',
      value: compactVnd(net),
      tone: net > 0 ? 'good' : net === 0 ? 'warn' : 'bad',
      verdict: net > 0 ? 'Dương' : net === 0 ? 'Bằng 0' : 'Âm',
      advice:
        net > 0
          ? 'Bạn có nhiều hơn nợ. Hãy ghi lại con số này và so sánh sau mỗi 6 tháng.'
          : 'Nợ đang lớn hơn tài sản. Điều này thường gặp khi mới đi làm; quan trọng là con số tăng dần theo thời gian.',
      lesson: 'gia-tri-rong',
    },
  ]

  return (
    <div className="tool-layout">
      <ResultBar label="Dòng tiền mỗi tháng" value={`${flow < 0 ? '−' : '+'}${compactVnd(Math.abs(flow))}`} />
      <div className="card stack">
        <h3>Mỗi tháng</h3>
        <MoneyField label="Thu nhập sau thuế" value={income} onChange={setIncome} />
        <MoneyField label="Chi tiêu thiết yếu" value={essential} onChange={setEssential} hint="Không gồm tiền trả nợ (nhập riêng ở ô dưới)." />
        <MoneyField label="Chi tiêu mong muốn" value={wants} onChange={setWants} />
        <MoneyField label="Tiền trả nợ" value={debtPay} onChange={setDebtPay} />
        <h3 style={{ marginTop: 8 }}>Hiện có</h3>
        <MoneyField label="Tiền mặt, tiết kiệm rút được ngay" value={cash} onChange={setCash} />
        <MoneyField label="Tổng tài sản" value={assets} onChange={setAssets} hint="Tiền, khoản đầu tư, nhà xe theo giá bán được." />
        <MoneyField label="Tổng nợ" value={debts} onChange={setDebts} />
      </div>
      <div className="stack">
        <div className="card stack">
          <div>
            <div className="muted small">Dòng tiền mỗi tháng</div>
            <div className="hero-figure" style={{ color: flow < 0 ? 'var(--bad)' : undefined }}>
              {flow < 0 ? '−' : '+'}
              {vnd(Math.abs(flow))}
            </div>
          </div>
          <SegBar
            label="Thu nhập đi đâu"
            parts={[
              { name: 'Thiết yếu', value: essential, color: 'var(--s1)' },
              { name: 'Mong muốn', value: wants, color: 'var(--s2)' },
              { name: 'Trả nợ', value: debtPay, color: 'var(--s5)' },
              { name: 'Còn dư', value: Math.max(0, flow), color: 'var(--s3)' },
            ]}
          />
        </div>
        {checks.map((c) => {
          const ref = lessonById[c.lesson]
          return (
            <div key={c.name} className="card stack" style={{ gap: 10 }}>
              <div className="spread">
                <div>
                  <div className="muted small">{c.name}</div>
                  <div className="tile-value">{c.value}</div>
                </div>
                <Status tone={c.tone}>{c.verdict}</Status>
              </div>
              <p className="small">{c.advice}</p>
              <Link to={lessonPath(ref)} className="row small" style={{ gap: 4, color: 'var(--brand-ink)', fontWeight: 600 }}>
                Bài học: {ref.lesson.title} <ArrowRight size={14} aria-hidden />
              </Link>
            </div>
          )
        })}
        <p className="small muted">Các con số bạn nhập chỉ nằm trên thiết bị này và không được gửi đi đâu.</p>
      </div>
    </div>
  )
}
