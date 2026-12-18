/**
 * One Design QA check in the browser: the frame from Figma by its link (the key stays here and goes only to Figma),
 * the page from the capture service, the core's comparison and the report's data, kept in this browser (store.ts).
 * The engine (the core's WebAssembly module and its helpers) loads from /qa/engine/ when a check starts.
 */
import type { Check, Frame } from './store'
import { putCheck } from './store'

/** Where the capture service is: a deployment sets PUBLIC_CAPTURE_URL; a local build uses the local server. */
export const CAPTURE_URL: string = import.meta.env.PUBLIC_CAPTURE_URL ?? 'http://localhost:8787'

interface Engine {
  peek(
    link: string,
    token: string,
  ): Promise<{ name: string; width: number; height: number; file: string; type: string }>
  readFrame(link: string, token: string): Promise<{ frame: FigmaFrame; png: Uint8Array; file: string }>
  readPrototype(
    server: string,
    url: string,
    size: { width: number; height: number; scheme: string },
    signal?: AbortSignal,
  ): Promise<{ frame: FigmaFrame; png: Uint8Array; file: string }>
  capture(
    server: string,
    url: string,
    size: { width: number; height: number; scheme: string },
    signal?: AbortSignal,
  ): Promise<{ page: unknown; png: Uint8Array }>
  check(
    frame: FigmaFrame,
    framePng: Uint8Array,
    page: unknown,
    pagePng: Uint8Array,
  ): Promise<{ m: unknown; r: unknown }>
  report(run: Record<string, unknown>): Promise<{
    pair: Frame['report']['pair']
    pairs: { en: Frame['report']['pair']; ru: Frame['report']['pair'] }
    frame: Blob
    page: Blob
    full: { w: number; h: number; tiles: [Blob, number][] } | null
  }>
  thumbnail(framePng: Uint8Array): Promise<Blob>
  textsFound(frame: FigmaFrame, m: unknown): { found: number; all: number }
  readFigmaJson(json: unknown): FigmaFrame[]
  drawFrame(frame: FigmaFrame): Promise<Uint8Array>
}
/** The frame as the engine reads it from Figma (specsure/frame@1), as far as this file looks into it. */
interface FigmaFrame {
  frame: { name: string; width: number; height: number }
}

let engine: Promise<Engine> | null = null
export function loadEngine(): Promise<Engine> {
  engine ??= import(/* @vite-ignore */ `${location.origin}/qa/engine/engine.mjs`) as Promise<Engine>
  engine.catch(() => {
    engine = null
  })
  return engine
}

export type Step = 'figma' | 'proto' | 'page' | 'compare' | 'report'

/** An error a person can act on: `code` names it (the engine's codes, and `link`, `local` from the page). */
export interface QaError extends Error {
  code?: string
  /** Set when the error came from the mockup's side (a prototype's page that didn't open). */
  side?: 'mockup'
  height?: number
  limit?: number
  /** Seconds until the capture service takes this address again (its hourly limit). */
  retryAfter?: number
}

/** The link's frame, before anything else is read: its file key and node, or why the link won't do. */
export function frameLink(
  link: string,
): { ok: true } | { ok: false; why: 'frameEmpty' | 'notFigma' | 'wholeFile' } {
  const s = link.trim()
  if (!s) return { ok: false, why: 'frameEmpty' }
  let u: URL
  try {
    u = new URL(s)
  } catch {
    return { ok: false, why: 'notFigma' }
  }
  if (!/(^|\.)figma\.com$/.test(u.hostname) || !/^\/(design|file|proto|board)\/[A-Za-z0-9]+/.test(u.pathname))
    return { ok: false, why: 'notFigma' }
  if (!u.searchParams.get('node-id')) return { ok: false, why: 'wholeFile' }
  return { ok: true }
}

/**
 * What the mockup field holds: a Figma frame, or a prototype in code by its page's address, or why neither will do.
 * A Figma address that isn't a frame stays a Figma error; any other public address is a prototype.
 */
export function mockupLink(link: string):
  | { ok: true; kind: 'figma' }
  | { ok: true; kind: 'prototype'; href: string }
  | {
      ok: false
      why: 'frameEmpty' | 'notFigma' | 'wholeFile' | 'local'
    } {
  const s = link.trim()
  const f = frameLink(s)
  if (f.ok) return { ok: true, kind: 'figma' }
  if (f.why !== 'notFigma') return f
  if (!/^[a-z]+:\/\//i.test(s) && !s.includes('.') && !/^localhost\b/i.test(s))
    return { ok: false, why: 'notFigma' }
  let host = ''
  try {
    host = new URL(/^[a-z]+:\/\//i.test(s) ? s : `https://${s}`).hostname
  } catch {}
  if (/(^|\.)figma\.com$/.test(host)) return { ok: false, why: 'notFigma' }
  const p = pageAddress(s)
  if (p.ok) return { ok: true, kind: 'prototype', href: p.href }
  return { ok: false, why: p.why === 'local' ? 'local' : 'notFigma' }
}

/**
 * A frame from a file. `png` is its picture at 2× when the file brings one; without it the check draws the frame from
 * its layers. `link` opens it in Figma when the file says where.
 */
export interface GivenFrame {
  frame: FigmaFrame
  png?: Uint8Array
  file: string
  link: string
}

/**
 * The frames in a Figma plugin's JSON: the Specsure plugin's (specsure/frame@1, specsure/frames@1, each with its
 * picture in pngBase64 when the plugin put it there), or any other plugin's, read by the engine (REST JSON or the
 * plugin API's fields), without pictures. Errors: `file-bad`, the file holds no Figma frame.
 */
export async function readFrameFile(file: Blob): Promise<GivenFrame[]> {
  const fail = (code: string) => Object.assign(new Error(code), { code }) as QaError
  let body: { schema?: string; frames?: unknown[] } & Record<string, unknown>
  try {
    body = JSON.parse(await file.text())
  } catch {
    throw fail('file-bad')
  }
  if (body?.schema !== 'specsure/frames@1' && body?.schema !== 'specsure/frame@1') {
    // another plugin's: the engine finds the frames in it
    const e = await loadEngine()
    return e.readFigmaJson(body).map((frame) => ({ frame, file: '', link: '' }))
  }
  const list = (body.schema === 'specsure/frames@1' ? body.frames : [body]) as Array<Record<string, unknown>>
  if (!Array.isArray(list) || !list.length) throw fail('file-bad')
  const out: GivenFrame[] = []
  for (const f of list) {
    const fr = f as {
      schema?: string
      frame?: { width?: number }
      nodes?: unknown
      pngBase64?: string
      source?: { fileKey?: string | null; nodeId?: string }
    }
    if (fr?.schema !== 'specsure/frame@1' || !Array.isArray(fr.nodes) || !fr.frame?.width)
      throw fail('file-bad')
    const png =
      typeof fr.pngBase64 === 'string' && fr.pngBase64
        ? new Uint8Array(await (await fetch(`data:image/png;base64,${fr.pngBase64}`)).arrayBuffer())
        : undefined
    const { pngBase64: _, ...frame } = fr
    const key = fr.source?.fileKey,
      node = fr.source?.nodeId
    out.push({
      frame: frame as unknown as FigmaFrame,
      png,
      file: '',
      link: key && node ? `https://www.figma.com/design/${key}/?node-id=${node.replace(/:/g, '-')}` : '',
    })
  }
  return out
}

/** The page's address, or why it won't do: the capture service opens only addresses anyone can open. */
export function pageAddress(
  url: string,
): { ok: true; href: string } | { ok: false; why: 'pageEmpty' | 'pageBad' | 'local' } {
  let s = url.trim()
  if (!s) return { ok: false, why: 'pageEmpty' }
  if (!/^[a-z]+:\/\//i.test(s)) s = `https://${s}`
  let u: URL
  try {
    u = new URL(s)
  } catch {
    return { ok: false, why: 'pageBad' }
  }
  if (u.protocol !== 'http:' && u.protocol !== 'https:') return { ok: false, why: 'pageBad' }
  const h = u.hostname.replace(/^\[|\]$/g, '')
  if (
    h === 'localhost' ||
    h.endsWith('.localhost') ||
    h.endsWith('.local') ||
    /^(127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|0\.0\.0\.0$|::1$)/.test(h) ||
    !h.includes('.')
  )
    return { ok: false, why: 'local' }
  return { ok: true, href: u.href }
}

/**
 * The window a page is captured in: as wide as the frame, as high as a screen of that width. A frame narrower than the
 * check's pages (a section, a card) is a part of a page: its page opens as wide as the others. A phone frame stays a
 * phone's window.
 */
function windowFor(frameWidth: number, base?: number) {
  const part = base !== undefined && frameWidth < base - 2 && !(frameWidth <= 480 && base >= 768)
  const width = part ? base : Math.min(2560, Math.max(320, Math.round(frameWidth)))
  return { width, height: width >= 1920 ? 1080 : width >= 768 ? 900 : 812 }
}

const hostOf = (url: string) => {
  try {
    return new URL(url).host
  } catch {
    return url
  }
}

/** The same page whatever its fragment or a trailing slash. */
const samePage = (a: string, b: string) => {
  const norm = (x: string) => {
    try {
      const u = new URL(x)
      u.hash = ''
      return u.href.replace(/\/+$/, '')
    } catch {
      return x
    }
  }
  return norm(a) === norm(b)
}

/** Below a fifth of the frame's texts found on the page, the links look like two different products. */
export const looksDifferent = (t: { found: number; all: number }) => t.all >= 5 && t.found / t.all < 0.2

const newId = () => `qa-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`

/**
 * Checks one frame and keeps it. In a new check; or, with `addTo`, in that check: with the screen of the same page,
 * whose capture it takes (no new capture), or as a new screen. `step` is told each stage with how far along it is
 * (0–1). The result is the kept check and where the new frame stands among its frames (the viewer's pair).
 */
export async function runCheck(
  input: { link: string; page: string; token: string; lang: 'en' | 'ru'; addTo?: Check; given?: GivenFrame },
  step: (s: Step, at: number, more?: { width: number }) => void,
  signal: AbortSignal,
): Promise<{ check: Check; frame: Frame; at: number }> {
  const stop = () => {
    if (signal.aborted) throw new DOMException('cancelled', 'AbortError')
  }
  const e = await loadEngine()
  stop()
  const mock = mockupLink(input.link)
  const base = input.addTo?.screens[0]?.width
  // a check's reports keep one language: a frame added to it takes the check's
  const lang = input.addTo?.lang ?? input.lang
  let read: { frame: FigmaFrame; png: Uint8Array; file: string; drawn?: boolean }
  if (input.given) {
    // a frame from a file: read already, its check named by the page's host; drawn when the file had no picture
    step('figma', 0.08)
    const { frame, png } = input.given
    read = png
      ? { frame, png, file: input.given.file || hostOf(input.page) }
      : { frame, png: await e.drawFrame(frame), file: input.given.file || hostOf(input.page), drawn: true }
  } else if (mock.ok && mock.kind === 'prototype') {
    // a prototype in code: its page opens as wide as the check's pages, a desktop's window when it is the first
    const size = windowFor(base ?? 1440)
    step('proto', 0.08, { width: size.width })
    try {
      read = await e.readPrototype(CAPTURE_URL, mock.href, { ...size, scheme: 'light' }, signal)
      // its home page is named as people call it (the host already names the check)
      if (read.frame.frame.name === read.file) read.frame.frame.name = lang === 'ru' ? 'Главная' : 'Home'
    } catch (err) {
      if ((err as Error)?.name !== 'AbortError') (err as QaError).side = 'mockup'
      throw err
    }
  } else {
    step('figma', 0.08)
    read = await e.readFrame(input.link, input.token)
  }
  const { frame, png: framePng, file } = read
  stop()
  const fw = frame.frame.width
  // a screen of this page that can take the frame: its capture is as wide as the frame or wider, not a phone's
  // frame on a desktop's page
  const si = (input.addTo?.screens ?? []).findIndex(
    (sc) => samePage(sc.url, input.page) && fw <= sc.width + 2 && !(fw <= 480 && sc.width >= 768),
  )
  const kept = si >= 0 ? input.addTo?.screens[si] : undefined
  let page: unknown
  let pagePng: Uint8Array
  let width: number
  if (kept) {
    step('page', 0.5, { width: kept.width })
    page = kept.page
    pagePng = new Uint8Array(await kept.png.arrayBuffer())
    width = kept.width
  } else {
    const size = windowFor(fw, base)
    step('page', 0.35, { width: size.width })
    ;({ page, png: pagePng } = await e.capture(CAPTURE_URL, input.page, { ...size, scheme: 'light' }, signal))
    width = size.width
  }
  stop()
  step('compare', 0.75)
  // the core takes a moment: let the step's words show first
  await new Promise((r) => setTimeout(r, 30))
  // a drawn picture is no ground for the pixel checks: the core goes by the layers alone
  const { m, r } = await e.check(frame, read.drawn ? new Uint8Array(0) : framePng, page, pagePng)
  stop()
  step('report', 0.9)
  const id = newId()
  const rep = await e.report({
    id,
    name: frame.frame.name,
    en: lang === 'en',
    figmaUrl: input.given ? input.given.link : input.link,
    frame,
    framePng,
    page,
    pagePng,
    m,
    r,
    full: !kept,
    drawn: !!read.drawn,
  })
  const thumb = await e.thumbnail(framePng)
  const pageThumb = kept ? kept.pageThumb : await e.thumbnail(pagePng)
  stop()
  const at = new Date().toISOString()
  const one: Frame = {
    id,
    at,
    name: frame.frame.name,
    figmaUrl: input.given ? input.given.link : input.link.trim(),
    items: rep.pair.items.length,
    texts: e.textsFound(frame, m),
    thumb,
    report: { pair: rep.pair, pairs: rep.pairs, frame: rep.frame, page: rep.page },
  }
  const screens = [...(input.addTo?.screens ?? [])]
  if (kept && si >= 0) screens[si] = { ...kept, frames: [...kept.frames, one] }
  else if (rep.full)
    screens.push({
      id: newId(),
      at,
      url: input.page.trim(),
      width,
      page,
      png: new Blob([pagePng as Uint8Array<ArrayBuffer>], { type: 'image/png' }),
      pageThumb,
      full: rep.full,
      frames: [one],
    })
  const check: Check = input.addTo
    ? { ...input.addTo, at, screens }
    : { id: newId(), at, file, lang: input.lang, screens }
  await putCheck(check)
  step('report', 1)
  // where the new frame stands among the check's frames, screen by screen
  const at0 = check.screens.flatMap((sc) => sc.frames).findIndex((f) => f.id === id)
  return { check, frame: one, at: at0 }
}
