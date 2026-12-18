import type { Change, Finding } from '@dsgraph/core'
import { colorSize } from '@dsgraph/report'
import { type ReactNode, useState } from 'react'
import { useT } from '../i18n/react'
import type { CodeReport } from '../lib/types'
import { ChangeIcon, changeSubtitle } from './ChangeList'
import { Glyph, type GlyphName } from './Glyph'
import { Where } from './Where'

const asVar = (id: string) => (id.includes('.') ? id : `var(--${id})`)
/** Token names in a sentence do not break at their hyphens. */
const nb = (name: string) => name.replace(/-/g, '‑')
/** Groups a section shows, and places a group lists: beyond that the page gets slow and nobody reads on. */
const LIMIT = 200
const SITES = 50
const SIZE_INDEX = { invisible: 0, barely: 1, noticeable: 2, clear: 3, different: 4 } as const

interface Site {
  key: string
  file: string
  line: number
  body: ReactNode
}

/** One cause and the places it reaches: a changed token, a value written by hand, a variable to update. */
interface Group {
  key: string
  icon: ReactNode
  title: ReactNode
  subtitle?: { text: ReactNode; prose?: boolean } | undefined
  sites: Site[]
  /** Unfolded from the start: what breaks is read at once. */
  open?: boolean
}

const mark = (name: GlyphName, tone = 'neutral') => (
  <span className={`icon icon--${tone}`} aria-hidden="true">
    <Glyph name={name} />
  </span>
)

/** Rows of causes, each folding out into its places by file and line: the same rows as the list of changes. */
function Groups({
  groups,
  more,
  all,
}: {
  groups: Group[]
  more: (n: number) => string
  /** Every group unfolded or folded at once; null leaves each as it starts. */
  all: boolean | null
}) {
  return (
    <ul className="lookup__groups">
      {groups.slice(0, LIMIT).map((g) => {
        const sites = [...g.sites].sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line)
        return (
          <li key={g.key}>
            <details open={all ?? g.open}>
              <summary className="row">
                {g.icon}
                <span className="row__title">{g.title}</span>
                {g.subtitle && (
                  <span className={`row__subtitle${g.subtitle.prose ? ' row__subtitle--text' : ''}`}>
                    {g.subtitle.text}
                  </span>
                )}
                <Where count={sites.length} files={new Set(sites.map((s) => s.file)).size} sites={sites} />
              </summary>
              <ul className="lookup__sites">
                {sites.slice(0, SITES).map((s) => (
                  <li key={s.key}>
                    <code className="muted">
                      {s.file}:{s.line}
                    </code>{' '}
                    {s.body}
                  </li>
                ))}
                {sites.length > SITES && <li className="muted">{more(sites.length - SITES)}</li>}
              </ul>
            </details>
          </li>
        )
      })}
      {groups.length > LIMIT && <li className="code-report__more">{more(groups.length - LIMIT)}</li>}
    </ul>
  )
}

/**
 * The project's code against the comparison, most urgent first: what breaks after the update, what
 * looks different, how much is on tokens, values written by hand with their replacement, variables
 * to update. Each section is a list of causes, a changed token or a value, with its places inside.
 */
export function CodeReportView({
  report,
  id,
  changes,
  controls = true,
}: {
  report: CodeReport
  label: string
  id?: string
  /** The comparison's changes by id, to show each cause as the list above shows it. */
  changes?: Map<string, { change: Change; type: string | null }>
  /** The button that unfolds every group; off where the window is a picture built with the site. */
  controls?: boolean
}) {
  const t = useT()
  const y = t.yourCode
  const [all, setAll] = useState<boolean | null>(null)
  const pct = report.coverage.share === null ? null : Math.round(report.coverage.share * 100)

  // What the comparison does to the code: one group per changed token. A place several changes reach stands
  // under the first of them, the most severe, and names the others, so the counts stay counts of places.
  const taken = new Map<string, string[]>()
  const breaks: Group[] = []
  const looks: Group[] = []
  for (const ci of report.impact.changes) {
    const sites: Site[] = []
    for (const s of ci.sites) {
      const written = s.text ?? `var(${s.name})`
      const key = `${s.file}:${s.line}:${s.column}:${written}`
      const also = taken.get(key)
      if (also) {
        also.push(ci.target)
        continue
      }
      const others: string[] = []
      taken.set(key, others)
      sites.push({
        key,
        file: s.file,
        line: s.line,
        body: (
          <>
            <code className={`code-figure__was${ci.effect === 'breaks' ? ' code-figure__was--broken' : ''}`}>
              {written}
            </code>
            {/* What breaks is written under its old name: there is no other token in between to name. */}
            <SiteNote
              via={ci.effect === 'breaks' || s.token === ci.target ? undefined : s.token}
              also={others}
            />
          </>
        ),
      })
    }
    if (!sites.length) continue
    const known = changes?.get(ci.change)
    const c = known?.change
    const broken = ci.effect === 'breaks'
    const renamed = ci.kind === 'token.renamed'
    const group: Group = {
      key: ci.change,
      icon: c ? (
        <ChangeIcon c={c} />
      ) : broken ? (
        mark(renamed ? 'arrow' : 'minus', renamed ? 'warning' : 'danger')
      ) : (
        mark('differs')
      ),
      title:
        c?.kind === 'token.renamed' ? (
          <>
            <span className="muted">{c.from} → </span>
            {ci.target}
          </>
        ) : (
          ci.target
        ),
      subtitle: broken
        ? { text: renamed ? y.renamedTo(nb(ci.target)) : y.tokenRemoved, prose: true }
        : c && known
          ? changeSubtitle(c, known.type, t)
          : // Without the comparison at hand (a figure built with the site) the heading says it all.
            undefined,
      sites,
      open: broken,
    }
    if (broken) breaks.push(group)
    else looks.push(group)
  }
  const placesOf = (groups: Group[]) => groups.reduce((n, g) => n + g.sites.length, 0)

  // Values written by hand: one group per value and the token for it.
  const handBy = new Map<string, Group>()
  for (const f of report.findings.filter((x: Finding) => x.rule.startsWith('style/'))) {
    const e = f.evidence as {
      source?: string
      value: string
      property: string
      token: string
      replacement: string
      exact: boolean
      deltaE?: number
      distance?: number
    }
    const key = `${e.value}→${e.token}`
    let group = handBy.get(key)
    if (!group) {
      const off = e.exact
        ? ''
        : typeof e.deltaE === 'number'
          ? y.closestBy(t.change.deltaShort[SIZE_INDEX[colorSize(e.deltaE)]] ?? '')
          : typeof e.distance === 'number'
            ? y.closestBy(y.pxOff(e.distance))
            : y.closest
      group = {
        key,
        icon:
          f.rule === 'style/hardcoded-color' ? (
            <span className="icon icon--swatch" aria-hidden="true">
              <span style={{ background: e.value }} />
            </span>
          ) : (
            mark(e.exact ? 'swap' : 'approx', e.exact ? 'neutral' : 'warning')
          ),
        title: (
          <>
            <span className="muted">{e.value} → </span>
            {e.token}
          </>
        ),
        subtitle: off ? { text: off, prose: true } : undefined,
        sites: [],
      }
      handBy.set(key, group)
    }
    group.sites.push({
      key: f.id,
      file: f.loc?.file ?? '',
      line: f.loc?.line ?? 0,
      body: (
        <>
          <code className="code-figure__was">{e.source ?? `${e.property}: ${e.value}`}</code>
          <span className="code-figure__arrow" aria-hidden="true">
            {' → '}
          </span>
          <code className="code-figure__use">{e.source ? e.replacement : asVar(e.token)}</code>
        </>
      ),
    })
  }
  const hand = [...handBy.values()]

  // Variables that are not tokens of this version, or are deprecated: one group per name.
  const usageBy = new Map<string, Group>()
  for (const f of report.findings.filter((x) => x.rule.startsWith('usage/'))) {
    const e = f.evidence as { name?: string; replacement?: string }
    const name = e.name ?? f.nodes[0] ?? ''
    const key = `${f.rule}${name}`
    let group = usageBy.get(key)
    if (!group) {
      const deprecated = f.rule === 'usage/deprecated'
      group = {
        key,
        icon: mark(deprecated ? 'alert' : 'question', deprecated ? 'warning' : 'danger'),
        title: name,
        subtitle: { text: deprecated ? y.deprecated(e.replacement) : y.unknown, prose: true },
        sites: [],
      }
      usageBy.set(key, group)
    }
    group.sites.push({
      key: f.id,
      file: f.loc?.file ?? '',
      line: f.loc?.line ?? 0,
      body: <code className="code-figure__was">{name}</code>,
    })
  }
  const usage = [...usageBy.values()]

  // The button that unfolds everything heads the column of fold marks: it stands at the right end of the first
  // section's heading, and looks like the right end of a row.
  const first = breaks.length ? 'breaks' : looks.length ? 'looks' : hand.length ? 'hand' : 'usage'
  const toggle = controls && breaks.length + looks.length + hand.length + usage.length > 1 && (
    <button
      type="button"
      className={`unfold-all${all ? ' is-open' : ''}`}
      aria-pressed={!!all}
      onClick={() => setAll(!all)}
    >
      {all ? y.collapseAll : y.expandAll}
      <Glyph name="chevron" className="lookup__chevron" />
    </button>
  )
  const heading = (section: typeof first, title: string, groups: Group[], tone = '') => (
    <div className="code-report__top">
      <h4 className={`code-report__heading${tone ? ` code-report__heading--${tone}` : ''}`}>
        {title}
        <span className="count">{placesOf(groups)}</span>
      </h4>
      {section === first && toggle}
    </div>
  )

  return (
    <section className="window code-report" aria-label={y.title} id={id}>
      <header className="code-report__head">
        <div className="code-report__name">
          <h3 className="code-report__title">{y.title}</h3>
          <span className="code-report__source">
            {[report.label, report.limited ? y.limited(report.files, report.limited) : y.read(report.files)]
              .filter(Boolean)
              .join(' · ')}
          </span>
        </div>
        {pct !== null && (
          <div className="code-report__coverage">
            <span className="code-figure__label">{y.onTokens}</span>
            <span className="code-report__pct">{pct}%</span>
            <span className="code-figure__bar code-report__bar" aria-hidden="true">
              <span style={{ width: `${pct}%` }} />
            </span>
            <span className="code-report__split">
              {y.split(report.coverage.fromTokens, report.coverage.byHand)}
            </span>
          </div>
        )}
      </header>

      {breaks.length > 0 && (
        <section className="code-report__section">
          {heading('breaks', y.breaksTitle, breaks, 'breaks')}
          <Groups groups={breaks} more={y.more} all={all} />
        </section>
      )}

      {looks.length > 0 && (
        <section className="code-report__section">
          {heading('looks', y.looksTitle, looks)}
          <Groups groups={looks} more={y.more} all={all} />
        </section>
      )}

      {hand.length > 0 && (
        <section className="code-report__section">
          {heading('hand', y.handTitle, hand)}
          <p className="code-report__lead">{y.handLead}</p>
          <Groups groups={hand} more={y.more} all={all} />
        </section>
      )}

      {usage.length > 0 && (
        <section className="code-report__section">
          {heading('usage', y.usageTitle, usage, 'warn')}
          <Groups groups={usage} more={y.more} all={all} />
        </section>
      )}

      {breaks.length === 0 && hand.length === 0 && usage.length === 0 && (
        <p className="code-report__clean">{y.clean}</p>
      )}
    </section>
  )
}

/** Beside a place: the token the code reads when it is not the changed one, and other changes that reach it. */
function SiteNote({ via, also }: { via: string | undefined; also: string[] }) {
  const y = useT().yourCode
  const parts = [via ? y.through(nb(via)) : '', also.length ? y.also(also.map(nb)) : ''].filter(Boolean)
  return parts.length ? <span className="code-figure__note"> {parts.join('; ')}</span> : null
}
