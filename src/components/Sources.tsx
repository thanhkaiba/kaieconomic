import { BookOpen, Database, FileText } from 'lucide-react'
import type { Source } from '../data/sources'

const icons = { book: BookOpen, paper: FileText, data: Database }

export function SourceItem({ s }: { s: Source }) {
  const Icon = icons[s.kind]
  return (
    <div className="source-item">
      <Icon size={16} aria-hidden />
      <div>
        <div>
          {s.author}
          {s.year ? ` (${s.year})` : ''}. <cite>{s.title}</cite>
          {s.viTitle ? ` — bản tiếng Việt: ${s.viTitle}` : ''}.
        </div>
        <div className="muted">
          {s.note}{' '}
          {s.url && (
            <a href={s.url} target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>
              {s.url.replace('https://www.', '')}
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
