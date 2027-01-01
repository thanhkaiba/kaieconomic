export type ToolId =
  | 'lai-kep'
  | 'ngan-sach'
  | 'quy-khan-cap'
  | 'lam-phat'
  | 'khoan-vay'
  | 'muc-tieu'
  | 'tu-do-tai-chinh'
  | 'suc-khoe-tai-chinh'
  | 'hoa-von'

/** Một khối nội dung trong bài học. Trong text, **chữ** sẽ được in đậm. */
export type Block =
  | { t: 'p'; text: string }
  | { t: 'h'; text: string }
  | { t: 'list'; items: string[] }
  | { t: 'example'; title: string; text: string }
  | { t: 'tip'; text: string }
  | { t: 'warn'; text: string }
  | { t: 'table'; head: string[]; rows: string[][] }

export interface Question {
  q: string
  options: string[]
  /** Vị trí đáp án đúng trong `options` */
  answer: number
  explain: string
}

export interface Lesson {
  id: string
  title: string
  minutes: number
  summary: string
  blocks: Block[]
  takeaways: string[]
  quiz: Question[]
  /** Công cụ liên quan để thực hành ngay sau bài */
  tool?: ToolId
}

export type ModuleIcon = 'globe' | 'flow' | 'wallet' | 'chart' | 'brain' | 'flag' | 'steps' | 'rocket'

export interface Module {
  id: string
  title: string
  tagline: string
  icon: ModuleIcon
  lessons: Lesson[]
}

export interface Term {
  term: string
  def: string
}
