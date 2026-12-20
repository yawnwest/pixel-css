// Serves the built demo (dist-demo/) at /pixel-css/ for the visual tests. A plain Node server
// instead of `vite preview`: it also runs in the Linux container on top of a node_modules
// installed on macOS, where Vite's native binaries are missing.
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'

const root = join(import.meta.dirname, '../../dist-demo')
const base = '/pixel-css/'
const port = Number(process.env.PORT ?? 4173)

const types: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
}

createServer(async (req, res) => {
  const { pathname } = new URL(req.url ?? '/', 'http://localhost')
  if (!pathname.startsWith(base)) {
    res.writeHead(404).end()
    return
  }
  let file = normalize(join(root, pathname.slice(base.length)))
  if (!file.startsWith(root)) {
    res.writeHead(403).end()
    return
  }
  if (pathname.endsWith('/')) file = join(file, 'index.html')
  try {
    const body = await readFile(file)
    res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' })
    res.end(body)
  } catch {
    res.writeHead(404).end()
  }
}).listen(port, () => {
  console.log(`Demo served at http://localhost:${port}${base}`)
})
