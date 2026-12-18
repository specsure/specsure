import { useT } from '../i18n/react'
import { Glyph } from './Glyph'

/** The right end of a group's row: its one place by file and line, or how many places, and the fold's mark. */
export function Where({
  count,
  files,
  sites,
}: {
  count: number
  files: number
  sites: Array<{ file: string; line: number }>
}) {
  const l = useT().lookup.code
  const one = count === 1 ? sites[0] : undefined
  return (
    <span className="row__acc">
      {one ? (
        <code className="acc-text lookup__where" title={`${one.file}:${one.line}`}>
          {one.file.split('/').slice(-2).join('/')}:{one.line}
        </code>
      ) : (
        <span className="acc-text">{l.places(count, files)}</span>
      )}
      <Glyph name="chevron" className="lookup__chevron" />
    </span>
  )
}
