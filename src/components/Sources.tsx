import { BookOpen, Database, FileText } from 'lucide-react'
import type { Source } from '../data/sources'
import type { Photo } from '../data/photos'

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

/** Dòng ghi công cho ảnh tư liệu: tác giả, giấy phép, đường dẫn tới trang gốc. */
export function PhotoCredit({ p }: { p: Photo }) {
  return (
    <span className="photo-credit">
      Ảnh: {p.credit},{' '}
      {p.licenseUrl ? (
        <a href={p.licenseUrl} target="_blank" rel="noreferrer">
          {p.license}
        </a>
      ) : (
        p.license
      )}
      , qua{' '}
      <a href={p.sourceUrl} target="_blank" rel="noreferrer">
        Wikimedia Commons
      </a>
      .
    </span>
  )
}
