---
name: diseno-demos
description: Reglas propias de Alan Puruncajas para diseñar, construir y revisar sitios web y demos (Vite + React + Tailwind). Cubre espacios, recursos, estilo, accesibilidad, contenido en español de Ecuador y el orden en que se usan las demás skills de diseño. Úsala SIEMPRE que se cree, rediseñe, mejore o revise una página, landing, catálogo o componente visual de este proyecto, antes que cualquier otra skill de diseño. Manda cuando otra skill diga algo distinto.
---

# Diseño de sitios y demos

## Prioridad cuando hay contradicciones

1. Lo que Alan pida en la conversación.
2. Esta skill.
3. La identidad ya definida del sitio (sus tokens y su documento de diseño, si lo tiene).
4. Las demás skills.

Estas reglas guían el trabajo; no autorizan cambios fuera de lo pedido. Si se pide solo revisar, se informa y no se edita. Si un sitio existente no cumple una regla, se reporta y se propone; no se rehace sin permiso.

## Orden de trabajo

| Paso | Skill | Qué se obtiene |
|---|---|---|
| 1. Dirección visual (sitio nuevo o rediseño) | `frontend-design` | Plan corto: 4 a 6 colores, tipografías, distribución y el elemento que hará reconocible a la marca. Mostrarlo antes de programar |
| 2. Construcción | Esta skill | Primero celular, luego escritorio |
| 3. Detalles táctiles y movimiento (si aplica) | `mobile-native`, `apple-design` | Solo lo que el sitio necesite |
| 4. Comprobación visual | Navegador a 375 px y 1280 px | Sin desborde horizontal ni errores en consola |
| 5. Revisión del código | `web-interface-guidelines` | Hallazgos con archivo y línea |
| 6. Calidad medida | `web-quality-audit` (y las específicas) | Rendimiento, accesibilidad y SEO |

Para un arreglo pequeño no se recorre todo: se aplica esta skill y se comprueba lo que cambió.

## Contradicciones ya resueltas

| Tema | Se hace así |
|---|---|
| Mayúsculas en títulos y botones | Mayúscula solo al inicio y en nombres propios, como en español. No usar el "Title Case" de las reglas de Vercel |
| Signos | Escribir "y", no "&". Abrir y cerrar `¿?` y `¡!`. La marca puede usar "&" si es parte de su nombre |
| Tipografía | Texto corrido: fuente del sistema, salvo que la identidad pida otra. Títulos: se puede elegir una fuente propia de la marca dentro del presupuesto |
| Espaciado entre letras | Ajustarlo solo en títulos grandes (hasta `-0.02em`); el texto corrido queda en 0 |
| Área táctil | Meta de 44×44 px en botones y controles. 24 px es solo el mínimo de WCAG 2.2 AA |
| Rebote y "deslizar para recargar" | En sitios que son un documento con scroll, no aplicar `overscroll-behavior: none` a toda la página |
| Movimiento | Por defecto, solo CSS y respuesta a acciones del usuario. No añadir librerías de animación sin un gesto que lo justifique |
| Vidrio translúcido | Solo en navegación y controles flotantes, nunca detrás de contenido largo |
| Extras de rendimiento y SEO | No añadir prerenderizado, service worker, `llms.txt` ni RUM sin que se pidan |
| Presentación inicial de `apple-design` y `mobile-native` | Si ya hay una tarea, ir directo a ella |

## Espacios

Se usa la escala de Tailwind. Preferir estos pasos y evitar valores sueltos como `p-[13px]`:

| Paso | 1 | 2 | 3 | 4 | 6 | 8 | 12 | 16 | 24 |
|---|---|---|---|---|---|---|---|---|---|
| Píxeles | 4 | 8 | 12 | 16 | 24 | 32 | 48 | 64 | 96 |

- **Contenedor:** `max-w-6xl mx-auto px-4 sm:px-6`. Todas las secciones comparten los mismos bordes.
- **Entre secciones:** `py-12 md:py-20`. La portada puede ser distinta.
- **Texto:** entre 45 y 75 caracteres por línea (`max-w-prose`).
- **Agrupación:** lo relacionado va más junto que lo no relacionado. El espacio dentro de un grupo es menor que el espacio entre grupos.
- **Cuadrículas:** una columna en celular, `gap-4` o `gap-6`. Sumar columnas solo si el contenido sigue siendo legible.
- **Bordes redondeados:** como máximo tres (control, tarjeta y píldora). No todo tiene que ir en una tarjeta.
- **Capas:** `z-10` flotantes, `z-20` encabezado, `z-50` diálogos. Sin valores arbitrarios.
- **Elementos fijos:** no deben tapar contenido ni el elemento con foco. Usar `scroll-margin-top` en los destinos de los enlaces y márgenes de zona segura en celular.
- **Alturas:** `svh` para la portada y `dvh` para paneles a pantalla completa.

## Recursos

Son metas iniciales para una landing o un catálogo. Si un sitio no puede cumplirlas, explicar por qué y cuánto se excede.

| Recurso | Meta |
|---|---|
| Imagen principal | 200 KB o menos |
| Cada foto de catálogo o galería | 80 KB o menos |
| Peso total de la primera carga | 1 MB o menos |
| JavaScript comprimido (gzip) | 100 KB o menos |
| CSS comprimido (gzip) | 15 KB o menos |
| Fuentes | Máximo 2 archivos y 100 KB en total, servidos por el sitio |
| LCP / INP / CLS | ≤ 2,5 s / ≤ 200 ms / ≤ 0,1 |

- Fotos en WebP o AVIF, con un ancho cercano al doble del tamaño al que se muestran. Usar `srcset` y `sizes` si el tamaño cambia mucho entre celular y escritorio.
- Toda `<img>` lleva `width` y `height`. Fuera de la primera pantalla, `loading="lazy"`. La imagen principal no es diferida y lleva `fetchPriority="high"`.
- Logos, íconos e ilustraciones en SVG cuando sea posible.
- Sin archivos sin uso en `public/` ni dependencias que no se importen. Antes de borrar, buscar referencias y preguntar.
- No cargar imágenes de otros servidores, ni siquiera como respaldo.
- Mapas y otros contenidos incrustados: carga diferida y con `title`.
- Los tamaños se miden con los archivos y con `npm run build`. LCP, INP y CLS solo se afirman con una medición; sin ella son hipótesis.

## Estilo

- Cada cliente tiene su propia identidad. Cambiar solo el color de una plantilla no basta: variar también tipografía, composición y el elemento principal según el rubro.
- Evitar el aspecto genérico: fondo crema por costumbre, tarjetas todas iguales, degradados de adorno, etiquetas en mayúsculas sobre cada título y animaciones de entrada en cada sección.
- Un solo elemento protagonista; lo demás acompaña.
- Colores, fuentes y sombras como variables en `@theme` de `index.css`. Sin colores hexadecimales escritos en los componentes. Los colores de producto van en el archivo de datos.
- Texto principal de 16 px o más y secundario de 14 px. Nada por debajo de 12 px. Campos de formulario de 16 px o más.
- Estados de reposo, `hover`, `active`, foco y deshabilitado. Los estados vacíos y de error dicen qué hacer.

## Accesibilidad mínima

- `lang="es-EC"`, un título principal claro y encabezados en orden.
- Enlace para saltar al contenido.
- Elementos nativos (`button`, `a`, `label`, `select`, `input`) antes que ARIA. Todo funciona con teclado.
- Foco visible (`:focus-visible`). Nunca quitarlo sin reemplazo.
- Contraste de 4,5:1 en texto normal; 3:1 en texto grande y controles. Comprobarlo, no estimarlo a ojo.
- La información no depende solo del color.
- `alt` descriptivo; `alt=""` en imágenes decorativas.
- Respetar `prefers-reduced-motion`; si hay vidrio, también `prefers-reduced-transparency`.
- No bloquear el zoom.
- Sin `transition-all`: indicar qué propiedades cambian.

## Contenido

- Español de Ecuador, tono cercano, de "tú", con frases cortas y sin jerga técnica.
- Los botones dicen lo que pasa: "Pedir por WhatsApp", no "Enviar".
- Precios y fechas con `Intl` y `es-EC` (moneda USD).
- **Demos:** marca, productos, direcciones, correos (`.example`) y teléfonos ficticios, con aviso visible de demostración. Sin marcas reales, logos ni fotos de terceros. Imágenes propias: SVG o degradados.
- **Sitios de un negocio real:** solo textos, fotos y logos que el cliente haya entregado o autorizado. No inventar testimonios, premios, cifras ni historia.

## Base técnica

- Vite + React + Tailwind, con las mismas versiones que los demás sitios del repositorio.
- Lo que cambia entre clientes se edita en pocos archivos: `src/data/` para productos y negocio, `@theme` para colores.
- Números, URL y datos de configuración salen de variables `VITE_*`, documentadas en `.env.example`. Si una variable opcional está vacía, su botón no se muestra o aparece un aviso claro.
- Las variables `VITE_*` quedan visibles en el sitio publicado: nunca poner claves ni secretos.
- Sin enlaces a `localhost` en `src/`.
- Cada demo nueva incluye un `README.md` que explica cómo personalizarla.
- Trabajar en una rama, con commits pequeños. No hacer push a `main` ni desplegar sin confirmación.

## Antes de dar por terminado

- [ ] `npm run build` termina bien y genera `dist/`.
- [ ] Revisado a 375 px y 1280 px, con menús y filtros probados.
- [ ] Sin desborde horizontal ni errores en consola.
- [ ] Recorrido con teclado y foco visible.
- [ ] Tamaños de imágenes, JS y CSS comparados con las metas.
- [ ] El informe separa lo medido, lo deducido del código y lo que no se pudo verificar (por ejemplo, un teléfono real o un lector de pantalla).
