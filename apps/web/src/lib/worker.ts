/// <reference lib="webworker" />
import type { Progress, RunRequest, RunResponse } from './types'

// Scanning and diffing run here so that thousands of tokens never freeze the page. Imported
// dynamically so that no chunk imports this entry file: Safari would evaluate it a second time.
const compare = import('./compare').then((m) => m.compare)
// A failed load is answered with each request below; handled here too, so it isn't also reported as uncaught.
compare.catch(() => {})
self.onmessage = async (e: MessageEvent<RunRequest>) => {
  const { id } = e.data
  const post = (r: RunResponse | Progress) => self.postMessage(r)
  let run: Awaited<typeof compare>
  try {
    run = await compare
  } catch {
    // The comparison's code didn't load (the connection, or a site updated since the page opened): an answer that
    // says so, in place of one that never comes.
    return post({ id, ok: false, error: 'The comparison’s code did not load', hint: 'load' })
  }
  try {
    post(await run(e.data, (progress) => post({ id, progress })))
  } catch (err) {
    post({ id, ok: false, error: err instanceof Error ? err.message : String(err) })
  }
}
