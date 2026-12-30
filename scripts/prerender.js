// Gera HTML estático por idioma, 404, sitemap e robots a partir do build do Vite.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const server = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href)
const template = await readFile(path.join(dist, 'index.html'), 'utf8')

const HEAD = '<!--app-head-->'
const HTML = '<!--app-html-->'
const LANG = 'lang="pt-BR"'
for (const marker of [HEAD, HTML, LANG]) {
  if (!template.includes(marker)) throw new Error(`Marcador ausente no index.html: ${marker}`)
}

// Funções no replace evitam que "$" no conteúdo seja interpretado.
const fill = (head, html, lang) =>
  template
    .replace(HEAD, () => head)
    .replace(HTML, () => html)
    .replace(LANG, () => `lang="${lang}"`)

for (const locale of server.LOCALES) {
  const { path: urlPath, htmlLang } = server.LOCALE_INFO[locale]
  const dir = path.join(dist, urlPath)
  await mkdir(dir, { recursive: true })
  await writeFile(path.join(dir, 'index.html'), fill(server.renderHead(locale), server.renderApp(locale), htmlLang))
}

const notFoundHead = '<title>Página não encontrada</title>\n  <meta name="robots" content="noindex" />'
const notFound = fill(notFoundHead, server.renderNotFound(), 'pt-BR')
  .replace(/<script type="module"[^>]*><\/script>/g, '')
await writeFile(path.join(dist, '404.html'), notFound)

await writeFile(path.join(dist, 'sitemap.xml'), server.renderSitemap(new Date().toISOString().slice(0, 10)))
await writeFile(path.join(dist, 'robots.txt'), server.renderRobots())
console.log('Páginas pré-renderizadas: /, /en/ e 404')
