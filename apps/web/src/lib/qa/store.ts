/**
 * Design QA's checks, kept in this browser (IndexedDB). A check is a site or a product (Hydra, a design system). It
 * holds screens: a page each (home, about, contacts), captured once at its address. A screen holds frames: the Figma
 * frames compared with its page, the whole screen and, when it helps, its parts (a header, a card, a footer). Nothing
 * leaves the browser; the report page (/tools/qa/check#<id>) reads a check from here.
 */

type Pair = { id: string; items: unknown[] } & Record<string, unknown>

export interface FrameReport {
  /** The viewer's pair object without its pictures (the engine's report.mjs builds it); its id is the frame's. */
  pair: Pair
  /** The same pair in both languages (its items' keys are the same in both); checks before 23 November have none. */
  pairs?: { en: Pair; ru: Pair }
  frame: Blob
  page: Blob
}

export interface Frame {
  id: string
  /** When it was checked, ISO 8601. */
  at: string
  /** The frame's name in Figma. */
  name: string
  figmaUrl: string
  /** How many items its report has. */
  items: number
  /** How many of the frame's texts the page has. */
  texts: { found: number; all: number }
  /** The frame's top, 464 × 290 px. */
  thumb: Blob
  report: FrameReport
}

export interface Screen {
  id: string
  /** When the page was captured, ISO 8601. */
  at: string
  url: string
  /** The window's width the page was captured in. */
  width: number
  /** The capture (specsure/page@1) and its picture at 2×: the screen's frames are all compared with it. */
  page: unknown
  png: Blob
  /** The page's top, 464 × 290 px. */
  pageThumb: Blob
  /** The whole page in tiles, for the viewer's «Whole page». */
  full: { w: number; h: number; tiles: [Blob, number][] }
  frames: Frame[]
}

export interface Check {
  id: string
  /** When a frame was last checked, ISO 8601. */
  at: string
  /** The Figma file's name. */
  file: string
  /** The reports' language. */
  lang: 'en' | 'ru'
  screens: Screen[]
}

export const frames = (c: Check) => c.screens.flatMap((s) => s.frames)

/** What a check is called: its frame's name while it has one, its Figma file's name once it has several. */
export const checkName = (c: Check) => {
  const all = frames(c)
  return all.length > 1 ? c.file : (all[0]?.name ?? c.file)
}

/** A screen named by its page: the address's path (with its query, if any), or its host for the home page. */
export function screenName(s: Screen) {
  try {
    const u = new URL(s.url)
    const path = decodeURIComponent(u.pathname).replace(/\/+$/, '')
    return (path || u.host) + u.search
  } catch {
    return s.url
  }
}

const DB = 'specsure-qa'
const STORE = 'checks'

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1)
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(STORE)) req.result.createObjectStore(STORE, { keyPath: 'id' })
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

function tx<T>(mode: IDBTransactionMode, run: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  return open().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        const t = db.transaction(STORE, mode)
        const req = run(t.objectStore(STORE))
        t.oncomplete = () => {
          db.close()
          resolve(req.result)
        }
        t.onerror = () => {
          db.close()
          reject(t.error)
        }
      }),
  )
}

const valid = (c: Check | undefined): c is Check =>
  !!c && Array.isArray(c.screens) && c.screens.some((s) => Array.isArray(s.frames) && s.frames.length)

/** Every check with at least one frame, the latest first. */
export async function listChecks(): Promise<Check[]> {
  const all = await tx<Check[]>('readonly', (s) => s.getAll() as IDBRequest<Check[]>)
  return all.filter(valid).sort((a, b) => (a.at < b.at ? 1 : a.at > b.at ? -1 : 0))
}

export const getCheck = (id: string) =>
  tx<Check | undefined>('readonly', (s) => s.get(id) as IDBRequest<Check | undefined>).then((c) =>
    valid(c) ? c : undefined,
  )
export const putCheck = (c: Check) => tx('readwrite', (s) => s.put(c))
export const deleteCheck = (id: string) => tx('readwrite', (s) => s.delete(id))

/** The viewer's decisions (src/qa/viewer.html keeps them under this key, by `<pair id>~<item key>`). */
const REVIEWS = 'specsure-viewer-sds-v5-reviews'

/** How many items of a check's frames have no decision yet. */
export function left(c: Check): number {
  let reviews: Record<string, string> = {}
  try {
    reviews = JSON.parse(localStorage.getItem(REVIEWS) || '{}') as Record<string, string>
  } catch {}
  let n = 0
  for (const f of frames(c)) {
    let decided = 0
    for (const [k, v] of Object.entries(reviews)) if (v && k.startsWith(`${f.id}~`)) decided++
    n += Math.max(0, f.items - decided)
  }
  return n
}
