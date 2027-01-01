import { Calculator, Flag, Scale, HeartPulse, Landmark, PieChart, Sprout, Target, TrendingDown, Umbrella, type LucideIcon } from 'lucide-react'
import type { ToolId } from '../data/types'

export interface ToolMeta {
  id: ToolId
  title: string
  desc: string
  icon: LucideIcon
}

export const tools: ToolMeta[] = [
  { id: 'suc-khoe-tai-chinh', title: 'Kiểm tra sức khoẻ tài chính', desc: 'Nhập vài con số, xem 4 chỉ số quan trọng nhất của bạn.', icon: HeartPulse },
  { id: 'ngan-sach', title: 'Chia ngân sách', desc: 'Chia thu nhập theo 50/30/20 hoặc 6 chiếc lọ.', icon: PieChart },
  { id: 'quy-khan-cap', title: 'Quỹ khẩn cấp', desc: 'Cần bao nhiêu và bao lâu thì đủ.', icon: Umbrella },
  { id: 'khoan-vay', title: 'Tính khoản vay', desc: 'Trả mỗi tháng bao nhiêu, tổng lãi bao nhiêu, lãi phẳng đắt thế nào.', icon: Landmark },
  { id: 'lai-kep', title: 'Lãi kép', desc: 'Góp đều mỗi tháng, sau N năm thành bao nhiêu.', icon: Sprout },
  { id: 'lam-phat', title: 'Lạm phát và sức mua', desc: 'Tiền của bạn còn mua được bao nhiêu sau vài năm.', icon: TrendingDown },
  { id: 'muc-tieu', title: 'Mục tiêu tiết kiệm', desc: 'Muốn có X sau N năm thì mỗi tháng cần góp bao nhiêu.', icon: Target },
  { id: 'hoa-von', title: 'Điểm hoà vốn', desc: 'Bán bao nhiêu thì hết lỗ, và bao lâu thu hồi vốn.', icon: Scale },
  { id: 'tu-do-tai-chinh', title: 'Tự do tài chính', desc: 'Con số cần có và bao lâu nữa bạn chạm tới.', icon: Flag },
]

export const toolById = Object.fromEntries(tools.map((t) => [t.id, t])) as Record<ToolId, ToolMeta>

export { Calculator }
