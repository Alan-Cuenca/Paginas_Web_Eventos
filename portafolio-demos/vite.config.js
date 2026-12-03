import { copyFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const ruta = (relativa) => fileURLToPath(new URL(relativa, import.meta.url))

// Cada carpeta de src/demos con ficha.js es una demo con su ruta: /demos/<carpeta>.
const demos = readdirSync(ruta('./src/demos'), { withFileTypes: true })
  .filter((entrada) => entrada.isDirectory() && existsSync(ruta(`./src/demos/${entrada.name}/ficha.js`)))
  .map((entrada) => entrada.name)

// Lista las fotos de public/<demo>/fotos para mostrar dibujos donde todavía falten.
function listaDeFotos() {
  const modulo = '\0virtual:fotos'
  const listar = () =>
    demos.flatMap((demo) => {
      const carpeta = ruta(`./public/${demo}/fotos`)
      if (!existsSync(carpeta)) return []
      return readdirSync(carpeta)
        .filter((archivo) => archivo.endsWith('.webp'))
        .map((archivo) => `${demo}/fotos/${archivo}`)
    })

  return {
    name: 'lista-de-fotos',
    resolveId: (id) => (id === 'virtual:fotos' ? modulo : null),
    load(id) {
      if (id !== modulo) return null
      return `export default ${JSON.stringify(listar())}`
    },
    // En desarrollo, recarga la página al agregar o quitar una foto.
    configureServer(server) {
      const refrescar = (archivo) => {
        if (!archivo.endsWith('.webp')) return
        const cargado = server.moduleGraph.getModuleById(modulo)
        if (cargado) server.moduleGraph.invalidateModule(cargado)
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', refrescar).on('unlink', refrescar)
    },
  }
}

// Copia index.html a cada ruta, para que los enlaces directos funcionen en
// cualquier hosting estático, incluso sin reglas de redirección.
function paginasEstaticas() {
  return {
    name: 'paginas-estaticas',
    apply: 'build',
    closeBundle() {
      const indice = ruta('./dist/index.html')
      if (!existsSync(indice)) return
      for (const demo of demos) {
        mkdirSync(ruta(`./dist/demos/${demo}`), { recursive: true })
        copyFileSync(indice, ruta(`./dist/demos/${demo}/index.html`))
      }
      copyFileSync(indice, ruta('./dist/404.html'))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), listaDeFotos(), paginasEstaticas()],
  server: {
    port: 5177,
  },
  preview: {
    port: 4177,
  },
})
