// Keep the static GitHub Pages deployment crawlable without a runtime server.
import { readFile, writeFile } from 'node:fs/promises'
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
const page = html
  .replace('</head>', () => '<script type="application/ld+json">' + json + '</script>\n  </head>')
  .replace(mount, () => '<div id="root">' + content + '</div>')
await writeFile('dist/index.html', page)
console.log('Rendered portfolio and project metadata into dist/index.html')
