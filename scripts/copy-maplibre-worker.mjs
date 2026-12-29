// Copies MapLibre's worker files into public/ under their original names.
// MapLibre 6 starts its worker from maplibre-gl-worker.mjs, which imports "./maplibre-gl-shared.mjs"
// by name; the bundler emits both with hashed names, so that import breaks. Serving untouched
// copies side by side keeps it working. Runs before `next dev` and `next build`.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const pkgDir = join(root, 'node_modules', 'maplibre-gl')
const { version } = JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8'))
const out = join(root, 'public', 'vendor', 'maplibre', version)

mkdirSync(out, { recursive: true })
for (const file of ['maplibre-gl-worker.mjs', 'maplibre-gl-shared.mjs']) {
  copyFileSync(join(pkgDir, 'dist', file), join(out, file))
}
console.log(`maplibre worker ${version} -> public/vendor/maplibre/${version}`)
