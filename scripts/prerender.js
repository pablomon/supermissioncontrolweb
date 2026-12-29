// Escribe el contenido de cada página dentro del HTML que ha dejado `vite build`,
// para que llegue completo a buscadores y a quien no ejecute JavaScript.
//
// Va aparte y no como plugin en vite.config.js porque wrangler analiza ese fichero y
// el despliegue falla con lo que no entiende: ver el comentario que hay allí.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { build } from 'vite'

const EMPTY_ROOT = '<div id="root"></div>'
const root = new URL('../', import.meta.url)
const dist = new URL('dist/', root)
// Dentro de node_modules: es temporal y desde ahí se resuelve `react`.
const temp = new URL('node_modules/.prerender/', root)

try {
  // La misma compilación de Vite, para que las rutas de vídeos e imágenes salgan con
  // el mismo hash que en la del navegador.
  await build({
    root: fileURLToPath(root),
    logLevel: 'warn',
    build: {
      ssr: 'src/prerender.jsx',
      outDir: fileURLToPath(temp),
      emptyOutDir: true,
      copyPublicDir: false,
      rollupOptions: { output: { entryFileNames: 'prerender.js' } },
    },
  })

  const { llmsText, render } = await import(new URL('prerender.js', temp))
  for (const [file, content] of render()) {
    const path = new URL(file, dist)
    const html = await readFile(path, 'utf8')
    if (!html.includes(EMPTY_ROOT)) throw new Error(`${file}: no se encuentra ${EMPTY_ROOT}`)
    // Con una función: en una cadena, un «$'» del contenido se interpretaría.
    await writeFile(path, html.replace(EMPTY_ROOT, () => `<div id="root">${content}</div>`))
    console.log(`prerender: dist/${file}`)
  }

  await writeFile(new URL('llms.txt', dist), llmsText())
  console.log('prerender: dist/llms.txt')
} finally {
  await rm(temp, { recursive: true, force: true })
}
