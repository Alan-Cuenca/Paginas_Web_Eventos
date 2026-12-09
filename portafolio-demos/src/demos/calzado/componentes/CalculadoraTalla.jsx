import { useEffect, useId, useRef, useState } from 'react';
import BotonWhatsApp from '../../../plantilla/BotonWhatsApp';
import Opcion from '../../../plantilla/Opcion';
import { negocio, productos } from '../datos';
import { largos } from '../textos';
import { leerCm, tallaPara } from '../utils/tallas';
import DibujoPie from './DibujoPie';
import { Huella } from './Huellas';

const grupos = {
  adulto: { nombre: 'Adulto', otro: 'nino', desde: 20, hasta: 29, inicio: 24 },
  nino: { nombre: 'Niño', otro: 'adulto', desde: 13, hasta: 21, inicio: 17 },
};

const demostracion = ['1. Apoya el talón', '2. Marca la punta', '3. Mide hasta la marca'];

// Lo último que se midió, para no volver a pedirlo al abrir un producto.
let recordado = { grupo: 'adulto', texto: '' };

const boton =
  'flex min-h-12 w-full cursor-pointer items-center justify-center rounded-control bg-acento px-4 py-2 text-center font-bold text-sobre-acento hover:bg-campo active:bg-campo';

function mensaje({ estado, siguiente }, grupo) {
  const quien = grupos[grupo].nombre.toLowerCase();
  if (estado === 'vacio') return 'Desliza o escribe tu medida y aquí aparece tu talla.';
  if (estado === 'error') return 'Escribe la medida en centímetros, por ejemplo 24,5.';
  if (estado === 'menor') return `Ese pie es más corto que nuestras tallas de ${quien}.`;
  if (estado === 'mayor') return `Ese pie es más largo que nuestras tallas de ${quien}.`;
  if (siguiente) return `¡Esa es! Va justa: si usas medias gruesas, prueba la ${siguiente}.`;
  return '¡Esa es! Con un poquito de espacio para los dedos.';
}

// Sin "producto" es la de la guía de tallas; con producto, la ayuda dentro de su ventana.
export default function CalculadoraTalla({ producto, onUsar, onVer }) {
  const id = useId();
  const fijo = producto && (producto.categoria === 'nino' ? 'nino' : 'adulto');
  const [grupo, setGrupo] = useState(fijo ?? recordado.grupo);
  const [texto, setTexto] = useState(!fijo || fijo === recordado.grupo ? recordado.texto : '');
  const [vuelta, setVuelta] = useState(0);
  const caja = useRef(null);

  // En la ventana del producto se abre debajo de las tallas: se acerca para que se vea.
  useEffect(() => {
    if (fijo) caja.current.scrollIntoView({ block: 'nearest' });
  }, [fijo]);

  const datos = grupos[grupo];
  const filas = largos[grupo];
  const cm = leerCm(texto);
  const resultado = tallaPara(filas, cm);
  const { estado, talla } = resultado;
  const medido = Number.isFinite(cm);
  const enRango = medido ? Math.min(Math.max(cm, datos.desde), datos.hasta) : datos.inicio;
  const indice = talla ? resultado.indice : estado === 'menor' ? 0 : estado === 'mayor' ? filas.length - 1 : 4;
  const modelos = talla ? productos.filter((p) => p.tallas.includes(talla)).length : 0;

  function medir(nuevoTexto, nuevoGrupo = grupo) {
    recordado = { grupo: nuevoGrupo, texto: nuevoTexto };
    setTexto(nuevoTexto);
    setGrupo(nuevoGrupo);
    setVuelta(0);
  }

  return (
    <div ref={caja} className={`grid grid-cols-1 gap-4 ${producto ? '' : 'md:grid-cols-2 md:gap-6'}`}>
      <div className="space-y-3">
        {!fijo && (
          <fieldset>
            <legend className="sr-only">¿Para quién es la talla?</legend>
            <div className="flex gap-2">
              {Object.entries(grupos).map(([clave, g]) => (
                <Opcion key={clave} name={`${id}grupo`} value={clave} checked={grupo === clave} onChange={() => medir(texto, clave)}>
                  {g.nombre}
                </Opcion>
              ))}
            </div>
          </fieldset>
        )}

        <div className="rounded-tarjeta bg-superficie p-3">
          <DibujoPie cm={enRango} vacio={!medido} vuelta={vuelta} />
          <div className="flex min-h-11 items-center justify-between gap-2">
            <p aria-hidden="true" className="grid font-semibold">
              {vuelta > 0 &&
                demostracion.map((paso, i) => (
                  <span key={`${vuelta}-${i}`} className="leyenda col-start-1 row-start-1 opacity-0" style={{ '--i': i }}>
                    {paso}
                  </span>
                ))}
            </p>
            <button
              type="button"
              onClick={() => setVuelta((v) => v + 1)}
              className="hidden min-h-11 shrink-0 cursor-pointer items-center rounded-control px-2 font-semibold underline motion-safe:inline-flex"
            >
              Ver cómo se mide
            </button>
          </div>
        </div>

        <div>
          <label htmlFor={`${id}cm`} className="block font-semibold">
            Largo del pie en centímetros
          </label>
          <div className="mt-2 flex items-center gap-3">
            <input
              type="range"
              min={datos.desde}
              max={datos.hasta}
              step="0.1"
              value={enRango}
              onChange={(e) => medir(e.target.value.replace('.', ','))}
              aria-label="Deslizar el largo del pie"
              aria-valuetext={medido ? `${texto} centímetros` : 'Sin medida'}
              className="deslizador h-11 min-w-0 flex-1 cursor-pointer"
            />
            <input
              id={`${id}cm`}
              type="text"
              inputMode="decimal"
              autoComplete="off"
              maxLength={5}
              placeholder="24,5"
              value={texto}
              onChange={(e) => medir(e.target.value)}
              className="min-h-12 w-24 rounded-control border border-borde bg-campo px-3 text-center font-display text-2xl font-semibold tabular-nums"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col overflow-hidden rounded-tarjeta bg-tinta p-4 text-white [--foco:white]">
        <p className="font-semibold">Talla</p>
        <div className="flex flex-1 items-center gap-4">
          {/* La clave hace que cada talla nueva vuelva a pisar. */}
          <p
            key={talla ?? 'sin'}
            className={`talla-numero font-display leading-none font-bold text-acento italic tabular-nums ${talla ? 'talla-grande' : ''} ${producto ? 'text-7xl' : 'text-9xl md:text-[12rem]'}`}
          >
            {talla ?? '–'}
          </p>
          <span key={`huellas-${talla}`} aria-hidden="true" className={`flex gap-1 text-(--color-chispa) ${talla ? 'huellas-talla' : 'opacity-30'}`}>
            <Huella className="size-12 translate-y-3 rotate-12" style={{ '--i': 0 }} />
            <Huella className="size-12 -translate-y-3 rotate-24" style={{ '--i': 1 }} />
          </span>
        </div>

        <div aria-hidden="true" className="relative -mx-4 h-16 overflow-hidden bg-acento text-tinta">
          <div className="tira absolute inset-y-0 left-1/2 flex" style={{ translate: `${-(indice + 0.5) * 3.5}rem 0` }}>
            {filas.map(([t]) => (
              <span key={t} className="relative flex w-14 shrink-0 justify-center pt-2">
                <span className={`numero-tira flex size-10 items-center justify-center rounded-control font-display text-2xl font-semibold tabular-nums ${t === talla ? 'scale-115 bg-tinta text-white' : ''}`}>
                  {t}
                </span>
                <span className="marcas-regla absolute inset-x-0 bottom-0 h-3" />
              </span>
            ))}
          </div>
        </div>

        <p role="status" className="mt-3 min-h-12">
          {talla && <span className="sr-only">Talla {talla}. </span>}
          {mensaje(resultado, grupo)}
        </p>

        {/* El lugar del botón queda reservado para que nada salte al aparecer. */}
        <div className="mt-2 min-h-12">
          {!fijo && (estado === (grupo === 'adulto' ? 'menor' : 'mayor')) && (
            <button type="button" onClick={() => medir(texto, datos.otro)} className={boton}>
              Ver tallas de {grupos[datos.otro].nombre.toLowerCase()}
            </button>
          )}
          {!producto && estado === (grupo === 'adulto' ? 'mayor' : 'menor') && (
            <BotonWhatsApp mensaje={`Hola ${negocio.nombre}, mi pie mide ${texto} cm (${datos.nombre.toLowerCase()}). ¿Tienen mi talla?`}>
              Consultar por WhatsApp
            </BotonWhatsApp>
          )}
          {talla && !producto && modelos > 0 && (
            <a href="#catalogo" onClick={() => onVer(talla, grupo)} className={boton}>
              Ver {modelos} {modelos === 1 ? 'modelo' : 'modelos'} en talla {talla}
            </a>
          )}
          {talla && !producto && modelos === 0 && (
            <BotonWhatsApp mensaje={`Hola ${negocio.nombre}, busco la talla ${talla}. ¿Tienen algún modelo?`}>
              Preguntar por la talla {talla}
            </BotonWhatsApp>
          )}
          {talla && producto?.tallas.includes(talla) && (
            <button type="button" onClick={() => onUsar(talla)} className={boton}>
              Elegir la talla {talla}
            </button>
          )}
          {talla && producto && !producto.tallas.includes(talla) && (
            <p className="rounded-control bg-campo px-3 py-2 font-semibold text-tinta">
              Este modelo no viene en talla {talla}. Viene en: {producto.tallas.join(', ')}.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
