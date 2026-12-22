# Páginas web de demostración para negocios

Tres aplicaciones con React, Vite y Tailwind: siete demos por rubro con pedidos y reservas por WhatsApp, y dos sitios de demostración pensados para enlazar con el portal de clientes de [EVENTRA](https://github.com/Alan-Cuenca/Eventra_Project).

---

## 🏛️ Proyectos Incluidos

### 1. [Portafolio de demos (`portafolio-demos`)](./portafolio-demos/)
* **Qué es:** Siete demos (calzado, ropa, pastelería, restaurante, clínica dental, barbería y gimnasio, eventos y hospedaje) y una página principal que las reúne.
* **Qué hace:** Catálogos, reservas y cotizaciones que dejan el mensaje de WhatsApp ya escrito.
* **Contenido:** Los negocios, productos y precios son ficticios. Las fotos se generaron con IA; ver [`CREDITOS.md`](./portafolio-demos/CREDITOS.md).
* **Puerto de Desarrollo:** `http://localhost:5177`

### 2. [Eventos Imperial Web (`eventos-imperial-web`)](./eventos-imperial-web/)
* **Identidad de Marca:** Recepciones de lujo, bodas de alta costura, gala y eventos corporativos de gran escala.
* **Estilo Visual:** *Liquid Glass*, tonos perla, malva y dorado champán, tipografía editorial con serifas clásicas y modales de conserjería flotante.
* **Puerto de Desarrollo:** `http://localhost:5175`
* **Integración SaaS:** Enlace directo de autoservicio hacia el portal de cliente EVENTRA (`/portal/eventos-imperial`).

### 3. [Helados La Catedral Web (`helados-la-catedral-web`)](./helados-la-catedral-web/)
* **Aviso:** Es una demo. No es el sitio oficial del negocio.
* **Identidad de Marca:** Tradición colonial, calidez artesanal, heladería histórica y catering para eventos sociales y festivales.
* **Estilo Visual:** Tonos crema, beige y terracota, cuadrícula Bento interactiva de historia y catálogo dinámico de sabores artesanales.
* **Puerto de Desarrollo:** `http://localhost:5174`
* **Integración SaaS:** Enlace directo de autoservicio hacia el portal de cliente EVENTRA (`/portal/helados-la-catedral`).

---

## 🚀 Puesta en Marcha

### Levantar el portafolio de demos
```bash
cd portafolio-demos
npm install
npm run dev
```
La aplicación iniciará en `http://localhost:5177`. Para activar los botones de WhatsApp, sigue su [README](./portafolio-demos/README.md).

### Levantar Eventos Imperial Web
```bash
cd eventos-imperial-web
npm install
npm run dev
```
La aplicación iniciará en `http://localhost:5175`.

### Levantar Helados La Catedral Web
```bash
cd helados-la-catedral-web
npm install
npm run dev
```
La aplicación iniciará en `http://localhost:5174`.

### Compilación para Producción
```bash
npm --prefix portafolio-demos run build
npm --prefix eventos-imperial-web run build
npm --prefix helados-la-catedral-web run build
```
