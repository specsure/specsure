/** Small drawn marks of one weight, for the squares before rows and for folds: 12 px box, 1.5 px round stroke. */
const PATHS = {
  plus: 'M6 2.5v7M2.5 6h7',
  minus: 'M2.5 6h7',
  arrow: 'M2.5 6h7M6.5 3l3 3-3 3',
  differs: 'M2.5 4.5h7M2.5 7.5h7M7.5 2.5l-3 7',
  lines: 'M2.5 3.5h7M2.5 6h7M2.5 8.5h7',
  type: 'M3 3h6M6 3v6.5',
  none: 'M6 2.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7M8.75 3.25l-5.5 5.5',
  alert: 'M6 2.5v4.25M6 9.25v.01',
  retarget: 'M3 2.75v2.5a2 2 0 0 0 2 2h4.25M7.5 5.5l2 1.75-2 1.75',
  cross: 'M3.25 3.25l5.5 5.5M8.75 3.25l-5.5 5.5',
  info: 'M6 5.75v3.75M6 3v.01',
  chevron: 'M4.5 3 7.5 6l-3 3',
  check: 'M2.75 6.25 5 8.5l4.25-5',
  approx: 'M2.5 4.75c1.2-1 2.3-1 3.5 0s2.3 1 3.5 0M2.5 7.75c1.2-1 2.3-1 3.5 0s2.3 1 3.5 0',
  swap: 'M2.5 4h7M7.75 2.25 9.5 4 7.75 5.75M9.5 8h-7M4.25 6.25 2.5 8l1.75 1.75',
  question: 'M4.25 4.5a1.75 1.75 0 1 1 2.6 1.53c-.5.3-.85.7-.85 1.22M6 9.5v.01',
  measure: 'M2.5 3.5v5M9.5 3.5v5M2.5 6h7',
  clock: 'M6 2.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7M6 4.25V6l1.25.75',
  layers: 'M2.75 2.75h4.5v4.5h-4.5zM5 9.25h4.25V5',
  dash: 'M4 6h4',
} as const

export type GlyphName = keyof typeof PATHS

export function Glyph({ name, className }: { name: GlyphName; className?: string }) {
  return (
    <svg className={className} width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
      <path
        d={PATHS[name]}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
