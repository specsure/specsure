import type { Change, Level } from '@dsgraph/core'
import type { ChangeGroup, ColorDirection } from '@dsgraph/report'
import { count, type Forms, type Lang, num, plural } from './index'

/**
 * Interface text in English and Russian. The Russian is written for Russian-speaking designers
 * and developers, not translated word for word: it keeps the terms they use (токены, тема,
 * semver), agrees words with numbers and uses Russian typography (« », —, non-breaking spaces).
 * Engine messages (check findings, the Markdown report) stay in English, like a CLI's output.
 */

type KindLabels = Record<Change['kind'], string>
type LevelText = Record<Level, string>
type GroupText = Record<ChangeGroup, string>
type DirectionText = Record<ColorDirection, string>

const en = {
  lang: 'en' as Lang,
  langName: 'English',
  switchTo: 'Русский',
  switchLabel: 'Читать по-русски',

  site: {
    nav: {
      qa: 'Design QA',
      diff: 'Token Diff',
      fix: 'Token Fix',
      guide: 'Guide',
      mcp: 'MCP',
      cli: 'CLI',
      about: 'About',
    },
    guide: {
      aria: 'Guide',
      pages: {
        start: 'Overview',
        qa: 'Design QA',
        diff: 'Token Diff',
        fix: 'Token Fix',
        figma: 'Figma plugin',
      },
      onPage: 'On this page',
      prev: 'Previous',
      next: 'Next',
    },
    footer: 'Specsure, MIT license',
    source: 'Source',
    about: {
      label: 'About Specsure',
      close: 'Close',
      lead: 'Tools for design systems. Token Diff shows what changed between two versions of your tokens, what breaks and which version to release.',
      points: [
        'Compares two versions of design tokens: DTCG, token JSON and CSS custom properties',
        'Shows what breaks, theme by theme, and suggests the semver bump',
        'Reads npm packages, GitHub repositories or your own files',
        'Exports Markdown for changelogs and pull requests, and an image to share',
        'Runs entirely in your browser: no sign-up, nothing is uploaded',
        'Figma plugin: variables and styles as DTCG tokens, with modes and a resolver',
        'Open source under MIT; the engine is published as dsgraph',
      ],
      guide: 'Read the guide',
      github: 'Source on GitHub',
      madeBy: 'Made by',
      owners: 'Package and design-system names belong to their owners. Specsure is not affiliated with them.',
    },
  },

  home: {
    title: 'Specsure · tools for design systems',
    description:
      'Open-source tools for design systems: Token Diff shows what a token release changes and breaks. No account, no server.',
    h1: 'Know what your design system release breaks',
    lead: 'Open-source tools for design systems. No account and no server: they run in your browser, your CI or your terminal.',
    tools: {
      diff: 'Two versions of design tokens: what changed in each theme, what breaks, which version to ship',
      fix: 'Which token to use instead of a color or a size, for a background, text or a border, and what to replace in your code',
      action:
        'A report on every pull request: what a token change breaks in your code, and a failed check when it does',
      mcp: 'Coding agents use your tokens instead of hard-coded values and check the code they write: Tailwind, JSX, CSS',
      engine: 'The open engine behind it: DTCG 2025.10, snapshots, diff, rules',
      actionTitle: 'GitHub Action',
      mcpTitle: 'MCP server',
      goDiff: 'Open Token Diff',
      goFix: 'Open Token Fix',
      goAction: 'View in Marketplace',
      goMcp: 'Set up the server',
    },
    promo: {
      tag: 'New release',
      name: 'Design QA',
      title: 'Spot the drift.',
      offset: 'offset',
      tracking: 'tracking',
      /** Text, the mockup's words, text, the page's words, text: the two are set in the colors of the headline's two prints. */
      lead: [
        'Design QA lays your ',
        'Figma frame',
        ' over the ',
        'live page',
        ' and lists every place the build drifted: spacing, type, color, size.',
      ],
      check: 'Check a build',
      example: 'See an example',
    },
    formatsTitle: 'Reads your tokens as they are',
    formatsLead:
      'Whatever wrote them, tokens become one graph, so the comparison and the checks work the same for every source. No conversion step and no config for the usual layouts.',
    formats: {
      modes: [
        'Themes and modes found on their own',
        'Every theme is compared separately: dark can break while light stays the same',
        'Resolver sets · theme files · $extensions.mode',
      ],
      math: [
        'Math and color modifiers calculated',
        'Change the base value and every token built on it shows up',
        'Token JSON with expressions',
      ],
      refs: [
        'References followed to the end',
        'A change deep in an alias chain is reported with its cause',
        'Token JSON with value and type',
      ],
      color: [
        'Colors compared by how they look',
        'ΔE in OKLab, any color space; changes no one can see are a patch',
        'DTCG 2025.10',
      ],
      css: [
        'CSS read as tokens',
        'Custom properties become tokens; selectors become themes',
        'CSS custom properties',
      ],
      remote: [
        'Any version, nothing uploaded',
        'Published packages and branches are fetched by your browser',
        'npm · GitHub · files',
      ],
    },
    formatsNote:
      'Reads DTCG 2025.10, older token JSON with value and type, Figma variables exported to JSON and CSS custom properties.',
    liveTitle: 'A release, compared right here',
    liveLead:
      'Not a screenshot: two versions of a small token file, compared by dsgraph in your browser as this page loaded.',
    liveOpen: 'Open it in Token Diff →',
    codeTitle: 'Your code stays on the design system',
    codeLead:
      'For designers who build in code, on their own or with an agent. dsgraph reads CSS, JSX and TSX, Tailwind classes, Vue and Svelte: how much of it comes from tokens, which values are written by hand and what to write instead, and what the next version of the design system will break.',
    codeOpen: 'Try it on your project in Token Diff →',
    codeCaption:
      'Four components of a small app on the example’s tokens, checked by dsgraph when this site was built. The same report comes from dsgraph check --code, the MCP server and the GitHub Action.',
    code: {
      onTokens: 'On tokens',
      split: (fromTokens: number, byHand: number) =>
        `${num('en', fromTokens)} from tokens · ${num('en', byHand)} written by hand`,
      handTitle: 'Written by hand',
      closest: 'closest',
      breaksTitle: 'Breaks in the next version',
      removed: 'token removed',
      renamed: (to: string) => `renamed to ${to}`,
    },
  },

  diffPage: {
    title: 'Token Diff · Specsure',
    description:
      'Compare two versions of design tokens: what changed, what breaks and which semver bump it needs, and what the change does to your code: CSS, JSX and TSX, Tailwind, Vue, Svelte. Runs in your browser.',
    lead: 'Compare two versions of design tokens: what was removed, renamed or changed in each theme, and the semver bump it needs. Add your app to see what the change breaks in its code, JSX, Vue or CSS. Everything is read in your browser and never uploaded.',
    how: 'How it works',
  },

  inputs: {
    before: 'Before',
    after: 'After',
    sourceAria: 'Source',
    kinds: { npm: 'npm', github: 'GitHub', files: 'Files' },
    pkgAria: 'Package',
    pkgPlaceholder: 'Package name, e.g. @scope/tokens',
    versionAria: 'Version',
    versionPlaceholder: 'version',
    latest: 'latest',
    repoAria: 'Repository and folder',
    refAria: 'Branch, tag or commit',
    token: 'Token',
    tokenSet: 'Token ✓',
    tokenTitle: 'Token for private repositories',
    tokenAria: 'GitHub token',
    tokenPlaceholder: 'GitHub token with read access, for private repositories',
    tokenNote: 'Kept in this tab only: never saved, never put into links.',
    drop: 'Drop token files, a folder or a .zip here',
    filesButton: 'Files',
    folderButton: 'Folder',
    clear: 'Clear',
    clearAria: 'Clear files',
    andMore: (first: string, n: number) => `${first} and ${n} more`,
    tokens: (n: number) => count('en', n, { one: 'token', other: 'tokens' }),
    files: (n: number) => count('en', n, { one: 'file', other: 'files' }),
    filesLabel: 'Files',
    filesAria: 'Token files',
    filesPlaceholder: 'Token files. Auto: DTCG, token JSON or CSS',
    filesTitle: 'Globs, comma-separated, e.g. dist/tokens.css or tokens/**/*.json',
    example: 'Try an example',
    swap: 'Swap',
    compare: 'Compare',
    /** The compared pair on the folded form: "17 and 18 tokens". */
    pair: (base: number, head: number) =>
      `${num('en', base)} and ${count('en', head, { one: 'token', other: 'tokens' })}`,
    edit: 'Change',
    collapse: 'Collapse',
    progress: {
      start: 'Starting…',
      reading: 'Reading tokens…',
      comparing: 'Comparing…',
      code: 'Reading your code…',
    },
    failed: 'The comparison failed',
    privateHint: 'If the repository is private, add a GitHub token.',
    reloadHint: 'The site was updated while this page was open. Reload the page to check your code.',
    loadHint: 'Part of the tool didn’t load. Check your connection and reload the page.',
    shareTooBig: 'These files are too large for a link. Share the Markdown or the changeset JSON instead.',
  },

  yourCode: {
    title: 'Your code',
    groupTokens: 'Design system',
    groupProduct: 'Your product · optional',
    kinds: { files: 'Folder', github: 'GitHub' },
    drop: 'Drop the folder or the .zip of an app that uses these tokens',
    formats: 'CSS, SCSS, Sass, JSX, TSX, Tailwind, Vue, Svelte, Astro, HTML',
    limited: (read: number, total: number) =>
      `${num('en', read)} of ${count('en', total, { one: 'file', other: 'files' })} of code read`,
    folder: 'Choose',
    clear: 'Clear',
    clearAria: 'Remove your code',
    note: 'Read in this tab: never uploaded and never put into links.',
    read: (n: number) => `${count('en', n, { one: 'file', other: 'files' })} of code`,
    summary: (breaks: number, looks: number, files: number) =>
      breaks + looks === 0
        ? 'Nothing in your code uses the changed tokens.'
        : `In your code: ${[
            breaks
              ? `${count('en', breaks, { one: 'place', other: 'places' })} ${breaks === 1 ? 'breaks' : 'break'}`
              : '',
            looks
              ? `${count('en', looks, { one: 'place', other: 'places' })} ${looks === 1 ? 'looks' : 'look'} different`
              : '',
          ]
            .filter(Boolean)
            .join(', ')} (${count('en', files, { one: 'file', other: 'files' })}).`,
    rowTitle: (n: number) => `Used in ${count('en', n, { one: 'place', other: 'places' })} of your code`,
    inCodeShort: (n: number) => `${num('en', n)} in code`,
    inCode: (n: number, breaks: boolean) =>
      `${breaks ? 'Breaks' : 'Changes'} in your code: ${count('en', n, { one: 'place', other: 'places' })}`,
    more: (n: number) => `and ${num('en', n)} more`,
    against: (label: string) => `Checked against ${label}, the version this code uses now.`,
    onTokens: 'On tokens',
    split: (fromTokens: number, byHand: number) =>
      `${num('en', fromTokens)} from tokens · ${num('en', byHand)} written by hand`,
    handTitle: 'Written by hand',
    closest: 'closest',
    usageTitle: 'Variables to update',
    deprecated: (replacement?: string) => (replacement ? `deprecated, use ${replacement}` : 'deprecated'),
    unknown: 'not a token in this version',
    skipped: (n: number) => `${count('en', n, { one: 'file', other: 'files' })} could not be read`,
    clean: 'Nothing written by hand and no outdated variables.',
    breaksTitle: 'Breaks after the update',
    looksTitle: 'Looks different after the update',
    tokenRemoved: 'token removed',
    renamedTo: (to: string) => `renamed, use ${to}`,
    through: (via: string) => `through ${via}`,
    expandAll: 'Expand all',
    collapseAll: 'Collapse all',
    also: (tokens: string[]) => `${tokens.join(', ')} changed too`,
    changed: (token: string, via?: string) => (via ? `${token} changed, through ${via}` : `${token} changed`),
    handLead:
      'Values written by hand do not follow the design system when it changes. Replace them with tokens.',
    line: (n: number) => `line ${num('en', n)}`,
    closestBy: (diff: string) => `closest, ${diff}`,
    pxOff: (px: number) => `${num('en', px)}px off`,
  },

  levels: { major: 'Breaking', minor: 'Minor', patch: 'Patch', none: 'No impact' } as LevelText,
  /** Sections of the change list: what a change means for people who use the tokens. */
  groups: {
    breaks: 'Breaks',
    looks: 'Looks different',
    added: 'New',
    deprecated: 'Deprecated',
    other: 'Other changes',
    quiet: 'Hard to notice',
  } as GroupText,
  /** The level of one change, as a value in its details. */
  level: { major: 'Breaking', minor: 'Minor', patch: 'Patch', none: 'No impact' } as LevelText,

  verdict: {
    noChanges: 'No changes',
    noImpact: 'No impact on consumers',
    release: {
      major: 'Breaking release',
      minor: 'Minor release',
      patch: 'Patch release',
      none: 'No impact on consumers',
    } as LevelText,
    counts: {
      removed: (n: number) => `${num('en', n)} removed`,
      renamed: (n: number) => `${num('en', n)} renamed`,
      changed: (n: number) => `${num('en', n)} changed`,
      added: (n: number) => `${num('en', n)} added`,
      deprecated: (n: number) => `${num('en', n)} deprecated`,
      propagated: (n: number) => `${num('en', n)} more through references`,
      other: (n: number) => `${num('en', n)} other`,
      unseen: (n: number) => `${num('en', n)} nobody sees`,
    },
    reason: {
      major: (n: number, kinds: string[]) => {
        const words: Record<string, string> = {
          'token.removed': 'removed',
          'token.renamed': 'renamed',
          'token.type-changed': 'changed type',
          'token.missing-in-context': 'missing in a theme',
          'modifier.removed': 'a theme removed',
          'context.removed': 'a theme removed',
        }
        const what =
          [...new Set(kinds.map((k) => words[k]).filter(Boolean))].join(' or ') || 'changed in a breaking way'
        return `${count('en', n, { one: 'token', other: 'tokens' })} ${n === 1 ? 'was' : 'were'} ${what}: code and designs that use ${n === 1 ? 'it' : 'them'} stop working until they are updated.`
      },
      minor:
        'Values changed or tokens were added. Nothing that uses the tokens breaks, but people will see the difference.',
      patch: 'Only changes that are hard to notice: tiny color or size shifts, references, descriptions.',
      none: 'Only notation or metadata changed: nobody using the tokens sees a difference.',
      same: 'The two versions hold the same tokens with the same values.',
    },
    published: {
      lower: (published: Level, needed: Level) =>
        `Published as a ${bumpEn[published]} version, but the token changes need a ${bumpEn[needed]} one.`,
      higher: (published: Level, needed: Level) =>
        `Published as a ${bumpEn[published]} version; the token changes alone need ${needed === 'none' ? 'no new version' : `a ${bumpEn[needed]} one`}. Other changes in the package may explain the rest.`,
      same: (published: Level) =>
        `Published as a ${bumpEn[published]} version, which matches the token changes.`,
    },
  },

  results: {
    searchPlaceholder: 'Filter by token name',
    searchAria: 'Filter changes',
    every: (axis: string) => `Every ${axis}`,
    impactAria: 'What changed',
    anyImpact: 'Any change',
    typeAria: 'Type',
    anyType: 'Any type',
    same: 'Both versions resolve to the same tokens in every context.',
    noMatch: 'Nothing matches these filters.',
    listAria: 'Changes',
    showQuiet: (n: number) =>
      `Show ${num('en', n)} changes that are hard to notice: tiny shifts, notation, metadata`,
    status: (n: number, ms: number, partial: boolean) =>
      `${count('en', n, { one: 'change', other: 'changes' })} · ${num('en', ms)} ms${partial ? ' · some context combinations were skipped' : ''}`,
    copied: 'Markdown copied',
    linkCopied: 'Link copied',
    copyMarkdown: 'Copy Markdown',
    markdownNote: '',
    actions: 'Actions',
    card: 'Share result',
    copyLink: 'Copy link',
    downloadMarkdown: 'Download Markdown',
    downloadJson: 'Download changeset JSON',
  },

  change: {
    kinds: {
      'token.added': 'Added',
      'token.removed': 'Removed',
      'token.renamed': 'Renamed',
      'token.value-changed': 'Value changed',
      'token.notation-changed': 'Notation changed',
      'token.alias-retargeted': 'Alias retargeted',
      'token.type-changed': 'Type changed',
      'token.contexts-changed': 'Contexts changed',
      'token.missing-in-context': 'Missing in context',
      'token.deprecated': 'Deprecated',
      'token.undeprecated': 'No longer deprecated',
      'token.description-changed': 'Description changed',
      'token.extensions-changed': 'Extensions changed',
      'group.extends-changed': '$extends changed',
      'context.added': 'Context added',
      'context.removed': 'Context removed',
      'modifier.added': 'Modifier added',
      'modifier.removed': 'Modifier removed',
    } as KindLabels,
    maybe: 'maybe',
    renamed: 'renamed',
    renamedSure: (pct: number) => `renamed, ${pct}% sure`,
    alsoChanges: (n: number) =>
      `Also changes ${count('en', n, { one: 'token', other: 'tokens' })} that use it`,
    before: 'Before',
    after: 'After',
    sample: 'Handgloves 0123',
    meta: {
      change: 'Change',
      impact: 'Impact',
      type: 'Type',
      applies: 'Applies in',
      oldName: 'Old name',
      howWeKnow: 'How we know',
      guessed: (pct: number) => `Same value, similar name (${pct}% sure)`,
      certain: 'Declared or the same token id',
      possibly: 'Possibly renamed to',
      difference: 'Difference',
      useInstead: 'Use instead',
      reason: 'Reason',
      note: 'Note',
    },
    note: (note: string) => note,
    graphTitle: 'In the graph',
    graphHint: 'Above: where the token takes its value from. Below: tokens that use it.',
    through: (n: number) => `Changes ${count('en', n, { one: 'token', other: 'tokens' })} through references`,
    appliesEverywhere: (axes: string[]) =>
      axes.length === 1 ? `every ${axes[0]}` : axes.length ? 'every combination' : 'everywhere',
    meaning: {
      removed: 'Gone from the new version: code and designs that use it stop working.',
      removedMaybe:
        'Gone from the new version. It may have been renamed to one of the tokens below; check before you update.',
      renamedGuess:
        'Same value under a new name, matched by name and value. Everything that uses the old name has to switch.',
      renamed: 'Same token under a new name. Everything that uses the old name has to switch.',
      added: 'New in this version. Nothing breaks.',
      valueSmall: 'The value moved so little that people are unlikely to notice.',
      value: 'Everything that uses this token will look different after the update.',
      retargeted:
        'Now points to another token, with the same resulting value. Nothing looks different today, but it will follow the new token from now on.',
      type: 'The kind of value changed (for example, from a size to a number). Code that reads it may break.',
      missing: 'Missing in this theme, so the theme falls back or breaks.',
      contexts: 'Now differs between themes (or stopped differing). Check it in each theme.',
      deprecated: 'Marked as deprecated: it still works, but will go away. Switch to the replacement.',
      undeprecated: 'No longer deprecated.',
      notation: 'Written differently, same value. Nobody sees a difference.',
      description: 'Only the description changed.',
      extensions: 'Only tool metadata changed. Nobody sees a difference.',
    },
    delta: [
      'invisible',
      'barely visible side by side',
      'noticeable side by side',
      'clearly visible',
      'a different color',
    ],
    /** Short size words for a row: lighter · noticeable. */
    deltaShort: ['invisible', 'barely visible', 'noticeable', 'clearly visible', 'very different'],
    direction: {
      lighter: 'lighter',
      darker: 'darker',
      'more-saturated': 'more saturated',
      'less-saturated': 'less saturated',
      hue: 'another hue',
      alpha: 'another opacity',
    } as DirectionText,
    viaRefs: (n: number) => `+${num('en', n)} via references`,
  },

  graph: {
    from: 'Takes its value from',
    usedBy: 'Used by',
    more: (n: number) => `+${num('en', n)} more`,
    open: 'open this change',
  },

  checks: {
    on: 'Checks on',
    errors: (n: number) => count('en', n, { one: 'error', other: 'errors' }),
    warnings: (n: number) => count('en', n, { one: 'warning', other: 'warnings' }),
    info: (n: number) => `${num('en', n)} info`,
    andMore: (n: number) => `and ${num('en', n)} more`,
    /** Plain-language titles; English shows the engine's own message instead. */
    titles: {} as Record<string, string>,
    help: {
      'tokens/non-json':
        'These files are JSON5 or JSONC: comments, unquoted keys or trailing commas. dsgraph reads them; the DTCG format and some tools expect plain JSON. Nothing to fix for the comparison.',
      'dtcg/legacy-syntax':
        'Written in an older style (a color or size as text). Most tools read it; the DTCG 2025.10 format asks for objects.',
      'dtcg/invalid-unit':
        'A unit other than px or rem. Fine for CSS, but other platforms may not understand it.',
      'dtcg/typography-missing-field':
        'A text style without one of its parts; tools fill it in with their own default.',
      'dtcg/unknown-type':
        'A type the DTCG format does not define. Tools that do not know it skip the token.',
      'dtcg/invalid-shadow': 'A shadow with a part the format does not define.',
      'dtcg/shadow-missing-spread': 'A shadow without spread; read as 0.',
      'dtcg/unknown-reference': 'Points to a token that does not exist. The value cannot be worked out.',
      'dtcg/alias-cycle': 'Tokens point to each other in a loop, so none of them has a value.',
      'palette/duplicate-stops': 'Two steps of a color ramp are the same color, so one of them adds nothing.',
      'palette/non-monotonic':
        'A color ramp gets lighter where it should get darker (or the other way round).',
      'color/out-of-gamut': 'A color outside what most screens show; it will be clipped.',
      'color/hex-mismatch': 'The hex fallback does not match the color itself.',
      'context/empty-value':
        'A token is set in one theme or mode and empty in another (0 or nothing). Usually a mode added later whose values were never filled in.',
      'context/literal-value':
        'In every theme or mode but one, the token takes its value from another token; in that one it is written by hand and will not follow changes.',
      'description/value-mismatch':
        'The description states a number (a size, 16/25, a tracking %) that the value no longer has. One of them is out of date.',
      'typography/unlinked-field':
        'Most text styles take this part from a token; this one writes it by hand, so it will not follow when the token changes.',
      'token/deprecated-reference': 'Uses a deprecated token.',
      'naming/normalized-collision': 'Two names differ only in case or separators and will collide in code.',
      'a11y/contrast-matrix': 'Text and background pairs below the contrast you asked for.',
      'layer/alias-depth': 'A long chain of references, which is hard to follow.',
      'layer/allowed-sources': 'A token points into a layer it should not use.',
      'layer/crossing':
        'A reference against the layers read from the system: a component straight from the palette, or a lower layer from a higher one.',
    } as Record<string, string>,
  },

  card: {
    title: 'Share result',
    close: 'Close',
    copy: 'Copy image',
    download: 'Download PNG',
    copied: 'Copied',
    cannotCopy: 'This browser cannot copy images; download it instead',
    size: '1200 × 630, sized for LinkedIn and link previews',
    badge: { major: 'MAJOR', minor: 'MINOR', patch: 'PATCH', none: 'NO IMPACT' } as LevelText,
    noChanges: 'NO CHANGES',
    colors: 'Changed colors, before and after',
    designTokens: 'Design tokens',
    before: 'before',
    after: 'after',
    counts: {
      removed: (n: number) => plural('en', n, { one: 'removed', other: 'removed' }),
      renamed: (n: number) => plural('en', n, { one: 'renamed', other: 'renamed' }),
      changed: (n: number) => plural('en', n, { one: 'changed', other: 'changed' }),
      added: (n: number) => plural('en', n, { one: 'added', other: 'added' }),
      deprecated: (n: number) => plural('en', n, { one: 'deprecated', other: 'deprecated' }),
    },
  },

  figure: { running: 'Running dsgraph…', compare: 'Compare', theme: 'theme', again: 'Start again' },

  diffNext: {
    title: 'Next: fix the code for this version',
    text: (label: string, code: boolean) =>
      `Open ${label} in Token Fix: what to use for what in it, ${code ? 'and your code checked against it' : 'and your code checked against it once you add it'}, value by value.`,
    open: 'Open in Token Fix →',
  },

  fixPage: {
    title: 'Token Fix · Specsure',
    description:
      'Which token of your design system to use in place of a color or a size from a mockup. The same color often belongs to a text token, a background token and a border token; Token Fix picks the one made for that spot.',
    lead: 'Tells you which token of your design system to use in place of a color or a size from a mockup. The same color often belongs to a text token, a background token and a border token; Token Fix picks the one made for that spot. Add your app, and it finds the values written by hand in its code and what to replace them with. Everything is read in your browser and never uploaded.',
    how: 'Connect a coding agent',
    guide: 'How it works',
  },

  lookup: {
    source: 'Tokens',
    open: 'Open',
    progress: 'Reading tokens…',
    failed: 'Could not read the tokens',
    searchPlaceholder: 'Name, value or code: accent, #0969da, background: #fff',
    searchAria: 'Find a token by name or value',
    clearSearch: 'Clear the search',
    find: 'Search',
    every: (axis: string) => `Default ${axis}`,
    anyType: 'Any type',
    typeAria: 'Type',
    propertyAria: 'What the value is for',
    properties: {
      '': 'Any use',
      color: 'Text',
      background: 'Background',
      'border-color': 'Border',
      'box-shadow': 'Shadow',
    },
    stateAria: 'State',
    states: {
      '': 'No state',
      hover: 'Hover',
      focus: 'Focus',
      active: 'Pressed',
      disabled: 'Disabled',
      selected: 'Selected',
    },
    types: {
      color: 'Colors',
      dimension: 'Sizes',
      fontFamily: 'Font families',
      fontWeight: 'Font weights',
      duration: 'Durations',
      cubicBezier: 'Easing',
      number: 'Numbers',
      shadow: 'Shadows',
      typography: 'Typography',
      border: 'Borders',
      gradient: 'Gradients',
      transition: 'Transitions',
      strokeStyle: 'Stroke styles',
      'css-expression': 'CSS expressions',
      untyped: 'Untyped',
    } as Record<string, string>,
    summary: (tokens: number, files: number) =>
      `${count('en', tokens, { one: 'token', other: 'tokens' })} · ${count('en', files, { one: 'file', other: 'files' })}`,
    layers: (values: number, aliases: number) =>
      `${num('en', values)} hold values, ${num('en', aliases)} take them from other tokens`,
    modes: (name: string, contexts: string[]) => `${name}: ${contexts.join(', ')}`,
    noModes: 'One theme',
    errors: (n: number) => `${count('en', n, { one: 'file', other: 'files' })} with errors`,
    forValue: (value: string, property?: string) =>
      property ? `Tokens for ${value} in ${property}` : `Tokens for ${value}`,
    exact: 'exact',
    near: 'Close values',
    purpose: { component: 'component', palette: 'palette' },
    pxOff: (n: number, unit = '') => `${num('en', n)}${unit} off`,
    noneOfType: 'No tokens of this type.',
    byName: 'By name',
    noMatch: 'No tokens match.',
    showAll: (n: number) => `Show all ${num('en', n)}`,
    status: (shown: number, ms: number) =>
      `${count('en', shown, { one: 'token', other: 'tokens' })} · read in ${num('en', ms)} ms`,
    copyLink: 'Copy link',
    linkCopied: 'Link copied',
    shareTooBig: 'These files are too large for a link.',
    example: 'Try an example',
    overview: {
      tabsAria: 'What to show',
      tab: 'Overview',
      all: (n: number) => `All tokens ${num('en', n)}`,
      trapsTitle: 'Where it is easy to take the wrong token',
      trapsLead: (n: number) =>
        `In this system, ${count('en', n, { one: 'color is', other: 'colors are' })} held by tokens for different uses. A value copied from a mockup does not say which one is meant; the search picks it by use.`,
      held: (n: number) => `in ${count('en', n, { one: 'token', other: 'tokens' })}`,
      for: { text: 'for text', background: 'for a background', border: 'for a border' },
      forState: {
        hover: 'on hover',
        focus: 'on focus',
        active: 'when pressed',
        disabled: 'when disabled',
        selected: 'when selected',
      } as Record<string, string>,
      improveTitle: 'What to fix in the system',
      improveLead: (n: number) =>
        `${count('en', n, { one: 'thing', other: 'things' })} the checks found in the tokens themselves. Click a token to open it.`,
      usesTitle: 'What to use for what',
      usesLead:
        'The tokens this design system made for each use. The ones most of the system is built on come first.',
      uses: { text: 'Text', background: 'Backgrounds', border: 'Borders', shadow: 'Shadows' },
      space: 'Spacing steps',
      radius: 'Radius steps',
      scalesTitle: 'Spacing and radius scales',
      between: (m: number, a: number, b: number) =>
        `A value between two steps is outside the system: instead of ${num('en', m)}px, take ${num('en', a)}px or ${num('en', b)}px.`,
      betweenPlain: 'A value between two steps is outside the system: take the nearest step.',
      more: (n: number) => `and ${num('en', n)} more`,
      layersTitle: 'How the system is layered',
      layersLead: {
        name: 'The layers as the system names them: its groups, collections and files.',
        references:
          'Nothing in the files names the layers, so they are read from references and the shape of names. A guess: check it against how the team sees the system.',
        mixed:
          'Some layers are named in the system (groups, collections, files); the rest are read from references and names, a guess.',
      },
      layersSingle:
        'One level: raw values only, with no semantic layer above them. Code takes the palette directly.',
      layer: {
        palette: 'Palette',
        semantic: 'Semantic',
        component: 'Components',
        value: 'Standalone values',
      },
      layerHelp: {
        palette: 'Raw values the other tokens take theirs from.',
        semantic: 'What a value is for. Themes switch this layer.',
        component: "One component's values, taken from the semantic layer.",
        value:
          'A value of their own that nothing references: code uses them directly, like spacing steps and shadows.',
      },
      crossing: {
        'skips-semantic': 'Components that skip the semantic layer',
        upward: 'References upwards',
      },
      crossingHelp: {
        'skips-semantic':
          'They take a value straight from the palette. Change what a purpose means (the accent background, say) and these components will not follow.',
        upward:
          'A lower layer takes its value from a higher one: the palette from a semantic token, a semantic token from a component. The layers depend on each other the wrong way round.',
      },
    },
    code: {
      tab: 'Your code',
      lead: 'Add the folder of an app built on this design system, or its GitHub repository. The code is read in this tab and never uploaded.',
      check: 'Check the code',
      progress: 'Reading the code…',
      failed: 'Could not read the code',
      onTokens: 'On tokens',
      split: (fromTokens: number, byHand: number) =>
        `${num('en', fromTokens)} from tokens · ${num('en', byHand)} written by hand`,
      colors: (a: number, b: number) => `Colors: ${num('en', a)} from tokens, ${num('en', b)} by hand`,
      sizes: (a: number, b: number) => `Sizes: ${num('en', a)} from tokens, ${num('en', b)} by hand`,
      read: (n: number) => `${count('en', n, { one: 'file', other: 'files' })} read`,
      places: (n: number, files: number) =>
        `${count('en', n, { one: 'place', other: 'places' })} in ${count('en', files, { one: 'file', other: 'files' })}`,
      replaceTitle: 'Replace with tokens',
      replaceLead:
        'Values written by hand that the system has a token for. The token is chosen for the property, state and component where each value is written.',
      missingTitle: 'Tokens the system is missing',
      missingLead:
        'Values written by hand with no exact token. Used in many places, they are candidates for new tokens; used once, take the closest one.',
      closest: (how: string) => `closest (${how}):`,
      nearest: 'closest',
      belongs: (group: string) => `a new token would go in ${group}`,
      suggest: "By the system's own scale, a new token",
      suggestBetween: (a: string, b: string) => `between ${a} and ${b}`,
      suggestNote: 'A suggestion for the design system team, not a token to write in code.',
      copyProposal: 'Copy the proposal',
      proposalCopied: 'Proposal copied',
      proposal: (name: string, value: string, scale: string, a: string, b: string, places?: string) =>
        `Proposal for the design system: a new token ${name} = ${value}.${places ? ` The product writes this value by hand in ${places}.` : ''} It is a step of the ${scale} scale between ${a} and ${b}.`,
      variablesTitle: 'Variables to fix',
      typo: (s: string) => `not a token; did you mean ${s}?`,
      unknown: 'not a token in this system',
      deprecated: (r?: string) => (r ? `deprecated, use ${r}` : 'deprecated'),
      clean: 'Nothing written by hand and no broken variables. The code is on tokens.',
      agent: 'Copy a task for your agent',
      agentCopied: 'Task copied',
      task: {
        head: "Replace values written by hand with the design system's tokens. Keep everything else as it is.",
        replace: 'Replace:',
        missing: 'No exact token; ask the design system team or use the closest:',
        variables: 'Fix variables:',
        own: "The code's own variables: put the system's token in their place:",
      },
      more: (n: number) => `and ${num('en', n)} more`,
      ownTitle: "The code's own variables",
      ownLead:
        "The code takes these values from variables it defines itself, such as a prototype's library, not from the system. Next to each, the system's token for it where it is used; where no token has the value, the closest one.",
      ownDefined: (at: string) => `defined in ${at}`,
      ownNear: (how: string) => `no token has it; closest (${how})`,
      ownLayer: 'Copy a translation layer',
      ownLayerCopied: 'Translation layer copied',
      ownLayerNote:
        "CSS that defines these variables again through the system's tokens. Load it after the prototype's own styles and the prototype takes the system's values, its markup unchanged.",
      ownLayerHead: "Generated by Token Fix: the prototype's variables on the design system's tokens.",
      ownLayerNone: (v: string, value: string, closest: string) =>
        `${v}: ${value}, no token has it; closest ${closest}`,
      ownLayerAlso: (token: string, n: number) =>
        `also used where the system has ${token} (${num('en', n)}×)`,
    },
    demo: {
      title: 'Try it with code',
      lead: 'Paste CSS, JSX or Tailwind into the search. Here is how it goes with this design system’s own values:',
      before: 'Written by hand',
      after: 'On tokens',
      use: 'Paste this example',
    },
    snippet: {
      title: 'Your code on tokens',
      replaced: (n: number) =>
        n
          ? `${count('en', n, { one: 'value', other: 'values' })} replaced with tokens`
          : 'Nothing to replace',
      suggested: 'No exact token: the closest, for you to decide',
      manual: 'a number, not a string: replace it by hand',
      clean: 'No values written by hand in this code.',
      copy: 'Copy code',
      copied: 'Code copied',
      line: (n: number) => `line ${num('en', n)}`,
      closest: (words: string) => `closest, ${words}`,
    },
    card: {
      copyCss: 'Copy var()',
      copyRef: 'Copy {reference}',
      copied: 'Copied',
      deprecated: (replacement?: string | null) =>
        replacement ? `Deprecated: use ${replacement}` : 'Deprecated',
      values: 'Values',
      everywhere: 'Everywhere',
      from: 'from',
      graph: 'References',
      graphHint: 'Above: where it takes its value from. Below: tokens that use it.',
      usedBy: (n: number, all: number) =>
        `Used by ${count('en', n, { one: 'token', other: 'tokens' })}${all > n ? `, ${num('en', all)} counting their users` : ''}`,
      unused: 'No other token uses it.',
      sameValue: 'Same value',
      file: 'File',
      inCss: 'In CSS',
      layer: 'Layer',
      layerOf: {
        palette: 'Palette',
        semantic: 'Semantic',
        component: 'Component',
        value: 'Standalone value',
      },
      layerBy: {
        config: 'set in the config',
        name: "by the system's names",
        references: 'read from references, a guess',
      },
      compare: 'Compare with another version →',
    },
  },

  mcp: {
    tokens: 'Tokens',
    agent: 'Agent',
    sources: { folder: 'Folder', npm: 'npm package', github: 'GitHub' },
    sourcesAria: 'Where the tokens are',
    agentsAria: 'Agent',
    locationAria: 'Tokens location',
    refAria: 'Branch, tag or commit',
    hints: {
      folder: 'The folder with your token files: DTCG, a resolver, token JSON or CSS.',
      npm: 'A published token package. Without a version, the latest one.',
      github: 'A public repository, or a private one with GITHUB_TOKEN set for the server.',
    },
    where: {
      'claude-code':
        'Run in the project folder. Add --scope project to share it with your team through .mcp.json in the repository.',
      'claude-desktop':
        'Settings → Developer → Edit Config opens claude_desktop_config.json. Add this to it (merge with any servers already there) and restart the app.',
      cursor:
        'Save as .cursor/mcp.json in the project (or ~/.cursor/mcp.json for every project), then turn the server on in Settings → MCP.',
      vscode: 'Save as .vscode/mcp.json in the project; Copilot Chat in agent mode picks it up.',
      windsurf: 'Add to ~/.codeium/windsurf/mcp_config.json and refresh the MCP servers in Cascade.',
      codex: 'Add to ~/.codex/config.toml.',
    },
    absolute:
      'This app starts servers outside your project, so write the folder as a full path, for example /Users/you/project/tokens.',
    status: 'Needs Node.js 20 or newer. Runs on your machine and only reads.',
    copy: 'Copy',
    copied: 'Copied',
  },
  qaPage: {
    title: 'Design QA · Specsure',
    description:
      'Compare a Figma frame with the live page: the spacing, type, colors and sizes that differ, side by side. Two links, nothing to install.',
    lead: 'Paste a link to a Figma frame and the page’s address. In half a minute you’ll see where the build parts from the mockup: spacing, type, colors, sizes.',
    how: 'How it works',
  },

  qa: {
    mockup: 'Mockup',
    page: 'Page',
    mockupPlaceholder: 'Link to a Figma frame or a prototype',
    pagePlaceholder: 'Page address',
    keyPlaceholder: 'Figma access key',
    keyNote: 'Needed once. It stays in this browser.',
    keyWhere: 'Where to get it',
    keyOn: 'The key stays in this browser. Specsure only reads mockups with it.',
    disconnect: 'Disconnect Figma',
    connect: 'Connect Figma',
    connected: 'Figma connected',
    check: 'Check',
    cancel: 'Cancel',
    hint: 'Figma gives a frame’s link: right-click the frame, Copy/Paste as, Copy link to selection. In place of the frame’s link you can paste a prototype’s address, or drop on the form a frame exported to JSON by any Figma plugin. The page and the prototype have to open without signing in.',
    fileTitle: 'Choose a frame’s JSON from a Figma plugin',
    fileClear: 'Remove the file',
    fromFile: 'from the file',
    frameGot: (name: string, w: number) => `${name}, ${w} px`,
    steps: {
      figma: 'Reading the mockup in Figma',
      proto: (w: number) => `Opening the prototype in a ${w} px window`,
      page: (w: number) => `Opening the page in a ${w} px window`,
      compare: 'Looking for differences',
      report: 'Putting the report together',
    },
    errors: {
      frameEmpty: 'Paste a link to a frame or a prototype’s address.',
      notFigma: 'It needs a link to a Figma frame or a prototype’s address.',
      fileBad: 'There’s no Figma frame in this file.',
      wholeFile:
        'This links to the whole file. It needs one frame: right-click the frame, Copy link to selection.',
      pageEmpty: 'Paste the page’s address.',
      pageBad: 'This doesn’t look like a page address.',
      local: 'This page opens only on your computer. It needs an address anyone can open.',
      keyEmpty: 'Paste the key first.',
      token: 'Figma didn’t accept the key. Check that it was copied whole.',
      access:
        'Your key doesn’t open this file. If it’s from the Figma Community, duplicate it to your drafts and paste the copy’s link.',
      node: 'The file has no such frame. Copy the link again.',
      render: 'Figma didn’t render the frame. Try again in a minute.',
      figma: 'Figma didn’t answer. Try again in a minute.',
      refused: 'This address can’t be opened from outside.',
      tall: (h: number) =>
        `The page is taller than ${h.toLocaleString('en-US')} px. Pages this long can’t be captured yet.`,
      busy: 'Many pages are being captured right now. Try again in a minute.',
      limit: (min: number) => `You’ve used this hour’s page captures. Try again in ${min} min.`,
      load: 'The page didn’t open. Check the address.',
      time: 'The page took too long to open.',
      server: 'The page capture service didn’t answer. Try again in a minute.',
      core: 'The comparison failed. Try again.',
    },
    stop: {
      title: 'Looks like two different products',
      found: (found: number, all: number) =>
        found === 0
          ? ['The page has none of the mockup’s ', String(all), ' texts.']
          : ['The page has ', String(found), ' of the mockup’s ', String(all), ' texts.'],
      advice:
        'Check that both links lead to the same screen. If the mockup holds placeholder text, the report can still be opened.',
      change: 'Change the links',
      open: 'Open the report',
    },
    mine: 'Your checks',
    mineNote: 'Checks stay in this browser.',
    frames: (n: number) => `${n.toLocaleString('en-US')} ${n === 1 ? 'frame' : 'frames'}`,
    add: {
      note: (name: string) =>
        `The frame joins “${name}”. Keep the page’s address to compare it with the same page.`,
      back: 'Back to the report',
    },
    today: 'Today',
    yesterday: 'Yesterday',
    left: (n: number) => (n === 0 ? 'all reviewed' : `${n.toLocaleString('en-US')} left`),
    remove: 'Remove',
    removeLabel: (name: string) => `Remove the check “${name}”`,
    example: {
      title: 'Example report',
      text: 'On the left, the list of differences; in the middle, the mockup and the page side by side; on the right, the numbers and a decision for each item.',
      open: 'Open the example',
      alt: 'The Design QA report for the Hydra landing page: the mockup and the page side by side, a heading set in another typeface outlined',
    },
    keyDialog: {
      title: 'Where to get a Figma access key',
      steps: [
        ['Open Figma’s settings, the ', 'Security', ' tab.'],
        ['Under ', 'Personal access tokens', ', click ', 'Generate new token', '.'],
        ['Leave one scope, ', 'File content: Read only', ', and copy the key.'],
      ],
      note: 'The key only reads files; it can’t change anything in Figma.',
      settings: 'Open Figma settings',
      close: 'Close',
    },
  },
}

const bumpEn: Record<Level, string> = { major: 'major', minor: 'minor', patch: 'patch', none: 'no' }

export type Messages = typeof en

const ruToken: Forms = { one: 'токен', few: 'токена', many: 'токенов', other: 'токена' }
const ruChange: Forms = { one: 'изменение', few: 'изменения', many: 'изменений', other: 'изменения' }
const ruPlace: Forms = { one: 'место', few: 'места', many: 'мест', other: 'места' }
/** «удалён / удалены / удалено» after a number of tokens. */
const ruDone = (one: string, few: string, many: string) => (n: number) =>
  `${num('ru', n)} ${plural('ru', n, { one, few, many, other: few })}`

/** Release kinds as nouns and in the genitive: «как мажорная», «требуют мажорной». */
const bumpRu: Record<Level, [string, string]> = {
  major: ['мажорная', 'мажорной'],
  minor: ['минорная', 'минорной'],
  patch: ['патч', 'патча'],
  none: ['без изменений', 'новой версии'],
}

const ru: Messages = {
  lang: 'ru',
  langName: 'Русский',
  switchTo: 'English',
  switchLabel: 'Read in English',

  site: {
    nav: {
      qa: 'Design QA',
      diff: 'Token Diff',
      fix: 'Token Fix',
      guide: 'Гайд',
      mcp: 'MCP',
      cli: 'CLI',
      about: 'О проекте',
    },
    guide: {
      aria: 'Гайд',
      pages: {
        start: 'Обзор',
        qa: 'Design QA',
        diff: 'Token Diff',
        fix: 'Token Fix',
        figma: 'Плагин для Figma',
      },
      onPage: 'На этой странице',
      prev: 'Назад',
      next: 'Дальше',
    },
    footer: 'Specsure, лицензия MIT',
    source: 'Исходный код',
    about: {
      label: 'О проекте Specsure',
      close: 'Закрыть',
      lead: 'Инструменты для дизайн-систем. Token Diff сравнивает две версии токенов: что изменилось, что из-за этого сломается и какую версию выпускать.',
      points: [
        'Сравнивает две версии дизайн-токенов в DTCG, JSON или CSS',
        'Показывает, что сломается в каждой теме, и подсказывает номер версии по semver',
        'Читает пакеты npm, репозитории GitHub и ваши файлы',
        'Готовит Markdown для changelog и pull request и картинку с итогом',
        'Работает в браузере без регистрации, файлы никуда не отправляются',
        'Плагин для Figma выгружает переменные и стили в DTCG с режимами и резолвером',
        'Код открыт под лицензией MIT, движок называется dsgraph',
      ],
      guide: 'Открыть гайд',
      github: 'Код на GitHub',
      madeBy: 'Сделал',
      owners: 'Названия пакетов и дизайн-систем принадлежат их владельцам. Specsure с ними не связан.',
    },
  },

  home: {
    title: 'Specsure · инструменты для дизайн-систем',
    description:
      'Открытые инструменты для дизайн-систем. Token Diff показывает, что изменит и что сломает новая версия токенов. Без регистрации и без сервера.',
    h1: 'Узнайте, что сломает новая версия дизайн-системы',
    lead: 'Открытые инструменты для дизайн-систем. Без регистрации и без сервера: всё работает в браузере, в CI или в терминале.',
    tools: {
      diff: 'Две версии дизайн-токенов: что изменилось в каждой теме, что сломается, какую версию выпускать',
      fix: 'Какой токен поставить вместо цвета или размера в фоне, тексте или рамке и что заменить в вашем коде',
      action:
        'Отчёт в каждом pull request о том, что изменение токенов сломает в вашем коде; если сломает, проверка не пройдёт',
      mcp: 'ИИ-агенты пишут код на ваших токенах и сами его проверяют: Tailwind, JSX, CSS',
      engine: 'Открытый движок, на котором всё построено: DTCG 2025.10, снимки, сравнение, правила',
      actionTitle: 'GitHub Action',
      mcpTitle: 'MCP-сервер',
      goDiff: 'Открыть Token Diff',
      goFix: 'Открыть Token Fix',
      goAction: 'Открыть в Marketplace',
      goMcp: 'Подключить сервер',
    },
    promo: {
      tag: 'Новый релиз',
      name: 'Design QA',
      title: 'Как в макете?',
      offset: 'сдвиг',
      tracking: 'межбуквенный',
      lead: [
        'Design QA накладывает ',
        'фрейм из Figma',
        ' на ',
        'живую страницу',
        ' и находит все места, где вёрстка съехала: отступы, шрифт, цвет, размеры.',
      ],
      check: 'Проверить вёрстку',
      example: 'Посмотреть пример',
    },
    formatsTitle: 'Читает токены как есть',
    formatsLead:
      'Откуда бы ни пришли токены, dsgraph собирает их в один граф, поэтому сравнение и проверки одинаково работают с любым источником. Конвертация не нужна, привычная структура файлов читается без настройки.',
    formats: {
      modes: [
        'Темы и режимы находятся сами',
        'Каждая тема сравнивается отдельно: тёмная может сломаться, а светлая — остаться прежней',
        'Наборы резолвера · файлы тем · $extensions.mode',
      ],
      math: [
        'Формулы и модификаторы цвета вычисляются',
        'Измените базовое значение, и в сравнении появятся все токены, построенные на нём',
        'JSON токенов с формулами',
      ],
      refs: [
        'Цепочки ссылок раскрываются до конца',
        'Если изменение пришло из глубины цепочки, видна и его причина',
        'JSON токенов с value и type',
      ],
      color: [
        'Цвета сравниваются по видимой разнице',
        'ΔE в OKLab для любого цветового пространства; незаметное глазу изменение — это патч',
        'DTCG 2025.10',
      ],
      css: [
        'CSS превращается в токены',
        'Переменные становятся токенами, селекторы — темами',
        'CSS-переменные',
      ],
      remote: [
        'Любая версия, файлы остаются у вас',
        'Опубликованные пакеты и ветки браузер скачивает сам',
        'npm · GitHub · файлы',
      ],
    },
    formatsNote:
      'Читает DTCG 2025.10, JSON токенов старого формата с value и type, переменные Figma в JSON и CSS-переменные.',
    liveTitle: 'Сравнение у вас в браузере',
    liveLead: 'Две версии небольшого файла токенов: dsgraph сравнил их, пока загружалась страница.',
    liveOpen: 'Открыть в Token Diff →',
    codeTitle: 'Ваш код остаётся на токенах',
    codeLead:
      'Для дизайнеров, которые собирают интерфейс в коде сами или с агентом. dsgraph читает CSS, JSX и TSX, классы Tailwind, Vue и Svelte и показывает, какая доля значений взята из токенов, какие вписаны вручную и чем их заменить, а также что сломает следующая версия дизайн-системы.',
    codeOpen: 'Проверить свой проект в Token Diff →',
    codeCaption:
      'Четыре компонента небольшого приложения на токенах из примера. dsgraph проверил их при сборке этого сайта. Тот же отчёт выдают dsgraph check --code, MCP-сервер и GitHub Action.',
    code: {
      onTokens: 'На токенах',
      split: (fromTokens: number, byHand: number) =>
        `${num('ru', fromTokens)} из токенов · ${num('ru', byHand)} вручную`,
      handTitle: 'Вписано вручную',
      closest: 'ближайший',
      breaksTitle: 'Сломается в следующей версии',
      removed: 'токен удалён',
      renamed: (to: string) => `переименован в ${to}`,
    },
  },

  diffPage: {
    title: 'Token Diff · Specsure',
    description:
      'Сравните две версии дизайн-токенов: что изменилось, что сломается, какую версию выпускать по semver и как изменение скажется на вашем коде в CSS, JSX и TSX, Tailwind, Vue или Svelte. Работает в браузере.',
    lead: 'Сравните две версии дизайн-токенов и узнайте, что удалили, переименовали или изменили в каждой теме и какую версию выпускать по semver. Добавьте своё приложение, и Token Diff покажет, что изменение сломает в его коде: JSX, Vue или CSS. Всё читается в браузере, файлы никуда не отправляются.',
    how: 'Как это работает',
  },

  inputs: {
    before: 'Было',
    after: 'Стало',
    sourceAria: 'Источник',
    kinds: { npm: 'npm', github: 'GitHub', files: 'Файлы' },
    pkgAria: 'Пакет',
    pkgPlaceholder: 'Имя пакета, например @scope/tokens',
    versionAria: 'Версия',
    versionPlaceholder: 'версия',
    latest: 'последняя',
    repoAria: 'Репозиторий и папка',
    refAria: 'Ветка, тег или коммит',
    token: 'Токен',
    tokenSet: 'Токен ✓',
    tokenTitle: 'Токен для приватных репозиториев',
    tokenAria: 'Токен GitHub',
    tokenPlaceholder: 'Токен GitHub с правом чтения — для приватных репозиториев',
    tokenNote: 'Используется только в этой вкладке: никуда не сохраняется и не попадает в ссылки.',
    drop: 'Перетащите сюда файлы токенов, папку или .zip',
    filesButton: 'Файлы',
    folderButton: 'Папка',
    clear: 'Очистить',
    clearAria: 'Убрать файлы',
    andMore: (first: string, n: number) => `${first} и ещё ${num('ru', n)}`,
    tokens: (n: number) => count('ru', n, ruToken),
    files: (n: number) => count('ru', n, { one: 'файл', few: 'файла', many: 'файлов', other: 'файла' }),
    filesLabel: 'Файлы',
    filesAria: 'Файлы токенов',
    filesPlaceholder: 'По умолчанию все файлы DTCG, JSON и CSS',
    filesTitle: 'Маски через запятую, например dist/tokens.css или tokens/**/*.json',
    example: 'Пример',
    swap: 'Поменять местами',
    compare: 'Сравнить',
    pair: (base: number, head: number) => `${num('ru', base)} и ${count('ru', head, ruToken)}`,
    edit: 'Изменить',
    collapse: 'Свернуть',
    progress: {
      start: 'Запуск…',
      reading: 'Чтение токенов…',
      comparing: 'Сравнение…',
      code: 'Чтение вашего кода…',
    },
    failed: 'Сравнить не удалось',
    privateHint: 'Если репозиторий приватный, добавьте токен GitHub.',
    reloadHint: 'Сайт обновился, пока страница была открыта. Перезагрузите её, чтобы проверить код.',
    loadHint: 'Часть инструмента не загрузилась. Проверьте соединение и перезагрузите страницу.',
    shareTooBig: 'Файлы слишком большие для ссылки. Поделитесь отчётом в Markdown или JSON с изменениями.',
  },

  yourCode: {
    title: 'Ваш код',
    groupTokens: 'Дизайн-система',
    groupProduct: 'Ваш продукт · необязательно',
    kinds: { files: 'Папка', github: 'GitHub' },
    drop: 'Перетащите папку или .zip приложения, которое использует эти токены',
    formats: 'CSS, SCSS, Sass, JSX, TSX, Tailwind, Vue, Svelte, Astro, HTML',
    limited: (read: number, total: number) =>
      `прочитано ${num('ru', read)} из ${count('ru', total, { one: 'файла', few: 'файлов', many: 'файлов', other: 'файлов' })} кода`,
    folder: 'Выбрать',
    clear: 'Очистить',
    clearAria: 'Убрать ваш код',
    note: 'Читается только в этой вкладке, никуда не отправляется и не попадает в ссылки.',
    read: (n: number) =>
      `${count('ru', n, { one: 'файл', few: 'файла', many: 'файлов', other: 'файла' })} кода`,
    /** «В 2 файлах вашего кода сломаются 3 места, ещё 5 мест будут выглядеть иначе.» */
    summary: (breaks: number, looks: number, files: number) => {
      if (breaks + looks === 0) return 'Ваш код не использует изменённые токены.'
      const where = count('ru', files, { one: 'файле', few: 'файлах', many: 'файлах', other: 'файлах' })
      const broken = breaks
        ? `${plural('ru', breaks, { one: 'сломается', few: 'сломаются', many: 'сломаются', other: 'сломаются' })} ${count('ru', breaks, ruPlace)}`
        : ''
      const looking = looks
        ? `${count('ru', looks, ruPlace)} ${plural('ru', looks, { one: 'будет', few: 'будут', many: 'будут', other: 'будут' })} выглядеть иначе`
        : ''
      return `В ${where} вашего кода ${[broken, looking].filter(Boolean).join(', ещё ')}.`
    },
    rowTitle: (n: number) =>
      `Используется в ${count('ru', n, { one: 'месте', few: 'местах', many: 'местах', other: 'местах' })} вашего кода`,
    inCodeShort: (n: number) => `${num('ru', n)} в коде`,
    inCode: (n: number, breaks: boolean) =>
      `${breaks ? 'Сломается' : 'Изменится'} в вашем коде: ${count('ru', n, ruPlace)}`,
    more: (n: number) => `и ещё ${num('ru', n)}`,
    against: (label: string) => `Проверено по ${label} — версии, которую код использует сейчас.`,
    onTokens: 'На токенах',
    split: (fromTokens: number, byHand: number) =>
      `${num('ru', fromTokens)} из токенов · ${num('ru', byHand)} вручную`,
    handTitle: 'Вписано вручную',
    closest: 'ближайший',
    usageTitle: 'Переменные, которые нужно обновить',
    deprecated: (replacement?: string) => (replacement ? `устарел, используйте ${replacement}` : 'устарел'),
    unknown: 'такого токена нет в этой версии',
    skipped: (n: number) =>
      `не удалось прочитать: ${count('ru', n, { one: 'файл', few: 'файла', many: 'файлов', other: 'файла' })}`,
    clean: 'Ничего не вписано вручную, устаревших переменных нет.',
    breaksTitle: 'Сломается после обновления',
    looksTitle: 'Будет выглядеть иначе',
    tokenRemoved: 'токен удалён',
    renamedTo: (to: string) => `переименован, используйте ${to}`,
    through: (via: string) => `через ${via}`,
    expandAll: 'Раскрыть все',
    collapseAll: 'Свернуть все',
    also: (tokens: string[]) => `ещё ${tokens.length > 1 ? 'изменились' : 'изменился'} ${tokens.join(', ')}`,
    changed: (token: string, via?: string) =>
      via ? `изменился ${token}, на который ссылается ${via}` : `изменился ${token}`,
    handLead: 'Значения, вписанные вручную, не меняются вместе с дизайн-системой. Замените их токенами.',
    line: (n: number) => `строка ${num('ru', n)}`,
    closestBy: (diff: string) => `ближайший, ${diff}`,
    pxOff: (px: number) => `отличается на ${num('ru', px)}px`,
  },

  levels: { major: 'Ломающие', minor: 'Минорные', patch: 'Патч', none: 'Без последствий' },
  groups: {
    breaks: 'Сломается',
    looks: 'Выглядит иначе',
    added: 'Новое',
    deprecated: 'Устарело',
    other: 'Другие изменения',
    quiet: 'Почти незаметно',
  },
  level: { major: 'Ломающее', minor: 'Минорное', patch: 'Патч', none: 'Без последствий' },

  verdict: {
    noChanges: 'Изменений нет',
    noImpact: 'Для пользователей токенов ничего не меняется',
    release: {
      major: 'Ломающий релиз',
      minor: 'Минорный релиз',
      patch: 'Патч-релиз',
      none: 'Для пользователей токенов ничего не меняется',
    },
    counts: {
      removed: ruDone('удалён', 'удалены', 'удалено'),
      renamed: ruDone('переименован', 'переименованы', 'переименовано'),
      changed: ruDone('изменён', 'изменены', 'изменено'),
      added: ruDone('добавлен', 'добавлены', 'добавлено'),
      deprecated: ruDone('устарел', 'устарели', 'устарело'),
      propagated: (n: number) =>
        `ещё ${num('ru', n)} ${plural('ru', n, { one: 'изменился', few: 'изменились', many: 'изменились', other: 'изменились' })} через ссылки`,
      other: ruDone('другое', 'других', 'других'),
      unseen: ruDone('незаметное', 'незаметных', 'незаметных'),
    },
    reason: {
      major: (n: number, kinds: string[]) => {
        const one = n === 1
        const words: Record<string, [string, string]> = {
          'token.removed': ['удалён', 'удалены'],
          'token.renamed': ['переименован', 'переименованы'],
          'token.type-changed': ['сменил тип', 'сменили тип'],
          'token.missing-in-context': ['пропал в одной из тем', 'пропали в некоторых темах'],
          'modifier.removed': ['остался без одной из тем', 'остались без одной из тем'],
          'context.removed': ['остался без одной из тем', 'остались без одной из тем'],
        }
        const list = [...new Set(kinds.map((k) => words[k]?.[one ? 0 : 1]).filter(Boolean))]
        const what = list.length
          ? list.join(' или ')
          : one
            ? 'изменён так, что это ломает совместимость'
            : 'изменены так, что это ломает совместимость'
        return `${count('ru', n, ruToken)} ${what}: код и макеты, которые ${one ? 'его' : 'их'} используют, перестанут работать, пока их не обновят.`
      },
      minor: 'Значения изменились или появились новые токены. Ничего не сломается, но разница будет видна.',
      patch: 'Только малозаметные изменения: небольшие сдвиги цвета и размеров, ссылки, описания.',
      none: 'Изменились только форма записи или метаданные — для пользователей токенов ничего не меняется.',
      same: 'В обеих версиях одни и те же токены с одинаковыми значениями.',
    },
    published: {
      lower: (published: Level, needed: Level) =>
        `Версия опубликована как ${bumpRu[published][0]}, а изменения токенов требуют ${bumpRu[needed][1]}.`,
      higher: (published: Level, needed: Level) =>
        `Версия опубликована как ${bumpRu[published][0]}, ${needed === 'none' ? 'хотя самим токенам новая версия не нужна' : `а самим токенам хватило бы ${bumpRu[needed][1]}`}. Остальное могут объяснить другие изменения в пакете.`,
      same: (published: Level) =>
        `Версия опубликована как ${bumpRu[published][0]}, и это соответствует изменениям токенов.`,
    },
  },

  results: {
    searchPlaceholder: 'Поиск по имени токена',
    searchAria: 'Фильтр изменений',
    every: (axis: string) =>
      axis === 'theme' ? 'Все темы' : axis === 'mode' ? 'Все режимы' : `${axis}: все`,
    impactAria: 'Что изменилось',
    anyImpact: 'Любое изменение',
    typeAria: 'Тип',
    anyType: 'Любой тип',
    same: 'В обеих версиях одни и те же токены с теми же значениями во всех контекстах.',
    noMatch: 'Под эти фильтры ничего не подходит.',
    listAria: 'Изменения',
    showQuiet: (n: number) =>
      `Показать ${count('ru', n, ruChange)}, которые почти не видно: мелкие сдвиги, запись значений, метаданные`,
    status: (n: number, ms: number, partial: boolean) =>
      `${count('ru', n, ruChange)} · ${num('ru', ms)} мс${partial ? ' · часть сочетаний контекстов пропущена' : ''}`,
    copied: 'Markdown скопирован',
    linkCopied: 'Ссылка скопирована',
    copyMarkdown: 'Скопировать Markdown',
    markdownNote: 'Отчёт на английском, как в CLI',
    actions: 'Действия',
    card: 'Поделиться результатом',
    copyLink: 'Скопировать ссылку',
    downloadMarkdown: 'Скачать Markdown',
    downloadJson: 'Скачать JSON с изменениями',
  },

  change: {
    kinds: {
      'token.added': 'Добавлен',
      'token.removed': 'Удалён',
      'token.renamed': 'Переименован',
      'token.value-changed': 'Изменено значение',
      'token.notation-changed': 'Изменена запись',
      'token.alias-retargeted': 'Ссылка ведёт на другой токен',
      'token.type-changed': 'Изменён тип',
      'token.contexts-changed': 'Изменены контексты',
      'token.missing-in-context': 'Нет в контексте',
      'token.deprecated': 'Устарел',
      'token.undeprecated': 'Больше не устарел',
      'token.description-changed': 'Изменено описание',
      'token.extensions-changed': 'Изменены метаданные',
      'group.extends-changed': 'Изменён $extends',
      'context.added': 'Добавлен контекст',
      'context.removed': 'Удалён контекст',
      'modifier.added': 'Добавлен модификатор',
      'modifier.removed': 'Удалён модификатор',
    },
    maybe: 'возможно',
    renamed: 'переименован',
    renamedSure: (pct: number) => `переименован, уверенность ${pct} %`,
    alsoChanges: (n: number) => `Через ссылки меняет ещё ${count('ru', n, ruToken)}`,
    before: 'Было',
    after: 'Стало',
    sample: 'Съешь ещё булок 0123',
    meta: {
      change: 'Изменение',
      impact: 'Уровень',
      type: 'Тип',
      applies: 'Где действует',
      oldName: 'Старое имя',
      howWeKnow: 'Откуда известно',
      guessed: (pct: number) => `Значение то же, имя похоже (уверенность ${pct} %)`,
      certain: 'Указано явно или совпал id токена',
      possibly: 'Возможно, теперь называется',
      difference: 'Разница',
      useInstead: 'Используйте вместо него',
      reason: 'Причина',
      note: 'Примечание',
    },
    note: (note: string) =>
      /Several tokens with equal values and similar paths were added/.test(note)
        ? 'Добавлено несколько токенов с тем же значением и похожими именами, поэтому переименование не засчитано.'
        : note,
    graphTitle: 'В графе',
    graphHint: 'Сверху: откуда токен берёт значение. Снизу: токены, которые его используют.',
    through: (n: number) => `Через ссылки меняет ещё ${count('ru', n, ruToken)}`,
    appliesEverywhere: (axes: string[]) => {
      if (axes.length === 1) {
        const a = axes[0]!
        return a === 'theme' ? 'во всех темах' : a === 'mode' ? 'во всех режимах' : `${a}: везде`
      }
      return axes.length ? 'во всех сочетаниях' : 'везде'
    },
    meaning: {
      removed: 'Токена нет в новой версии: код и макеты, которые его используют, перестанут работать.',
      removedMaybe:
        'Токена нет в новой версии. Возможно, его переименовали в один из токенов ниже — проверьте перед обновлением.',
      renamedGuess:
        'То же значение под новым именем: токены сопоставлены по имени и значению. Всё, что использует старое имя, нужно перевести на новое.',
      renamed: 'Тот же токен под новым именем. Всё, что использует старое имя, нужно перевести на новое.',
      added: 'Новый токен. Ничего не ломается.',
      valueSmall: 'Значение сдвинулось так мало, что разницу вряд ли заметят.',
      value: 'Всё, что использует этот токен, после обновления будет выглядеть иначе.',
      retargeted:
        'Теперь ссылается на другой токен с тем же значением. Сейчас ничего не меняется, но дальше токен будет меняться вслед за новым.',
      type: 'Изменился тип значения (например, был размер, стало число). Код, который его читает, может сломаться.',
      missing: 'В этой теме токена нет: тема возьмёт значение по умолчанию или сломается.',
      contexts:
        'Значение теперь разное в разных темах (или, наоборот, стало одинаковым). Проверьте его в каждой теме.',
      deprecated: 'Помечен как устаревший: пока работает, но его уберут. Перейдите на замену.',
      undeprecated: 'Больше не считается устаревшим.',
      notation: 'Записан иначе, значение то же. Разницы никто не увидит.',
      description: 'Изменилось только описание.',
      extensions: 'Изменились только служебные метаданные инструментов. Разницы никто не увидит.',
    },
    delta: [
      'незаметно',
      'едва заметно при сравнении',
      'заметно при сравнении',
      'хорошо заметно',
      'другой цвет',
    ],
    deltaShort: ['незаметно', 'едва заметно', 'заметно', 'хорошо заметно', 'совсем другой'],
    direction: {
      lighter: 'светлее',
      darker: 'темнее',
      'more-saturated': 'насыщеннее',
      'less-saturated': 'бледнее',
      hue: 'другой оттенок',
      alpha: 'другая прозрачность',
    },
    viaRefs: (n: number) => `+${num('ru', n)} по ссылкам`,
  },

  graph: {
    from: 'Берёт значение у',
    usedBy: 'Его используют',
    more: (n: number) => `ещё ${num('ru', n)}`,
    open: 'открыть изменение',
  },

  checks: {
    on: 'Проверки:',
    errors: (n: number) => count('ru', n, { one: 'ошибка', few: 'ошибки', many: 'ошибок', other: 'ошибки' }),
    warnings: (n: number) =>
      count('ru', n, {
        one: 'предупреждение',
        few: 'предупреждения',
        many: 'предупреждений',
        other: 'предупреждения',
      }),
    info: (n: number) =>
      count('ru', n, { one: 'заметка', few: 'заметки', many: 'заметок', other: 'заметки' }),
    andMore: (n: number) => `и ещё ${num('ru', n)}`,
    titles: {
      'tokens/non-json': 'Файлы в JSON5 или JSONC',
      'dtcg/legacy-syntax': 'Значения в старом формате',
      'dtcg/invalid-unit': 'Единицы кроме px и rem',
      'dtcg/typography-missing-field': 'Текстовый стиль без одного из параметров',
      'dtcg/unknown-type': 'Тип, которого нет в DTCG',
      'dtcg/invalid-shadow': 'Тень с лишним параметром',
      'dtcg/shadow-missing-spread': 'Тень без spread',
      'dtcg/unknown-reference': 'Ссылка на несуществующий токен',
      'dtcg/alias-cycle': 'Ссылки по кругу',
      'palette/duplicate-stops': 'Одинаковые шаги в цветовой шкале',
      'palette/non-monotonic': 'Цветовая шкала идёт не по порядку',
      'color/out-of-gamut': 'Цвет вне охвата экранов',
      'color/hex-mismatch': 'Hex не совпадает с цветом',
      'token/deprecated-reference': 'Ссылка на устаревший токен',
      'naming/normalized-collision': 'Имена, которые совпадут в коде',
      'a11y/contrast-matrix': 'Недостаточный контраст',
      'layer/alias-depth': 'Слишком длинная цепочка ссылок',
      'layer/allowed-sources': 'Ссылка в чужой слой',
      'layer/crossing': 'Ссылка в обход слоёв',
      'context/empty-value': 'Пустое значение в одном из режимов',
      'context/literal-value': 'Значение вписано вручную в одном из режимов',
      'description/value-mismatch': 'Описание расходится со значением',
      'typography/unlinked-field': 'Поле стиля не привязано к токену',
    },
    help: {
      'tokens/non-json':
        'Эти файлы в JSON5 или JSONC: с комментариями, ключами без кавычек или запятыми в конце. dsgraph их читает, но формат DTCG и часть инструментов ждут обычный JSON. Для сравнения ничего исправлять не нужно.',
      'dtcg/legacy-syntax':
        'Цвет или размер записан строкой, как раньше. Большинство инструментов это поймут, но формат DTCG 2025.10 требует объект.',
      'dtcg/invalid-unit':
        'Единица не px и не rem. Для CSS это нормально, но другие платформы могут её не понять.',
      'dtcg/typography-missing-field':
        'В текстовом стиле не хватает одного из параметров — инструменты подставят своё значение по умолчанию.',
      'dtcg/unknown-type':
        'Такого типа нет в формате DTCG. Инструменты, которые его не знают, пропустят токен.',
      'dtcg/invalid-shadow': 'У тени есть параметр, которого нет в формате.',
      'dtcg/shadow-missing-spread': 'У тени нет spread, он считается равным 0.',
      'dtcg/unknown-reference': 'Ссылка ведёт на токен, которого нет, поэтому значение не вычислить.',
      'dtcg/alias-cycle': 'Токены ссылаются друг на друга по кругу, и ни у одного из них нет значения.',
      'palette/duplicate-stops': 'У двух шагов цветовой шкалы одинаковый цвет, один из них лишний.',
      'palette/non-monotonic': 'Шкала светлеет там, где должна темнеть (или наоборот).',
      'color/out-of-gamut':
        'Большинство экранов не покажет такой цвет: он выходит за их охват и будет обрезан.',
      'color/hex-mismatch': 'Запасной hex не совпадает с самим цветом.',
      'context/empty-value':
        'Токен задан в одной теме или режиме и пуст в другом (0 или ничего). Обычно это режим, который добавили позже и так и не заполнили.',
      'context/literal-value':
        'Во всех темах и режимах, кроме одного, токен берёт значение у другого токена, а в этом значение вписано вручную и не будет меняться вместе с ним.',
      'description/value-mismatch':
        'В описании указано число (размер, 16/25, трекинг в %), которого у значения уже нет. Одно из двух устарело.',
      'typography/unlinked-field':
        'Большинство текстовых стилей берут это поле у токена, а в этом стиле оно вписано вручную и не изменится вместе с токеном.',
      'token/deprecated-reference': 'Использует устаревший токен.',
      'naming/normalized-collision':
        'Имена различаются только регистром или разделителями и совпадут в коде.',
      'a11y/contrast-matrix': 'Пары текста и фона с контрастом ниже заданного.',
      'layer/alias-depth': 'Слишком длинная цепочка ссылок, в ней трудно разобраться.',
      'layer/allowed-sources': 'Токен ссылается на слой, который ему использовать нельзя.',
      'layer/crossing':
        'Ссылка идёт в обход слоёв системы: компонент берёт значение прямо из палитры или нижний слой берёт его у верхнего.',
    },
  },

  card: {
    title: 'Поделиться результатом',
    close: 'Закрыть',
    copy: 'Скопировать картинку',
    download: 'Скачать PNG',
    copied: 'Скопировано',
    cannotCopy: 'Этот браузер не умеет копировать картинки — скачайте файл',
    size: '1200 × 630 — размер для LinkedIn и превью ссылок',
    badge: { major: 'ЛОМАЮЩИЙ', minor: 'МИНОРНЫЙ', patch: 'ПАТЧ', none: 'БЕЗ ПОСЛЕДСТВИЙ' },
    noChanges: 'БЕЗ ИЗМЕНЕНИЙ',
    colors: 'Изменённые цвета: было и стало',
    designTokens: 'Дизайн-токены',
    before: 'было',
    after: 'стало',
    counts: {
      removed: (n: number) =>
        plural('ru', n, { one: 'удалён', few: 'удалены', many: 'удалено', other: 'удалены' }),
      renamed: (n: number) =>
        plural('ru', n, {
          one: 'переименован',
          few: 'переименованы',
          many: 'переименовано',
          other: 'переименованы',
        }),
      changed: (n: number) =>
        plural('ru', n, { one: 'изменён', few: 'изменены', many: 'изменено', other: 'изменены' }),
      added: (n: number) =>
        plural('ru', n, { one: 'добавлен', few: 'добавлены', many: 'добавлено', other: 'добавлены' }),
      deprecated: (n: number) =>
        plural('ru', n, { one: 'устарел', few: 'устарели', many: 'устарело', other: 'устарели' }),
    },
  },

  figure: { running: 'dsgraph считает…', compare: 'Сравнить', theme: 'theme', again: 'Начать сначала' },

  diffNext: {
    title: 'Дальше: поправить код под эту версию',
    text: (label: string, code: boolean) =>
      `Откройте ${label} в Token Fix: какой токен в этой версии для чего и ${code ? 'что поправить в вашем коде' : 'что поправить в коде, когда вы его добавите'}.`,
    open: 'Открыть в Token Fix →',
  },

  fixPage: {
    title: 'Token Fix · Specsure',
    description:
      'Какой токен вашей дизайн-системы поставить вместо цвета или размера из макета. Один и тот же цвет часто есть у токенов для текста, фона и рамки, и Token Fix выбирает токен, сделанный для этого места.',
    lead: 'Подсказывает, какой токен вашей дизайн-системы поставить вместо цвета или размера из макета. Один и тот же цвет часто есть у токенов для текста, фона и рамки, и Token Fix выбирает токен, сделанный для этого места. Добавьте своё приложение, и он найдёт в коде значения, вписанные вручную, и предложит, чем их заменить. Всё читается в браузере, файлы никуда не отправляются.',
    how: 'Подключить ИИ-агента',
    guide: 'Как это работает',
  },

  lookup: {
    source: 'Токены',
    open: 'Открыть',
    progress: 'Чтение токенов…',
    failed: 'Не удалось прочитать токены',
    searchPlaceholder: 'Имя, значение или код: accent, #0969da, background: #fff',
    searchAria: 'Найти токен по имени или значению',
    clearSearch: 'Очистить поиск',
    find: 'Поиск',
    every: (axis: string) =>
      axis === 'theme'
        ? 'Тема по умолчанию'
        : axis === 'mode'
          ? 'Режим по умолчанию'
          : `${axis} по умолчанию`,
    anyType: 'Любой тип',
    typeAria: 'Тип',
    propertyAria: 'Для чего значение',
    properties: {
      '': 'Любое назначение',
      color: 'Текст',
      background: 'Фон',
      'border-color': 'Рамка',
      'box-shadow': 'Тень',
    },
    stateAria: 'Состояние',
    states: {
      '': 'Без состояния',
      hover: 'Наведение',
      focus: 'Фокус',
      active: 'Нажатие',
      disabled: 'Недоступно',
      selected: 'Выбрано',
    },
    types: {
      color: 'Цвета',
      dimension: 'Размеры',
      fontFamily: 'Шрифты',
      fontWeight: 'Начертания',
      duration: 'Длительности',
      cubicBezier: 'Кривые анимации',
      number: 'Числа',
      shadow: 'Тени',
      typography: 'Типографика',
      border: 'Рамки',
      gradient: 'Градиенты',
      transition: 'Переходы',
      strokeStyle: 'Стили линий',
      'css-expression': 'CSS-выражения',
      untyped: 'Без типа',
    } as Record<string, string>,
    summary: (tokens: number, files: number) =>
      `${count('ru', tokens, ruToken)} · ${count('ru', files, { one: 'файл', few: 'файла', many: 'файлов', other: 'файла' })}`,
    layers: (values: number, aliases: number) =>
      `${num('ru', values)} хранят значения, ${num('ru', aliases)} берут их у других токенов`,
    modes: (name: string, contexts: string[]) => `${name}: ${contexts.join(', ')}`,
    noModes: 'Одна тема',
    errors: (n: number) =>
      `${count('ru', n, { one: 'файл', few: 'файла', many: 'файлов', other: 'файла' })} с ошибками`,
    forValue: (value: string, property?: string) =>
      property ? `Токены для ${property}: ${value}` : `Токены для ${value}`,
    exact: 'точное совпадение',
    near: 'Близкие значения',
    purpose: { component: 'компонент', palette: 'палитра' },
    pxOff: (n: number, unit = '') => `отличается на ${num('ru', n)}${unit === 'ms' ? ' мс' : unit}`,
    noneOfType: 'Токенов этого типа нет.',
    byName: 'По имени',
    noMatch: 'Ничего не нашлось.',
    showAll: (n: number) => `Показать все ${num('ru', n)}`,
    status: (shown: number, ms: number) =>
      `${count('ru', shown, ruToken)} · прочитано за ${num('ru', ms)} мс`,
    copyLink: 'Скопировать ссылку',
    linkCopied: 'Ссылка скопирована',
    shareTooBig: 'Файлы слишком большие для ссылки.',
    example: 'Пример',
    overview: {
      tabsAria: 'Что показать',
      tab: 'Обзор',
      all: (n: number) => `Все токены ${num('ru', n)}`,
      trapsTitle: 'Где легко взять не тот токен',
      trapsLead: (n: number) =>
        `В этой системе ${count('ru', n, { one: 'цвет встречается', few: 'цвета встречаются', many: 'цветов встречаются', other: 'цвета встречаются' })} у нескольких токенов с разным назначением. По значению из макета не понять, какой токен нужен, поэтому поиск выбирает по назначению.`,
      held: (n: number) =>
        `у ${count('ru', n, { one: 'токена', few: 'токенов', many: 'токенов', other: 'токенов' })}`,
      for: { text: 'для текста', background: 'для фона', border: 'для рамки' },
      forState: {
        hover: 'при наведении',
        focus: 'в фокусе',
        active: 'при нажатии',
        disabled: 'когда недоступно',
        selected: 'когда выбрано',
      } as Record<string, string>,
      improveTitle: 'Что поправить в системе',
      improveLead: (n: number) =>
        `К самим токенам у проверок ${count('ru', n, { one: 'замечание', few: 'замечания', many: 'замечаний', other: 'замечания' })}. Нажмите на токен, чтобы его открыть.`,
      usesTitle: 'Что для чего',
      usesLead:
        'Токены, которые в этой дизайн-системе сделаны для каждой цели. Первыми идут те, на которых держится большая часть системы.',
      uses: { text: 'Текст', background: 'Фоны', border: 'Рамки', shadow: 'Тени' },
      space: 'Шаги отступов',
      radius: 'Шаги скруглений',
      scalesTitle: 'Шкалы отступов и скруглений',
      between: (m: number, a: number, b: number) =>
        `Значение между шагами — вне системы: вместо ${num('ru', m)}px возьмите ${num('ru', a)}px или ${num('ru', b)}px.`,
      betweenPlain: 'Значение между шагами — вне системы: берите ближайший шаг.',
      more: (n: number) => `и ещё ${num('ru', n)}`,
      layersTitle: 'Как устроены слои',
      layersLead: {
        name: 'Слои взяты из самой системы: из её групп, коллекций и файлов.',
        references:
          'В файлах слои не названы, поэтому они определены по ссылкам и структуре имён. Это догадка: сверьте её с тем, как систему видит команда.',
        mixed:
          'Часть слоёв названа в самой системе (группы, коллекции, файлы), остальные определены по ссылкам и именам, и это догадка.',
      },
      layersSingle: 'Один слой: только базовые значения, семантики над ними нет. Код берёт палитру напрямую.',
      layer: {
        palette: 'Палитра',
        semantic: 'Семантика',
        component: 'Компоненты',
        value: 'Отдельные значения',
      },
      layerHelp: {
        palette: 'Базовые значения, из которых остальные токены берут свои.',
        semantic: 'Значения по назначению: для текста, фона, рамки. Темы переключают этот слой.',
        component: 'Значения одного компонента, взятые из семантики.',
        value:
          'Токены со своим значением, на которые никто не ссылается. Код берёт их напрямую, как шаги отступов и тени.',
      },
      crossing: {
        'skips-semantic': 'Компоненты в обход семантики',
        upward: 'Ссылки снизу вверх',
      },
      crossingHelp: {
        'skips-semantic':
          'Берут значение прямо из палитры. Если поменять семантический токен (например, фон акцента), эти компоненты не изменятся вместе с ним.',
        upward:
          'Нижний слой берёт значение у верхнего: палитра у семантики, семантика у компонента. Слои зависят друг от друга в обратную сторону.',
      },
    },
    code: {
      tab: 'Ваш код',
      lead: 'Добавьте папку приложения, построенного на этой дизайн-системе, или его репозиторий на GitHub. Код читается только в этой вкладке и никуда не отправляется.',
      check: 'Проверить код',
      progress: 'Чтение кода…',
      failed: 'Не удалось прочитать код',
      onTokens: 'На токенах',
      split: (fromTokens: number, byHand: number) =>
        `${num('ru', fromTokens)} из токенов · ${num('ru', byHand)} вписано вручную`,
      colors: (a: number, b: number) => `Цвета: ${num('ru', a)} из токенов, ${num('ru', b)} вручную`,
      sizes: (a: number, b: number) => `Размеры: ${num('ru', a)} из токенов, ${num('ru', b)} вручную`,
      read: (n: number) =>
        `прочитано ${count('ru', n, { one: 'файл', few: 'файла', many: 'файлов', other: 'файла' })}`,
      places: (n: number, files: number) =>
        `${count('ru', n, ruPlace)} в ${count('ru', files, { one: 'файле', few: 'файлах', many: 'файлах', other: 'файлах' })}`,
      replaceTitle: 'Заменить на токены',
      replaceLead:
        'Значения, вписанные вручную, для которых в системе есть токен. Токен подобран по свойству, состоянию и компоненту.',
      missingTitle: 'Каких токенов не хватает',
      missingLead:
        'Значения, вписанные вручную, для которых нет точного токена. Значение, которое встречается во многих местах, — кандидат в новый токен. Если оно встречается один раз, возьмите ближайший.',
      closest: (how: string) => `ближайший (${how}):`,
      nearest: 'ближайший',
      belongs: (group: string) => `новый токен — в группу ${group}`,
      suggest: 'Новый токен по шкале системы',
      suggestBetween: (a: string, b: string) => `между ${a} и ${b}`,
      suggestNote: 'Это предложение для команды дизайн-системы: в коде такого токена пока нет.',
      copyProposal: 'Скопировать предложение',
      proposalCopied: 'Предложение скопировано',
      proposal: (name: string, value: string, scale: string, a: string, b: string, places?: string) =>
        `Предложение для дизайн-системы: новый токен ${name} = ${value}.${places ? ` В продукте это значение вписано вручную: ${places}.` : ''} Это шаг шкалы ${scale} между ${a} и ${b}.`,
      variablesTitle: 'Переменные, которые надо исправить',
      typo: (s: string) => `такого токена нет; может быть, имелся в виду ${s}?`,
      unknown: 'такого токена в системе нет',
      deprecated: (r?: string) => (r ? `устарел, используйте ${r}` : 'устарел'),
      clean: 'Ничего не вписано вручную, сломанных переменных нет. Код целиком на токенах.',
      agent: 'Скопировать задание для агента',
      agentCopied: 'Задание скопировано',
      task: {
        head: 'Замени значения, вписанные вручную, на токены дизайн-системы. Остальное не меняй.',
        replace: 'Заменить:',
        missing: 'Точного токена нет; спроси команду дизайн-системы или возьми ближайший:',
        variables: 'Исправить переменные:',
        own: 'Заменить собственные переменные кода токенами системы:',
      },
      more: (n: number) => `и ещё ${num('ru', n)}`,
      ownTitle: 'Собственные переменные кода',
      ownLead:
        'Эти значения код берёт из собственных переменных, например из библиотеки прототипа. Рядом с каждой переменной — подходящий ей токен системы или ближайший, если точного нет.',
      ownDefined: (at: string) => `определена в ${at}`,
      ownNear: (how: string) => `точного токена нет; ближайший (${how})`,
      ownLayer: 'Скопировать CSS-переходник',
      ownLayerCopied: 'Переходник скопирован',
      ownLayerNote:
        'CSS, который заново объявляет эти переменные через токены системы. Подключите его после стилей прототипа, и прототип возьмёт значения системы без правок в вёрстке.',
      ownLayerHead: 'Сгенерировано Token Fix: переменные прототипа на токенах дизайн-системы.',
      ownLayerNone: (v: string, value: string, closest: string) =>
        `${v}: ${value}, точного токена нет; ближайший ${closest}`,
      ownLayerAlso: (token: string, n: number) =>
        `в ${count('ru', n, { one: 'месте', few: 'местах', many: 'местах', other: 'местах' })} соответствует ${token}`,
    },
    demo: {
      title: 'Попробуйте на коде',
      lead: 'Вставьте в поиск CSS, JSX или Tailwind. Пример на значениях этой дизайн-системы:',
      before: 'Вписано вручную',
      after: 'На токенах',
      use: 'Вставить этот пример',
    },
    snippet: {
      title: 'Ваш код на токенах',
      replaced: (n: number) =>
        n
          ? `${count('ru', n, { one: 'значение', few: 'значения', many: 'значений', other: 'значения' })} ${plural('ru', n, { one: 'заменено', few: 'заменены', many: 'заменено', other: 'заменены' })} на токены`
          : 'Заменять нечего',
      suggested: 'Точного токена нет, подставлен ближайший: проверьте',
      manual: 'значение задано числом, замените вручную',
      clean: 'В этом коде нет значений, вписанных вручную.',
      copy: 'Скопировать код',
      copied: 'Код скопирован',
      line: (n: number) => `строка ${num('ru', n)}`,
      closest: (words: string) => `ближайший, ${words}`,
    },
    card: {
      copyCss: 'Скопировать var()',
      copyRef: 'Скопировать {ссылку}',
      copied: 'Скопировано',
      deprecated: (replacement?: string | null) =>
        replacement ? `Устарел: используйте ${replacement}` : 'Устарел',
      values: 'Значения',
      everywhere: 'Везде',
      from: 'из',
      graph: 'Ссылки',
      graphHint: 'Сверху — откуда токен берёт значение. Снизу — токены, которые его используют.',
      usedBy: (n: number, all: number) =>
        `Его используют ${count('ru', n, ruToken)}${all > n ? `, а по цепочке — ${num('ru', all)}` : ''}`,
      unused: 'Другие токены его не используют.',
      sameValue: 'То же значение',
      file: 'Файл',
      inCss: 'В CSS',
      layer: 'Слой',
      layerOf: {
        palette: 'Палитра',
        semantic: 'Семантика',
        component: 'Компонент',
        value: 'Отдельное значение',
      },
      layerBy: { config: 'из настройки', name: 'по названиям в системе', references: 'по ссылкам — догадка' },
      compare: 'Сравнить с другой версией →',
    },
  },

  mcp: {
    tokens: 'Токены',
    agent: 'Агент',
    sources: { folder: 'Папка', npm: 'Пакет npm', github: 'GitHub' },
    sourcesAria: 'Где лежат токены',
    agentsAria: 'Агент',
    locationAria: 'Где лежат токены',
    refAria: 'Ветка, тег или коммит',
    hints: {
      folder: 'Папка с файлами токенов: DTCG, резолвер, JSON токенов или CSS.',
      npm: 'Опубликованный пакет с токенами. Без версии — последняя.',
      github: 'Публичный репозиторий или приватный, если у сервера задан GITHUB_TOKEN.',
    },
    where: {
      'claude-code':
        'Выполните в папке проекта. Добавьте --scope project, чтобы поделиться настройкой с командой через .mcp.json в репозитории.',
      'claude-desktop':
        'Выберите Настройки → Developer → Edit Config, и откроется claude_desktop_config.json. Добавьте в него этот фрагмент рядом с уже подключёнными серверами и перезапустите приложение.',
      cursor:
        'Сохраните как .cursor/mcp.json в проекте (или ~/.cursor/mcp.json для всех проектов) и включите сервер в Settings → MCP.',
      vscode: 'Сохраните как .vscode/mcp.json в проекте — Copilot Chat в режиме агента подхватит его сам.',
      windsurf: 'Добавьте в ~/.codeium/windsurf/mcp_config.json и обновите список MCP-серверов в Cascade.',
      codex: 'Добавьте в ~/.codex/config.toml.',
    },
    absolute:
      'Это приложение запускает серверы вне папки проекта, поэтому укажите полный путь, например /Users/you/project/tokens.',
    status: 'Нужен Node.js 20 или новее. Работает на вашем компьютере и только читает.',
    copy: 'Скопировать',
    copied: 'Скопировано',
  },
  qaPage: {
    title: 'Design QA · Specsure',
    description:
      'Сравните фрейм из Figma с готовой страницей: какие отступы, шрифты, цвета и размеры разошлись, рядом на одном экране. Две ссылки, ничего устанавливать не нужно.',
    lead: 'Вставьте ссылку на фрейм из Figma и адрес страницы. Через полминуты увидите, где вёрстка разошлась с макетом: отступы, шрифты, цвета, размеры.',
    how: 'Как это работает',
  },

  qa: {
    mockup: 'Макет',
    page: 'Страница',
    mockupPlaceholder: 'Ссылка на фрейм Figma или прототип',
    pagePlaceholder: 'Адрес страницы',
    keyPlaceholder: 'Ключ доступа Figma',
    keyNote: 'Нужен один раз. Хранится в этом браузере.',
    keyWhere: 'Где его взять',
    keyOn: 'Ключ хранится в этом браузере, Specsure с ним только читает макеты.',
    disconnect: 'Отключить Figma',
    connect: 'Подключить Figma',
    connected: 'Figma подключена',
    check: 'Сверить',
    cancel: 'Отменить',
    hint: 'Ссылку на фрейм даёт Figma: правой кнопкой по фрейму, Copy/Paste as, Copy link to selection. Вместо ссылки на фрейм можно вставить адрес прототипа в коде или перетащить на форму JSON фрейма, выгруженный любым плагином для Figma. Страница и прототип должны открываться без входа.',
    fileTitle: 'Выбрать JSON фрейма из плагина для Figma',
    fileClear: 'Убрать файл',
    fromFile: 'из файла',
    frameGot: (name: string, w: number) => `${name}, ${w} px`,
    steps: {
      figma: 'Читаю макет в Figma',
      proto: (w: number) => `Открываю прототип в окне ${w} px`,
      page: (w: number) => `Открываю страницу в окне ${w} px`,
      compare: 'Ищу отличия',
      report: 'Собираю отчёт',
    },
    errors: {
      frameEmpty: 'Вставьте ссылку на фрейм или адрес прототипа.',
      notFigma: 'Нужна ссылка на фрейм в Figma или адрес прототипа.',
      fileBad: 'В этом файле нет фрейма Figma.',
      wholeFile:
        'Это ссылка на весь файл. Нужна ссылка на один фрейм: правой кнопкой по фрейму, Copy link to selection.',
      pageEmpty: 'Вставьте адрес страницы.',
      pageBad: 'Это не похоже на адрес страницы.',
      local: 'Эта страница открыта только на вашем компьютере. Нужен адрес, который откроется у любого.',
      keyEmpty: 'Сначала вставьте ключ.',
      token: 'Figma не приняла ключ. Проверьте, что он скопирован целиком.',
      access:
        'Этот файл вам не открыт. Если он из Figma Community, сначала продублируйте его к себе и вставьте ссылку на копию.',
      node: 'В файле нет такого фрейма. Скопируйте ссылку заново.',
      render: 'Figma не отрисовала фрейм. Попробуйте через минуту.',
      figma: 'Figma не ответила. Попробуйте через минуту.',
      refused: 'Этот адрес нельзя открыть снаружи.',
      tall: (h: number) => `Страница длиннее ${h.toLocaleString('ru-RU')} px, такие пока не снимаются.`,
      busy: 'Сейчас снимается много страниц. Попробуйте через минуту.',
      limit: (min: number) => `Лимит снимков страниц на этот час исчерпан. Попробуйте через ${min} мин.`,
      load: 'Страница не открылась. Проверьте адрес.',
      time: 'Страница открывалась слишком долго.',
      server: 'Сервис снимков страниц не ответил. Попробуйте через минуту.',
      core: 'Сверка не удалась. Попробуйте ещё раз.',
    },
    stop: {
      title: 'Похоже, это разные продукты',
      found: (found: number, all: number) =>
        found === 0
          ? ['На странице не нашлось ни одного текста макета из ', String(all), '.']
          : [
              `На странице ${found % 10 === 1 && found % 100 !== 11 ? 'нашёлся' : 'нашлись'} `,
              String(found),
              ` ${found % 10 === 1 && found % 100 !== 11 ? 'текст' : found % 10 >= 2 && found % 10 <= 4 && !(found % 100 >= 12 && found % 100 <= 14) ? 'текста' : 'текстов'} макета из `,
              String(all),
              '.',
            ],
      advice:
        'Проверьте, что обе ссылки ведут на один экран. Если в макете вместо текстов стоят заглушки, отчёт можно открыть.',
      change: 'Изменить ссылки',
      open: 'Открыть отчёт',
    },
    mine: 'Ваши сверки',
    mineNote: 'Сверки хранятся в этом браузере.',
    frames: (n: number) =>
      `${n.toLocaleString('ru-RU')} ${n % 10 === 1 && n % 100 !== 11 ? 'фрейм' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'фрейма' : 'фреймов'}`,
    add: {
      note: (name: string) =>
        `Фрейм добавится в сверку «${name}». Если оставить адрес, он сверится с той же страницей.`,
      back: 'Вернуться к отчёту',
    },
    today: 'Сегодня',
    yesterday: 'Вчера',
    left: (n: number) => (n === 0 ? 'всё разобрано' : `осталось ${n.toLocaleString('ru-RU')}`),
    remove: 'Удалить',
    removeLabel: (name: string) => `Удалить сверку «${name}»`,
    example: {
      title: 'Пример отчёта',
      text: 'Слева список расхождений, в центре макет и страница рядом, справа числа и решение по каждому пункту.',
      open: 'Открыть пример',
      alt: 'Отчёт Design QA по лендингу Hydra: макет и страница рядом, обведён заголовок, набранный на странице другим шрифтом',
    },
    keyDialog: {
      title: 'Где взять ключ доступа Figma',
      steps: [
        ['Откройте настройки Figma, раздел ', 'Security', '.'],
        ['В блоке ', 'Personal access tokens', ' нажмите ', 'Generate new token', '.'],
        ['Оставьте один доступ, ', 'File content: Read only', ', и скопируйте ключ.'],
      ],
      note: 'Ключ только читает файлы, изменить в Figma он ничего не может.',
      settings: 'Открыть настройки Figma',
      close: 'Закрыть',
    },
  },
}

export const messages: Record<Lang, Messages> = { en, ru }
