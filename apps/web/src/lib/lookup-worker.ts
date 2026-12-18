/// <reference lib="webworker" />
import type { LookupRequest, LookupResponse } from './lookup-types'

// The design system stays here between questions, so typing in the search never reloads it.
// Everything is imported dynamically: chunks loaded later must never import from this entry file,
// because Safari evaluates a worker's entry a second time when a chunk imports it, and the second
// copy replaces the handler with a session that has no design system open.
const ask = import('./lookup').then((m) => m.session())
// A failed load is answered with each question below; handled here too, so it isn't also reported as uncaught.
ask.catch(() => {})
self.onmessage = async (e: MessageEvent<LookupRequest>) => {
  const { id } = e.data
  const post = (r: LookupResponse) => self.postMessage(r)
  let answer: Awaited<typeof ask>
  try {
    answer = await ask
  } catch {
    // Token Fix's code didn't load: an answer that says so, in place of one that never comes.
    return post({ id, ok: false, error: 'Token Fix’s code did not load', hint: 'load' })
  }
  try {
    post(await answer(e.data))
  } catch (err) {
    post({ id, ok: false, error: err instanceof Error ? err.message : String(err) })
  }
}
