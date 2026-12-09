import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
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

// Título, descripción, color e ícono de una demo, leídos de sus archivos de datos.
// Se escriben en el HTML de cada ruta para que los buscadores y las vistas previas de
// WhatsApp o redes (que no ejecutan JavaScript) vean la información de esa página.
function metaDeDemo(demo) {
  const leer = (archivo, patron) => {
    const archivoDemo = ruta(`./src/demos/${demo}/${archivo}`)
    return existsSync(archivoDemo) ? readFileSync(archivoDemo, 'utf8').match(patron)?.[1] : undefined
  }
  const pagina = (clave) => leer('textos.js', new RegExp(String.raw`export const pagina = \{[^}]*?${clave}:\s*'([^']*)'`, 's'))
  return {
    titulo: pagina('titulo'),
    descripcion: pagina('descripcion'),
    color: pagina('color'),
    icono: leer('datos.js', /logo:\s*'([^']*)'/),
  }
}

const escapar = (texto) => texto.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Cambia el contenido de una etiqueta del <head>; si el valor falta, la deja como está.
function ponerMeta(html, patron, valor, plantilla) {
  return valor ? html.replace(patron, plantilla(escapar(valor))) : html
}

function htmlDePagina(base, meta, direccion) {
  let html = base
  html = ponerMeta(html, /<title>.*?<\/title>/s, meta.titulo, (v) => `<title>${v}</title>`)
  html = ponerMeta(html, /<meta name="description" content="[^"]*" \/>/, meta.descripcion, (v) => `<meta name="description" content="${v}" />`)
  html = ponerMeta(html, /<meta property="og:title" content="[^"]*" \/>/, meta.titulo, (v) => `<meta property="og:title" content="${v}" />`)
  html = ponerMeta(html, /<meta property="og:description" content="[^"]*" \/>/, meta.descripcion, (v) => `<meta property="og:description" content="${v}" />`)
  html = ponerMeta(html, /<meta name="theme-color" content="[^"]*" \/>/, meta.color, (v) => `<meta name="theme-color" content="${v}" />`)
  html = ponerMeta(html, /<link rel="icon" type="image\/svg\+xml" href="[^"]*" \/>/, meta.icono, (v) => `<link rel="icon" type="image/svg+xml" href="${v}" />`)
  if (direccion) html = html.replace('</head>', `    <meta property="og:url" content="${escapar(direccion)}" />
  </head>`)
  return html
}

// Copia index.html a cada ruta, con los datos propios de esa página, para que los
// enlaces directos funcionen en cualquier hosting estático, incluso sin reglas de redirección.
function paginasEstaticas() {
  let sitio = ''
  let sitioUnico = ''
  return {
    name: 'paginas-estaticas',
    apply: 'build',
    configResolved(config) {
      const env = loadEnv(config.mode, process.cwd(), 'VITE_')
      sitio = (env.VITE_URL_SITIO ?? '').replace(/\/+$/, '')
      sitioUnico = demos.includes(env.VITE_SITIO) ? env.VITE_SITIO : ''
    },
    closeBundle() {
      const indice = ruta('./dist/index.html')
      if (!existsSync(indice)) return
      const base = readFileSync(indice, 'utf8')
      const url = (camino) => (sitio ? `${sitio}${camino}` : '')

      // Con VITE_SITIO la página de inicio es esa demo.
      writeFileSync(indice, htmlDePagina(base, sitioUnico ? metaDeDemo(sitioUnico) : {}, url('/')))
      for (const demo of demos) {
        mkdirSync(ruta(`./dist/demos/${demo}`), { recursive: true })
        writeFileSync(ruta(`./dist/demos/${demo}/index.html`), htmlDePagina(base, metaDeDemo(demo), url(`/demos/${demo}`)))
      }
      writeFileSync(ruta('./dist/404.html'), base)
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
