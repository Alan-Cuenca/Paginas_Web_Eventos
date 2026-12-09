# Portafolio de demos

Página principal de Alan Puruncajas, desarrollador full-stack en Ambato, y siete demos de páginas web por rubro, con pedidos y reservas por WhatsApp. Hecho con Vite, React y Tailwind. Los negocios, productos, precios, personas y direcciones de las demos son ficticios.

| Demo | Dirección | Qué la distingue |
|---|---|---|
| Calzado | `/demos/calzado` | Regla de tallas, catálogo con filtros y bolsa de pedido |
| Ropa y boutique | `/demos/ropa` | Perchero que se mece, prendas puestas y en percha, bolsa y probador |
| Pastelería y panadería | `/demos/pasteleria` | "Arma tu pastel" que se apila en pantalla y vitrina con cada producto entero y por dentro |
| Restaurante y cafetería | `/demos/restaurante` | Arma tu almuerzo, carta con precios y mesa que se llena de sillas |
| Clínica dental | `/demos/clinica-dental` | Cita en la portada, servicios, equipo y urgencias |
| Barbería y gimnasio | `/demos/barberia-gimnasio` | Dos negocios en uno: pizarra de precios, planes y clases |
| Eventos y hospedaje | `/demos/eventos-hospedaje` | Paisaje de portada, paquetes, galería y cotización |

La investigación de cada rubro está en [`docs/`](docs) (`investigacion-<rubro>.md`).

## Correr en tu computadora

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abre `.env.local` y escribe en `VITE_WHATSAPP_NUMBER` tu número de prueba (ver más abajo); si lo dejas vacío, los botones de WhatsApp muestran un aviso o se ocultan.

La página abre en `http://localhost:5177`. `npm run build` genera la carpeta `dist/`, `npm run preview` la muestra en `http://localhost:4177` y `npm run lint` revisa el código.

## Variables de entorno

| Variable | Para qué sirve |
|---|---|
| `VITE_WHATSAPP_NUMBER` | Número que recibe los mensajes: código de país y número, sin `+` ni espacios. En Ecuador es `593` seguido del celular sin el `0` inicial. |
| `VITE_PHONE_NUMBER` | Opcional. Número de los botones "Llamar". Vacío: usa el de WhatsApp. |
| `VITE_SITIO` | Opcional. Carpeta de una demo, para publicar solo ese sitio. Vacío: portafolio completo. |
| `VITE_URL_SITIO` | Opcional. Dirección pública con `https` y sin barra final (`https://ejemplo.com`). Agrega `og:url` a cada página al compartir el enlace. |

En tu computadora van en `.env.local`; en el hosting, en las variables de entorno. Se leen al construir: **cada vez que cambies una, vuelve a construir o desplegar**. Todas las `VITE_*` quedan visibles en el sitio publicado.

`.env.example` trae `VITE_WHATSAPP_NUMBER` vacío a propósito. Sin número, el botón flotante y la barra del celular se ocultan y los demás botones de WhatsApp muestran "WhatsApp aún no está configurado": nunca un enlace roto. Los archivos `.env` y `.env.local` están en `.gitignore` y no se suben a Git.

## Estructura

```text
index.html                 única página; las rutas las resuelve React
public/<rubro>/            ícono y fotos de cada demo
docs/                      investigación por rubro y guía de fotos
src/estilos.css            nombres comunes de colores, letras y radios
src/plantilla/             componentes comunes, tienda y utilidades
src/portafolio/            página principal (textos en datos.js)
src/demos/<rubro>/
  ficha.js, Miniatura.jsx  lámina en la vitrina de la página principal
  datos.js                 negocio, productos o servicios, horario, campos
  textos.js                textos de cada sección, enlaces y barra del celular
  tema.css                 paleta, tipografía y radios
  secciones.jsx            qué secciones lleva y en qué orden
  componentes/             piezas propias de esa demo
  README.md                notas de esa demo
```

Cada demo se descarga solo cuando alguien la abre. La página principal carga únicamente las fichas y miniaturas.

### Componentes de la plantilla

| Componente | Qué hace |
|---|---|
| `DemoLayout` | Tema, aviso de demo, `Encabezado` (4 formas), `Pie`, botón flotante y barra inferior del celular |
| `Portada` | Hero en 4 formas: dividida, centrada, lateral e inmersiva |
| `Catalogo`, `Filtros`, `Tarjeta` | Listas con filtros definidos por datos; tarjeta de producto, servicio, plan o persona |
| `Formulario` | Reservas, citas y cotizaciones definidas por datos, que arman el mensaje de WhatsApp |
| `Galeria`, `Preguntas`, `Puntos`, `Resenas` | Contenido; las reseñas salen siempre rotuladas como ejemplo |
| `Horarios`, `Mapa`, `Contacto` | Horario por día con "Abierto ahora" (hora de Ecuador) y mapa de Google |
| `BotonWhatsApp`, `WhatsAppFlotante` | Enlaces con mensaje prellenado |
| `tienda/` | Detalle con talla y color, y bolsa de pedido guardada en el navegador |

## Agregar una demo nueva

1. Copia la carpeta de la demo más parecida a `src/demos/<rubro>/` (el nombre será la dirección: `/demos/<rubro>`).
2. En `ficha.js` cambia `orden`, `marca`, `rubro`, `grupo`, `descripcion`, `mensaje` (ejemplo ficticio de lo que llega por WhatsApp) y `colores` (los mismos de `tema.css`: fondo, tinta, suave, acción, acción al pasar y texto sobre acción); dibuja `Miniatura.jsx`. La lámina debe caber en una pantalla de 375 × 812: si la descripción o el mensaje son muy largos, la siguiente lámina la tapa antes de leerla. Si el grupo es nuevo, agrégalo en `grupos` de [`src/portafolio/datos.js`](src/portafolio/datos.js).
3. En `tema.css` cambia el selector a `html[data-tema='<rubro>']` y define colores, letra y radios.
4. En `secciones.jsx` cambia `tema="<rubro>"`, elige las secciones y la forma del encabezado y la portada.
5. Reemplaza `datos.js` y `textos.js` (incluye `pagina.titulo`, `descripcion` y `color`).
6. Agrega `public/<rubro>/favicon.svg` y apunta a él en `negocio.logo`.
7. Si usas otra letra: `npm install @fontsource/<letra>` e impórtala en `secciones.jsx`.
8. Si usas la bolsa, cambia la clave de `useBolsa` para que no se mezcle con la de otra demo.
9. Reinicia `npm run dev`. La tarjeta y la ruta aparecen solas.

Que no sea otra demo con distintos colores: dale una portada o una sección que solo tenga sentido en ese rubro.

## Personalizar una demo para un cliente real

1. **Datos** (`datos.js`): nombre, dirección, correo, horario (`horario` y `semana`, donde 0 es domingo y `[]` es cerrado), productos o servicios y precios. `mapaBusqueda` es el texto que busca Google Maps: pon la dirección real.
2. **Aviso de demo:** deja `negocio.aviso: ''`. Desaparecen la franja superior, el texto "Sitio de demostración" del pie, los enlaces a otras demos y el rótulo "Ubicación de ejemplo".
3. **Textos** (`textos.js`): título y descripción de la página, preguntas, condiciones y cualquier frase que diga "ejemplo" o "demo". Las condiciones actuales son inventadas: confírmalas con el cliente. En salud, no prometas resultados.
4. **Reseñas:** quita `<Resenas>` de `secciones.jsx`. El componente rotula todo como ejemplo y no debe usarse con opiniones inventadas.
5. **Tema** (`tema.css`): colores de su marca. Revisa que el texto conserve un contraste mínimo de 4,5:1.
6. **Fotos y logo:** en `public/<rubro>/`. Usa solo imágenes propias o con permiso.
7. **Portada del navegador:** con `VITE_SITIO` definido, el título, la descripción, el color y el ícono de la página de inicio salen solos de `pagina` en `textos.js` y de `negocio.logo` en `datos.js`, también en el HTML (lo que ven quienes comparten el enlace). Revisa [`index.html`](index.html) solo si publicas el portafolio.
8. **Variables:** `VITE_WHATSAPP_NUMBER` con el número del cliente y `VITE_SITIO=<rubro>`. La demo queda como página de inicio.

Conviene hacerlo en una copia del proyecto o en una rama por cliente. En esa copia puedes borrar las otras carpetas de `src/demos/` y de `public/`; si no, sus archivos se publican aunque no se vean.

### Fotos

Mientras no haya fotos se ven dibujos propios en SVG. En calzado, ropa y pastelería, una foto guardada en `public/<rubro>/fotos/<id-del-producto>.webp` reemplaza al dibujo; ropa usa además `<id>-percha.webp` y pastelería `<id>-dentro.webp`. Las guías están en [`docs/guia-fotos-calzado.md`](docs/guia-fotos-calzado.md), [`docs/guia-fotos-ropa.md`](docs/guia-fotos-ropa.md) y [`docs/guia-fotos-pasteleria.md`](docs/guia-fotos-pasteleria.md). Las fotos de ropa y pastelería son de IA.

## Publicar en Cloudflare

Cloudflare sirve el sitio como archivos estáticos: no hay servidor que mantener. Hazlo desde tu cuenta; este proyecto no guarda ninguna clave. Hoy Cloudflare crea el sitio como un *Worker con archivos estáticos*; la configuración está en [`wrangler.jsonc`](wrangler.jsonc).

### Antes de publicar

- [ ] La rama que vas a publicar (normalmente `main`) está en GitHub **con `portafolio-demos/wrangler.jsonc`** y no incluye `.env` ni `.env.local` (`git status` no debe listarlos).
- [ ] `npm run build` termina sin errores ni advertencias.
- [ ] `npm run preview` abre la página principal y cada demo directamente, por ejemplo `http://localhost:4177/demos/calzado`, sin error 404.
- [ ] Tienes a mano tu número de WhatsApp con código de país, sin `+` ni espacios (por ejemplo `5939XXXXXXXX`).
- [ ] Revisaste [`CREDITOS.md`](CREDITOS.md): las fotos con licencia "pendiente" son de ejemplo y las demos lo avisan. Antes de usarlas para un cliente, resuelve esos pendientes.
- [ ] Sabes si la dirección final será un dominio propio o `*.workers.dev`.

### Pasos

1. Entra en [dash.cloudflare.com](https://dash.cloudflare.com), **Workers & Pages** → **Create application** → **From Git repository** → **Continue with GitHub**.
2. Autoriza a Cloudflare en tu cuenta de GitHub y elige este repositorio.
3. En **Set up your application**:

   | Campo | Valor |
   |---|---|
   | Project name | `paginas-web-eventos` (debe ser igual al `name` de `wrangler.jsonc`) |
   | Build command | `npm run build` |
   | Deploy command | `npx wrangler deploy` |
   | Root directory (en *Advanced settings*) | `portafolio-demos` |
   | Production branch | `main` |

4. En **Build variables** (no en las de ejecución) agrega `VITE_WHATSAPP_NUMBER` con tu número y `NODE_VERSION` con `22`. Si quieres, agrega también `VITE_URL_SITIO` con la dirección final (`https://tu-dominio.com`) y `VITE_PHONE_NUMBER` si el teléfono es otro. Se leen al construir: si las cambias después, hay que volver a desplegar.
5. Deja *API token* en "Create new token": Cloudflare lo crea y lo guarda; no hay que copiarlo.
6. **Deploy**. Al terminar te da una dirección `https://<proyecto>.<tu-subdominio>.workers.dev`.
7. Cada `git push` a la rama de producción publica de nuevo.

Los enlaces directos como `/demos/calzado` funcionan porque la construcción copia `index.html` en cada ruta (con el título y la descripción de esa demo) y porque `wrangler.jsonc` activa `single-page-application`: cualquier otra dirección muestra `index.html` y React dice "Esta página no existe". **No agregues un `public/_redirects` con `/* /index.html 200`:** Cloudflare lo rechaza ("bucle infinito") y el despliegue falla.

Las ramas y los pull requests se publican como vista previa con `npx wrangler preview`, que exige el bloque `"previews": {}` de `wrangler.jsonc`. Sin él, la vista previa falla con "Your Wrangler configuration is missing a `previews` block" aunque la producción funcione. Déjalo aunque esté vacío.

### Conectar un dominio propio

1. En el proyecto: **Settings → Domains & Routes → Add → Custom domain**.
2. Escribe el dominio (`tudominio.com` o `www.tudominio.com`).
3. Si el dominio ya está en Cloudflare, acepta el registro DNS que propone. Si está en otro proveedor, crea el registro CNAME que Cloudflare indica (hacia `<proyecto>.pages.dev`) o pasa los servidores de nombres a Cloudflare.
4. Espera a que el certificado HTTPS quede activo (minutos, a veces más).
5. Define `VITE_URL_SITIO=https://tudominio.com` y vuelve a desplegar.

### Después de publicar

Prueba en el celular, con datos móviles y no solo con el wifi:

- [ ] Abre la dirección principal y cada demo **pegando el enlace directo** (`/demos/calzado`, `/demos/ropa`, `/demos/pasteleria`, `/demos/restaurante`, `/demos/clinica-dental`, `/demos/barberia-gimnasio`, `/demos/eventos-hospedaje`). Ninguno debe dar 404 ni quedar en blanco.
- [ ] Recarga la página estando dentro de una demo: debe seguir ahí.
- [ ] Toca el botón de WhatsApp (flotante, barra inferior y los de cada sección): abre WhatsApp con el número correcto y el mensaje escrito. Si ves "WhatsApp aún no está configurado", falta la variable o hay que volver a desplegar.
- [ ] Revisa que carguen las imágenes en calzado, ropa, pastelería y restaurante, y que no se vean dibujos donde debería haber fotos.
- [ ] Gira el celular y confirma que no aparece desplazamiento horizontal.
- [ ] Comparte un enlace por WhatsApp y mira el título y la descripción de la vista previa. Aún no hay imagen de vista previa (`og:image`).
- [ ] Abre `/robots.txt` y `/favicon.svg`.

### Otro hosting estático

Netlify, Vercel o GitHub Pages en la raíz de un dominio: carpeta del proyecto `portafolio-demos`, comando `npm run build` y carpeta de salida `dist`. Cada ruta ya existe como archivo `index.html`, así que no hace falta regla de redirección; para Vercel se incluye `vercel.json`. Publicarlo dentro de una subcarpeta (por ejemplo, un sitio de proyecto en GitHub Pages) no está preparado: las rutas empiezan en `/`.

## Límites

- No hay pagos, cuentas ni base de datos: pedidos, reservas y cotizaciones se confirman por WhatsApp.
- El mapa se carga desde Google.
- El contenido se dibuja con JavaScript; no hay páginas pregeneradas para buscadores, solo el título, la descripción y las etiquetas Open Graph de cada ruta.
- No hay `sitemap.xml` ni imagen de vista previa (`og:image`): ambos necesitan la dirección definitiva.

## Letras y créditos

Todo lo que no es propio (letras y fotos de ejemplo) está en [`CREDITOS.md`](CREDITOS.md), con su fuente y licencia, y lo que sigue pendiente.

Barlow Condensed, Bodoni Moda, Shrikhand, Alfa Slab One, Lexend, Archivo Black y Marcellus, con licencia OFL-1.1, instaladas con paquetes `@fontsource` y servidas desde el propio sitio. La página principal y los textos corridos usan la letra del sistema.
