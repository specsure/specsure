import { Plus, X } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { type Lang, localePath } from '../i18n'
import { LangProvider, useLang, useT } from '../i18n/react'
import {
  frameLink,
  type GivenFrame,
  loadEngine,
  looksDifferent,
  mockupLink,
  pageAddress,
  type QaError,
  readFrameFile,
  runCheck,
  type Step,
} from '../lib/qa/run'
import { type Check, checkName, type Frame, frames, getCheck, left, listChecks } from '../lib/qa/store'
import { Keys, MOD } from './Results'

/**
 * Design QA's page: the mockup (a Figma frame's link, a prototype's address, or a frame's JSON from a Figma plugin,
 * chosen or dropped on the form) and the page's address, the Figma key when it is needed, the check's progress in the form's
 * action bar, and the checks kept in this browser as pictures. A first visit shows an example report.
 */
export default function QaHome({ lang }: { lang: Lang }) {
  return (
    <LangProvider lang={lang}>
      <Home />
    </LangProvider>
  )
}

const TOKEN = 'specsure.figma.token'
const readToken = () => {
  try {
    return localStorage.getItem(TOKEN) ?? ''
  } catch {
    return ''
  }
}

type FieldError = string | null

function Home() {
  const t = useT().qa
  const lang = useLang()
  const [link, setLink] = useState('')
  const [page, setPage] = useState('')
  const [token, setToken] = useState('')
  const [keyOpen, setKeyOpen] = useState(false)
  const [keyDraft, setKeyDraft] = useState('')
  const [keyError, setKeyError] = useState<FieldError>(null)
  const [keyBusy, setKeyBusy] = useState(false)
  const [frameErr, setFrameErr] = useState<FieldError>(null)
  const [pageErr, setPageErr] = useState<FieldError>(null)
  const [formErr, setFormErr] = useState<FieldError>(null)
  const [got, setGot] = useState('')
  const [run, setRun] = useState<{ step: Step; at: number; width?: number } | null>(null)
  const [stop, setStop] = useState<{ check: Check; frame: Frame; at: number } | null>(null)
  const [checks, setChecks] = useState<Check[] | null>(null)
  // a frame added from a report: the check it joins, its page's address filled in
  const [addTo, setAddTo] = useState<Check | null>(null)
  const [fromAt, setFromAt] = useState(0)
  // the frames of a plugin's JSON, in place of a link; and a file dragged over the form
  const [given, setGiven] = useState<GivenFrame[] | null>(null)
  const [dropping, setDropping] = useState(false)
  const fileInput = useRef<HTMLInputElement>(null)
  const cancel = useRef<AbortController | null>(null)
  const keyInput = useRef<HTMLInputElement>(null)
  const linkInput = useRef<HTMLInputElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    setToken(readToken())
    listChecks().then(setChecks, () => setChecks([]))
    const q = new URLSearchParams(location.search)
    const id = q.get('add')
    if (!id) return
    getCheck(id).then((c) => {
      if (!c) return
      setAddTo(c)
      // the page of the frame the report showed, or the check's first
      const at = Number(q.get('from'))
      const from = Number.isInteger(at) && at >= 0 && at < frames(c).length ? at : 0
      setFromAt(from)
      const sc = c.screens.find((s) => s.frames.some((f) => f.id === frames(c)[from]?.id)) ?? c.screens[0]
      setPage(sc?.url ?? '')
      setTimeout(() => linkInput.current?.focus(), 0)
    })
  }, [])

  const words = useCallback(
    (e: QaError): string => {
      const E = t.errors
      switch (e.code) {
        case 'link':
          return E.notFigma
        case 'token':
          return E.token
        case 'access':
          return E.access
        case 'node':
          return E.node
        case 'render':
          return E.render
        case 'page-refused':
        case 'page-bad':
          return E.refused
        case 'page-tall':
          return E.tall(e.limit ?? 30000)
        case 'page-busy':
          return E.busy
        case 'page-limit':
          return E.limit(Math.max(1, Math.ceil((e.retryAfter ?? 3600) / 60)))
        case 'page-load':
          return E.load
        case 'page-time':
          return E.time
        case 'server':
          return E.server
        case 'core':
          return E.core
        case 'file-bad':
          return E.fileBad
        default:
          return E.figma
      }
    },
    [t],
  )

  // the frame named under its link once Figma is connected: «Home, 1440 px»
  useEffect(() => {
    setGot('')
    if (!token || !frameLink(link).ok) return
    let live = true
    const timer = setTimeout(() => {
      loadEngine()
        .then((e) => e.peek(link.trim(), token))
        .then(
          (f) => {
            if (!live) return
            setGot(t.frameGot(f.name, f.width))
            setFrameErr(null)
          },
          (e: QaError) => {
            if (live && e.code && e.code !== 'figma') setFrameErr(words(e))
          },
        )
    }, 400)
    return () => {
      live = false
      clearTimeout(timer)
    }
  }, [link, token, t, words])

  const connect = async () => {
    const key = keyDraft.trim()
    if (!key) {
      setKeyError(t.errors.keyEmpty)
      return
    }
    setKeyBusy(true)
    setKeyError(null)
    try {
      const r = await fetch('https://api.figma.com/v1/me', { headers: { 'X-Figma-Token': key } })
      // A key made as the steps say has one scope, file content, and /v1/me wants a user scope: Figma answers such a
      // key 403 «Invalid scope», which still says it knows the key. A key it does not know is 401 «Invalid token».
      let known = r.ok
      if (r.status === 403) {
        const body = (await r.json().catch(() => ({}))) as { err?: string; message?: string }
        known = /scope/i.test(String(body.err ?? body.message ?? ''))
      }
      if (!known && (r.status === 401 || r.status === 403))
        throw Object.assign(new Error('token'), { code: 'token' })
      if (!known) throw Object.assign(new Error('figma'), { code: 'figma' })
      try {
        localStorage.setItem(TOKEN, key)
      } catch {}
      setToken(key)
      setKeyDraft('')
      setKeyOpen(false)
    } catch (e) {
      setKeyError(words(e as QaError))
    } finally {
      setKeyBusy(false)
    }
  }

  const disconnect = () => {
    try {
      localStorage.removeItem(TOKEN)
    } catch {}
    setToken('')
    setGot('')
    setKeyOpen(false)
  }

  const takeFile = async (file: File) => {
    try {
      const list = await readFrameFile(file)
      setGiven(list)
      setLink('')
      setGot('')
      setFrameErr(null)
    } catch (e) {
      setGiven(null)
      setFrameErr(words(e as QaError))
    }
  }

  const submit = async () => {
    if (run) return
    setFormErr(null)
    const f = given ? ({ ok: true, kind: 'file' } as const) : mockupLink(link)
    const p = pageAddress(page)
    setFrameErr(f.ok ? null : t.errors[f.why])
    setPageErr(p.ok ? null : t.errors[p.why])
    if (!f.ok || !p.ok) return
    // a prototype in code and a file need no Figma key
    if (f.kind === 'figma' && !token) {
      setKeyOpen(true)
      setTimeout(() => keyInput.current?.focus(), 0)
      return
    }
    const ac = new AbortController()
    cancel.current = ac
    setStop(null)
    setRun({ step: 'figma', at: 0.04 })
    try {
      // a file's frames one by one into one check, the widest first: a whole screen is captured, and its parts (a
      // header, a section) take that capture
      const jobs = given
        ? [...given]
            .sort((a, b) => b.frame.frame.width - a.frame.frame.width)
            .map((g) => ({ link: '', given: g }))
        : [{ link, given: undefined }]
      let into = addTo ?? undefined
      let first: { check: Check; frame: Frame; at: number } | null = null
      for (const job of jobs) {
        const done = await runCheck(
          { link: job.link, given: job.given, page: p.href, token, lang, addTo: into },
          (step, at, more) => setRun((r) => ({ step, at, width: more?.width ?? r?.width })),
          ac.signal,
        )
        into = done.check
        first ??= done
      }
      if (!first || !into) return
      const done = { ...first, check: into }
      setChecks((cs) => [done.check, ...(cs ?? []).filter((c) => c.id !== done.check.id)])
      if (looksDifferent(done.frame.texts)) {
        setRun(null)
        setStop(done)
        return
      }
      location.href = checkHref(lang, done.check.id, done.at)
    } catch (e) {
      const err = e as QaError
      setRun(null)
      if (err.name === 'AbortError') return
      const msg = words(err)
      if (
        err.side === 'mockup' ||
        ['link', 'token', 'access', 'node', 'render', 'figma'].includes(err.code ?? '')
      )
        setFrameErr(msg)
      else if (err.code?.startsWith('page')) setPageErr(msg)
      else setFormErr(msg)
    } finally {
      cancel.current = null
    }
  }

  // the file's frames in the mockup's field: «Home, 1440 px», or «3 фрейма: Home, About, Contacts»
  const one = given?.length === 1 ? given[0] : undefined
  const givenLabel = !given
    ? ''
    : one
      ? t.frameGot(one.frame.frame.name, Math.round(one.frame.frame.width))
      : `${t.frames(given.length)}: ${given.map((g) => g.frame.frame.name).join(', ')}`

  const status = run
    ? run.step === 'page'
      ? t.steps.page(run.width ?? 1440)
      : run.step === 'proto'
        ? t.steps.proto(run.width ?? 1440)
        : t.steps[run.step]
    : (formErr ?? '')

  return (
    <div className="qa">
      <form
        className={`window qa-form${run ? ' is-running' : ''}${dropping ? ' is-drop' : ''}`}
        noValidate
        onDragOver={(e) => {
          if (run || !e.dataTransfer.types.includes('Files')) return
          e.preventDefault()
          setDropping(true)
        }}
        onDragLeave={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDropping(false)
        }}
        onDrop={(e) => {
          const file = e.dataTransfer.files?.[0]
          if (run || !file) return
          e.preventDefault()
          setDropping(false)
          takeFile(file)
        }}
        onSubmit={(e) => {
          e.preventDefault()
          submit()
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
            e.preventDefault()
            submit()
          }
        }}
      >
        <label className="source qa-row">
          <span className="source__row">
            <span className="source__label qa-cap">{t.mockup}</span>
            <input
              ref={linkInput}
              className="source__input"
              type="url"
              value={given ? givenLabel : link}
              placeholder={t.mockupPlaceholder}
              autoComplete="off"
              spellCheck={false}
              readOnly={!!run || !!given}
              onChange={(e) => {
                setLink(e.target.value)
                setFrameErr(null)
              }}
            />
            {got && !frameErr && !given && <span className="qa-got">{got}</span>}
            {given && <span className="qa-got">{t.fromFile}</span>}
            {given ? (
              <button
                type="button"
                className="ghost qa-file"
                aria-label={t.fileClear}
                title={t.fileClear}
                disabled={!!run}
                onClick={() => {
                  setGiven(null)
                  linkInput.current?.focus()
                }}
              >
                <X size={20} strokeWidth={1.5} aria-hidden />
              </button>
            ) : (
              !run && (
                <button
                  type="button"
                  className="ghost qa-file"
                  aria-label={t.fileTitle}
                  title={t.fileTitle}
                  onClick={() => fileInput.current?.click()}
                >
                  <Plus size={20} strokeWidth={1.5} aria-hidden />
                </button>
              )
            )}
            <input
              ref={fileInput}
              type="file"
              accept=".json,application/json"
              hidden
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) takeFile(file)
                e.target.value = ''
              }}
            />
          </span>
          {frameErr && <span className="source__meta source__error qa-err">{frameErr}</span>}
        </label>
        {keyOpen && !token && (
          <div className="source qa-key">
            <input
              ref={keyInput}
              type="password"
              value={keyDraft}
              placeholder={t.keyPlaceholder}
              aria-label={t.keyPlaceholder}
              autoComplete="off"
              spellCheck={false}
              onChange={(e) => {
                setKeyDraft(e.target.value)
                setKeyError(null)
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.metaKey && !e.ctrlKey) {
                  e.preventDefault()
                  e.stopPropagation()
                  connect()
                }
              }}
            />
            <button type="button" className="ghost ghost--strong" disabled={keyBusy} onClick={connect}>
              {t.connect}
            </button>
            <span className="qa-small">
              {keyError ? (
                <span className="source__error">{keyError}</span>
              ) : (
                <>
                  {t.keyNote}{' '}
                  <button type="button" className="inline-link" onClick={() => dialog.current?.showModal()}>
                    {t.keyWhere}
                  </button>
                </>
              )}
            </span>
          </div>
        )}
        {keyOpen && token && (
          <div className="source qa-key">
            <span className="qa-small">{t.keyOn}</span>
            <button type="button" className="ghost" onClick={disconnect}>
              {t.disconnect}
            </button>
          </div>
        )}
        <label className="source qa-row">
          <span className="source__row">
            <span className="source__label qa-cap">{t.page}</span>
            <input
              className="source__input"
              type="url"
              value={page}
              placeholder={t.pagePlaceholder}
              autoComplete="off"
              spellCheck={false}
              readOnly={!!run}
              onChange={(e) => {
                setPage(e.target.value)
                setPageErr(null)
              }}
            />
          </span>
          {pageErr && <span className="source__meta source__error qa-err">{pageErr}</span>}
        </label>
        <footer className="actionbar qa-bar">
          {!run && (
            <button
              type="button"
              className={`ghost${token ? ' qa-on' : ''}`}
              aria-expanded={keyOpen}
              onClick={() => {
                setKeyOpen((o) => !o)
                if (!token) setTimeout(() => keyInput.current?.focus(), 0)
              }}
            >
              {token && (
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                  <path
                    d="M2.5 6.5 5 9l4.5-5.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
              {token ? t.connected : t.connect}
            </button>
          )}
          <span className={`actionbar__status${formErr && !run ? ' source__error' : ''}`} role="status">
            {status}
          </span>
          {run && (
            <button type="button" className="ghost" onClick={() => cancel.current?.abort()}>
              {t.cancel}
            </button>
          )}
          <button type="submit" className="ghost ghost--strong" disabled={!!run}>
            {t.check} <Keys keys={[MOD, '↵']} />
          </button>
          <span className="qa-load" aria-hidden="true">
            <i style={{ width: run ? `${Math.round(run.at * 100)}%` : '0%' }} />
          </span>
        </footer>
      </form>
      {addTo ? (
        <p className="qa-small qa-hint">
          {t.add.note(checkName(addTo))}{' '}
          <a className="inline-link" href={checkHref(lang, addTo.id, fromAt)}>
            {t.add.back}
          </a>
        </p>
      ) : (
        !link && !page && !run && <p className="qa-small qa-hint">{t.hint}</p>
      )}

      {stop && (
        <Stop
          done={stop}
          onChange={() => {
            setStop(null)
            linkInput.current?.focus()
          }}
        />
      )}

      {!addTo && checks && checks.length > 0 && !stop && <Checks checks={checks} />}
      {!addTo && checks && checks.length === 0 && !stop && <Example />}

      <dialog
        className="qa-dialog"
        ref={dialog}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => e.key === 'Escape' && dialog.current?.close()}
      >
        <div className="qa-dialog__in">
          <header className="qa-dialog__head">
            <h2>{t.keyDialog.title}</h2>
            <button
              type="button"
              className="ghost"
              aria-label={t.keyDialog.close}
              onClick={() => dialog.current?.close()}
            >
              ✕
            </button>
          </header>
          <ol className="qa-steps">
            {t.keyDialog.steps.map((parts) => (
              <li key={parts.join('')}>{parts.map((p, i) => (i % 2 ? <b key={p}>{p}</b> : p))}</li>
            ))}
          </ol>
          <p className="qa-small">{t.keyDialog.note}</p>
          <a
            className="inline-link"
            href="https://www.figma.com/settings"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.keyDialog.settings}
          </a>
        </div>
      </dialog>
    </div>
  )
}

/** The report's page; with `at`, open at that frame (its place among the check's frames). */
const checkHref = (lang: Lang, id: string, at?: number) =>
  `${localePath(lang, '/tools/qa/check')}#${encodeURIComponent(id)}${at !== undefined && at > 0 ? `/${at}` : ''}`

/** A Blob shown as a picture, its address freed when the picture goes. */
function useUrl(blob: Blob | undefined) {
  const url = useMemo(() => (blob ? URL.createObjectURL(blob) : ''), [blob])
  useEffect(() => () => (url ? URL.revokeObjectURL(url) : undefined), [url])
  return url
}

function Stop({
  done,
  onChange,
}: {
  done: { check: Check; frame: Frame; at: number }
  onChange: () => void
}) {
  const t = useT().qa
  const lang = useLang()
  const screen = done.check.screens.find((s) => s.frames.some((f) => f.id === done.frame.id))
  const frame = useUrl(done.frame.thumb)
  const page = useUrl(screen?.pageThumb)
  const parts = t.stop.found(done.frame.texts.found, done.frame.texts.all)
  return (
    <section className="qa-stop" aria-labelledby="qa-stop-title">
      <h2 id="qa-stop-title">{t.stop.title}</h2>
      <div className="qa-pair">
        <figure>
          <img className="qa-pic" src={frame} alt="" />
          <figcaption>{t.mockup}</figcaption>
        </figure>
        <figure>
          {page ? <img className="qa-pic" src={page} alt="" /> : <span className="qa-pic" />}
          <figcaption>{t.page}</figcaption>
        </figure>
      </div>
      <p>
        {parts.map((p, i) =>
          // biome-ignore lint/suspicious/noArrayIndexKey: the sentence's parts are fixed and never reorder
          i % 2 ? <b key={i}>{p}</b> : p,
        )}{' '}
        {t.stop.advice}
      </p>
      <div className="qa-acts">
        <button type="button" onClick={onChange}>
          {t.stop.change}
        </button>
        <button
          type="button"
          className="ghost"
          onClick={() => location.assign(checkHref(lang, done.check.id, done.at))}
        >
          {t.stop.open}
        </button>
      </div>
    </section>
  )
}

function Checks({ checks }: { checks: Check[] }) {
  const t = useT().qa
  return (
    <section aria-labelledby="qa-mine">
      <h2 className="qa-h" id="qa-mine">
        {t.mine}
      </h2>
      <div className="qa-grid">
        {checks.map((c) => (
          <Tile key={c.id} check={c} />
        ))}
      </div>
      <p className="qa-small qa-note">{t.mineNote}</p>
    </section>
  )
}

function Tile({ check }: { check: Check }) {
  const t = useT().qa
  const lang = useLang()
  const all = frames(check)
  const pic = useUrl(all[0]?.thumb)
  const when = useMemo(() => day(check.at, lang, t.today, t.yesterday), [check.at, lang, t])
  return (
    <a className="qa-tile" href={checkHref(lang, check.id)}>
      <img className="qa-pic" src={pic} alt="" />
      <span>
        <b>{checkName(check)}</b>
        <span>
          {when} · {all.length > 1 ? `${t.frames(all.length)} · ` : ''}
          {t.left(left(check))}
        </span>
      </span>
    </a>
  )
}

/** «Сегодня», «Вчера» or the date: «19 ноября», «November 19». */
function day(iso: string, lang: Lang, today: string, yesterday: string) {
  const d = new Date(iso)
  const start = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime()
  const days = Math.round((start(new Date()) - start(d)) / 86400000)
  if (days === 0) return today
  if (days === 1) return yesterday
  return d.toLocaleDateString(lang === 'ru' ? 'ru-RU' : 'en-US', { day: 'numeric', month: 'long' })
}

function Example() {
  const t = useT().qa
  const lang = useLang()
  const href = localePath(lang, '/tools/qa/example')
  return (
    <section aria-labelledby="qa-example">
      <div className="qa-ex-head">
        <div>
          <h2 className="qa-h" id="qa-example">
            {t.example.title}
          </h2>
          <p>{t.example.text}</p>
        </div>
        <button type="button" onClick={() => location.assign(href)}>
          {t.example.open}
        </button>
      </div>
      <a className="qa-ex" href={href}>
        <img
          src={lang === 'ru' ? '/qa/example-shot.ru.webp' : '/qa/example-shot.en.webp'}
          alt={t.example.alt}
          width={1440}
          height={900}
        />
      </a>
    </section>
  )
}
