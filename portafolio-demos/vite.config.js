import { existsSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const ruta = (relativa) => fileURLToPath(new URL(relativa, import.meta.url))

// Cada carpeta de src/demos es una página propia: necesita también <rubro>/index.html.
const rubros = readdirSync(ruta('./src/demos'), { withFileTypes: true })
  .filter((entrada) => entrada.isDirectory())
  .map((entrada) => entrada.name)

const paginas = {
  portafolio: ruta('./index.html'),
  ...Object.fromEntries(rubros.map((rubro) => [rubro, ruta(`./${rubro}/index.html`)])),
}

// Lista las fotos de public/<rubro>/fotos para mostrar dibujos donde todavía falten.
function listaDeFotos() {
  const modulo = '\0virtual:fotos'
  const listar = () =>
    rubros.flatMap((rubro) => {
      const carpeta = ruta(`./public/${rubro}/fotos`)
      if (!existsSync(carpeta)) return []
      return readdirSync(carpeta)
        .filter((archivo) => archivo.endsWith('.webp'))
        .map((archivo) => `${rubro}/fotos/${archivo}`)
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

// https://vite.dev/config/
export default defineConfig({
  // Varias páginas HTML: una dirección que no existe da error, no muestra la principal.
  appType: 'mpa',
  plugins: [react(), tailwindcss(), listaDeFotos()],
  build: {
    rolldownOptions: { input: paginas },
  },
  server: {
    port: 5177,
  },
  preview: {
    port: 4177,
  },
})
