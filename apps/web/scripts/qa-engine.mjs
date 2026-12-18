// Puts Design QA's engine where the site serves it, public/qa/engine/ (at /qa/engine/), from the @specsure/qa-engine
// package the site depends on. The engine is closed: the package has its own license, and the folder stays out of
// this repository (.gitignore).
//
// A folder that holds a local build of the engine (the internal repository's qa-engine/web/publish.mjs leaves a LOCAL
// file in it) is kept, so a build on the desk runs the engine being worked on. Vercel starts from a clean checkout and
// always takes the package's version.
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, resolve } from 'node:path'

const out = new URL('../public/qa/engine/', import.meta.url).pathname
const local = resolve(out, 'LOCAL')
if (existsSync(local)) {
  console.log(`qa-engine: the local build stays (${readFileSync(local, 'utf8').trim()})`)
} else {
  const pkg = dirname(createRequire(import.meta.url).resolve('@specsure/qa-engine/package.json'))
  const { version, files } = JSON.parse(readFileSync(resolve(pkg, 'package.json'), 'utf8'))
  rmSync(out, { recursive: true, force: true })
  mkdirSync(out, { recursive: true })
  for (const f of files) copyFileSync(resolve(pkg, f), resolve(out, f))
  console.log(`qa-engine: ${version} from the package → public/qa/engine/`)
}
