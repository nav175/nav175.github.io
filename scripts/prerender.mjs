// Keep the static GitHub Pages deployment crawlable without a runtime server.
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { build } from 'vite'

await build({
  logLevel: 'warn',
  build: {
    ssr: 'src/prerender.tsx',
    outDir: 'node_modules/.tmp/portfolio-ssr',
    copyPublicDir: false,
    rolldownOptions: { output: { entryFileNames: 'prerender.mjs' } },
  },
})
const { content, structuredData } = await import('../node_modules/.tmp/portfolio-ssr/prerender.mjs')
const html = await readFile('dist/index.html', 'utf8')
const mount = '<div id="root"></div>'
if (!html.includes(mount) || !content.includes('project-hyperspace')) throw new Error('Missing portfolio content')
const json = JSON.stringify(structuredData).replaceAll('<', '\\u003c')
// Fetch the main font with the page, so text doesn't shift when it arrives.
const font = (await readdir('dist/assets')).find(name => /^geist-latin-wght-normal.*\.woff2$/.test(name))
if (!font) throw new Error('Missing the main font')
const page = html
  .replace('<title>', () => '<link rel="preload" href="./assets/' + font + '" as="font" type="font/woff2" crossorigin />\n    <title>')
  .replace('</head>', () => '<script type="application/ld+json">' + json + '</script>\n  </head>')
  .replace(mount, () => '<div id="root">' + content + '</div>')
await writeFile('dist/index.html', page)
const modified = new Date().toISOString().slice(0, 10)
const sitemap = await readFile('dist/sitemap.xml', 'utf8')
await writeFile('dist/sitemap.xml', sitemap.replaceAll('</loc>', '</loc>\n    <lastmod>' + modified + '</lastmod>'))
console.log('Rendered portfolio and project metadata into dist/index.html')
