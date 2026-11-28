import { existsSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Lista las fotos de public/fotos para mostrar dibujos donde todavía falten.
function listaDeFotos() {
  const carpeta = fileURLToPath(new URL('./public/fotos', import.meta.url))
  const modulo = '\0virtual:fotos'
  return {
    name: 'lista-de-fotos',
    resolveId: (id) => (id === 'virtual:fotos' ? modulo : null),
    load(id) {
      if (id !== modulo) return null
      const fotos = existsSync(carpeta) ? readdirSync(carpeta).filter((f) => f.endsWith('.webp')) : []
      return `export default ${JSON.stringify(fotos)}`
    },
    // En desarrollo, recarga la página al agregar o quitar una foto.
    configureServer(server) {
      const refrescar = (ruta) => {
        if (!ruta.endsWith('.webp')) return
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
  plugins: [react(), tailwindcss(), listaDeFotos()],
  server: {
    port: 5176,
  },
})
