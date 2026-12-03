# Portafolio de demos

Una página principal y una demo por rubro, con pedidos por WhatsApp. Hecho con Vite, React y Tailwind. Las marcas, productos, precios y direcciones son ficticios. Autor: Alan Puruncajas.

| Página | Dirección | Qué la distingue |
|---|---|---|
| Principal | `/` | Tarjetas de cada demo y contacto |
| Calzado | `/calzado/` | Regla de tallas, bolsa de pedido |
| Ropa y boutique | `/ropa/` | Perchero deslizable, probador |
| Pastelería | `/pasteleria/` | "Arma tu pastel" con precio y fecha |

## Correr en tu computadora

```bash
npm install
cp .env.example .env.local
npm run dev
```

La página abre en `http://localhost:5177`. `npm run build` genera la carpeta `dist/` y `npm run preview` la muestra en `http://localhost:4177`.

## Número de WhatsApp

Se lee de `VITE_WHATSAPP_NUMBER`: código de país y número, sin `+` ni espacios. En Ecuador es `593` seguido del celular sin el `0` inicial. Lo usan la página principal y todas las demos.

- En tu computadora: en `.env.local`.
- En el hosting: en las variables de entorno. Cada vez que la cambies, **vuelve a desplegar**.

El número de `.env.example` es de ejemplo. Si la variable está vacía, en lugar de los botones aparece un aviso. Las variables `VITE_*` quedan visibles en el sitio publicado.

## Estructura

```text
index.html, calzado/, ropa/, pasteleria/   una página HTML por sitio
public/<rubro>/                            ícono y fotos de cada demo
src/plantilla/                             piezas comunes
src/portafolio/                            página principal
src/demos/<rubro>/
  datos.js      negocio, productos y textos
  tema.css      paleta y tipografía
  ficha.js      tarjeta en la página principal
  main.jsx, App.jsx, componentes/
```

La plantilla incluye `Plantilla` (aviso, `Encabezado`, `Pie` y botón flotante), `Catalogo`, `BotonWhatsApp` con mensaje prellenado, `Contacto` con `Mapa` de Google de ejemplo, `Dialogo` y `Opcion`.

## Agregar un rubro

1. Copia la carpeta de la demo más parecida a `src/demos/<rubro>/`.
2. Crea `<rubro>/index.html` copiando uno existente; cambia título, descripción, color, ícono y la ruta de `main.jsx`.
3. Edita `datos.js`, `tema.css` (colores, letra y radios) y `ficha.js`. Si la miniatura es nueva, agrégala en `src/portafolio/Miniatura.jsx`.
4. Dale su propio elemento protagonista: cambiar solo los colores no basta.
5. Si el servidor de desarrollo estaba abierto, reinícialo.

## Fotos

Mientras no haya fotos se ven dibujos propios en SVG. Para usar una, guárdala en `public/<rubro>/fotos/<id-del-producto>.webp`. Usa solo fotos propias o que tengas derecho a usar. La guía de calzado está en [`docs/guia-fotos-calzado.md`](docs/guia-fotos-calzado.md).

## Publicarlo

Es un sitio estático de varias páginas: sube el contenido de `dist/` a la raíz del dominio. No necesita reglas de redirección. Si se publica dentro de una subcarpeta, hay que ajustar las rutas.

## Letras

Barlow Condensed (calzado), Bodoni Moda (boutique) y Shrikhand (pastelería), con licencia OFL-1.1, instaladas con paquetes `@fontsource` y servidas desde el propio sitio. El resto usa la letra del sistema.
