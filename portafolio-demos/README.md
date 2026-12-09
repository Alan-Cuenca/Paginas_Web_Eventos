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

La página abre en `http://localhost:5177`. `npm run build` genera la carpeta `dist/`, `npm run preview` la muestra en `http://localhost:4177` y `npm run lint` revisa el código.

## Variables de entorno

| Variable | Para qué sirve |
|---|---|
| `VITE_WHATSAPP_NUMBER` | Número que recibe los mensajes: código de país y número, sin `+` ni espacios. En Ecuador es `593` seguido del celular sin el `0` inicial. |
| `VITE_PHONE_NUMBER` | Opcional. Número de los botones "Llamar". Vacío: usa el de WhatsApp. |
| `VITE_SITIO` | Opcional. Carpeta de una demo, para publicar solo ese sitio. Vacío: portafolio completo. |

En tu computadora van en `.env.local`; en el hosting, en las variables de entorno. Se leen al construir: **cada vez que cambies una, vuelve a construir o desplegar**. Todas las `VITE_*` quedan visibles en el sitio publicado.

El número de `.env.example` es de ejemplo. Sin número, los botones de WhatsApp se ocultan o muestran un aviso.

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
7. **Portada del navegador** ([`index.html`](index.html)): cambia el título, la descripción, el color y el ícono, que hoy son los del portafolio. Es lo que ven quienes comparten el enlace.
8. **Variables:** `VITE_WHATSAPP_NUMBER` con el número del cliente y `VITE_SITIO=<rubro>`. La demo queda como página de inicio.

Conviene hacerlo en una copia del proyecto o en una rama por cliente. En esa copia puedes borrar las otras carpetas de `src/demos/` y de `public/`; si no, sus archivos se publican aunque no se vean.

### Fotos

Mientras no haya fotos se ven dibujos propios en SVG. En calzado, ropa y pastelería, una foto guardada en `public/<rubro>/fotos/<id-del-producto>.webp` reemplaza al dibujo; ropa usa además `<id>-percha.webp` y pastelería `<id>-dentro.webp`. Las guías están en [`docs/guia-fotos-calzado.md`](docs/guia-fotos-calzado.md), [`docs/guia-fotos-ropa.md`](docs/guia-fotos-ropa.md) y [`docs/guia-fotos-pasteleria.md`](docs/guia-fotos-pasteleria.md). Las fotos de ropa y pastelería son de IA.

## Publicar en hosting estático

1. Define las variables de entorno.
2. `npm run build`.
3. Sube el contenido de `dist/` a la **raíz** del dominio.

En Netlify, Vercel o Cloudflare Pages: carpeta del proyecto `portafolio-demos`, comando `npm run build` y carpeta de salida `dist`.

Los enlaces directos como `/demos/calzado` funcionan porque la construcción copia `index.html` en cada ruta y genera `404.html`. Además se incluyen `public/_redirects` (Netlify) y `vercel.json` (Vercel).

Publicarlo dentro de una subcarpeta (por ejemplo, un sitio de proyecto en GitHub Pages) no está preparado: las rutas empiezan en `/`.

## Límites

- No hay pagos, cuentas ni base de datos: pedidos, reservas y cotizaciones se confirman por WhatsApp.
- El mapa se carga desde Google.
- El contenido se dibuja con JavaScript; no hay páginas pregeneradas para buscadores.

## Letras

Barlow Condensed, Bodoni Moda, Shrikhand, Young Serif, Lexend, Archivo Black y Marcellus, con licencia OFL-1.1, instaladas con paquetes `@fontsource` y servidas desde el propio sitio. La página principal y los textos corridos usan la letra del sistema.
