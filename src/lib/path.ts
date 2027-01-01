import type { Profile } from './store'

// Lộ trình gợi ý: sắp lại thứ tự các chương theo ba câu trả lời lúc mới dùng app.
// Nguyên tắc: nền móng (nợ, dòng tiền) đi trước, rồi tới điều người học muốn, cuối cùng là phần còn lại.

const GOAL_PATH: Record<Profile['goal'], string[]> = {
  spend: ['dong-tien', 'quan-ly-tien', 'tam-ly'],
  invest: ['dau-tu', 'tam-ly', 'bat-tay-dau-tu'],
  business: ['khoi-nghiep', 'dong-tien'],
  economy: ['kinh-te'],
}

/** Những chương được ưu tiên cho hồ sơ này, theo thứ tự nên học. */
export function priorityModules(profile: Profile): string[] {
  const first: string[] = []
  if (profile.debt) first.push('quan-ly-tien', 'dong-tien')
  else if (profile.money !== 'saving') first.push('dong-tien', 'quan-ly-tien')
  return [...new Set([...first, ...GOAL_PATH[profile.goal]])]
}

/** Thứ tự đầy đủ các chương: phần ưu tiên trước, phần còn lại giữ thứ tự gốc. */
export function moduleOrder(profile: Profile | null, defaultIds: string[]): string[] {
  if (!profile) return defaultIds
  const first = priorityModules(profile).filter((id) => defaultIds.includes(id))
  return [...first, ...defaultIds.filter((id) => !first.includes(id))]
}

/** Một câu giải thích vì sao lộ trình bắt đầu từ chương này. */
export function pathReason(profile: Profile): string {
  if (profile.debt) return 'Bạn đang có nợ lãi cao, nên bắt đầu từ cách xử lý nợ và lập ngân sách. Đó là khoản "lợi nhuận" chắc chắn nhất.'
  if (profile.money === 'short') return 'Tiền đang hết trước cuối tháng, nên bắt đầu từ việc nhìn rõ dòng tiền vào ra.'
  if (profile.money === 'unclear') return 'Bạn chưa rõ tiền đi đâu, nên bắt đầu từ dòng tiền: đo được thì mới quản được.'
  switch (profile.goal) {
    case 'invest':
      return 'Nền móng của bạn đã ổn, nên đi thẳng vào đầu tư: hiểu các kênh, tránh bẫy tâm lý, rồi thực hành.'
    case 'business':
      return 'Bạn đã để dành được và muốn kinh doanh, nên bắt đầu từ cách thử ý tưởng và tính điểm hoà vốn.'
    case 'spend':
      return 'Bạn muốn kiểm soát chi tiêu, nên bắt đầu từ dòng tiền và ngân sách.'
    default:
      return 'Bạn muốn hiểu bức tranh chung, nên bắt đầu từ cách nền kinh tế vận hành.'
  }
}
