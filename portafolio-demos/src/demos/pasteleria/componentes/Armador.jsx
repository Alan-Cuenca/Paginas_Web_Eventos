import { useState } from 'react';
import BotonWhatsApp from '../../../plantilla/BotonWhatsApp';
import Opcion from '../../../plantilla/Opcion';
import { formatoPrecio } from '../../../plantilla/utils/formato';
import { coberturas, DIAS_ANTICIPACION, MAXIMO_DEDICATORIA, negocio, sabores, tamanos } from '../datos';
import { fechaLarga, fechaMinima } from '../utils/fechas';
import Pastel from './Pastel';

const estiloCampo = 'min-h-12 w-full rounded-control border border-borde bg-campo px-4 text-base text-tinta';

function Grupo({ titulo, nombre, opciones, elegida, onElegir, detalle }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 font-semibold">{titulo}</legend>
      <div className="flex flex-wrap gap-2">
        {opciones.map((o) => (
          <Opcion key={o.id} name={nombre} value={o.id} checked={elegida.id === o.id} onChange={() => onElegir(o)}>
            {o.hex && (
              <span aria-hidden="true" className="size-4 rounded-full border border-borde" style={{ backgroundColor: o.hex }} />
            )}
            {o.nombre}
            {detalle(o)}
          </Opcion>
        ))}
      </div>
    </fieldset>
  );
}

const conExtra = (o) => (o.extra > 0 ? <span className="font-normal">+{formatoPrecio(o.extra)}</span> : null);

export default function Armador() {
  const [tamano, setTamano] = useState(tamanos[1]);
  const [sabor, setSabor] = useState(sabores[0]);
  const [cobertura, setCobertura] = useState(coberturas[1]);
  const [dedicatoria, setDedicatoria] = useState('');
  const [fecha, setFecha] = useState('');

  const minima = fechaMinima(DIAS_ANTICIPACION);
  const fechaValida = fecha !== '' && fecha >= minima;
  const total = tamano.precio + sabor.extra + cobertura.extra;

  const mensaje = [
    `Hola ${negocio.nombre}, quiero pedir un pastel:`,
    `• Tamaño: ${tamano.nombre.toLowerCase()}, ${tamano.porciones} porciones`,
    `• Sabor: ${sabor.nombre.toLowerCase()}`,
    `• Cobertura: ${cobertura.nombre.toLowerCase()}`,
    dedicatoria.trim() && `• Dedicatoria: “${dedicatoria.trim()}”`,
    fechaValida && `• Para el ${fechaLarga(fecha)}`,
    `Precio estimado: ${formatoPrecio(total)}`,
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <section id="inicio" aria-labelledby="titulo-inicio" className="mx-auto max-w-6xl px-4 pt-6 pb-12 sm:px-6 md:pt-12 md:pb-20">
      <div className="text-center">
        <h1 id="titulo-inicio" className="font-display text-4xl leading-tight font-titulo text-balance md:text-6xl">
          {negocio.portada.titulo}
        </h1>
        <p className="mx-auto mt-3 max-w-md text-lg text-balance text-tinta-suave">{negocio.portada.texto}</p>
      </div>

      <div id="arma" className="mt-6 grid scroll-mt-(--alto-encabezado) gap-4 md:mt-10 md:grid-cols-2 md:items-start md:gap-8">
        {/* En escritorio el dibujo acompaña mientras se eligen las opciones. */}
        <div className="rounded-tarjeta bg-mantequilla p-4 md:sticky md:top-24">
          <div className="mx-auto max-w-72 md:max-w-96">
            <Pastel pisos={tamano.pisos} sabor={sabor} cobertura={cobertura} />
          </div>
          <p className="mt-2 min-h-12 rounded-tarjeta bg-campo px-4 py-3 text-center font-display break-words">
            {dedicatoria.trim() || 'Tu dedicatoria va aquí'}
          </p>
        </div>

        <div className="space-y-5 rounded-tarjeta bg-campo p-4 md:p-6">
          <Grupo
            titulo="Tamaño"
            nombre="tamano"
            opciones={tamanos}
            elegida={tamano}
            onElegir={setTamano}
            detalle={(o) => <span className="font-normal">{o.porciones} porciones</span>}
          />
          <Grupo titulo="Sabor" nombre="sabor" opciones={sabores} elegida={sabor} onElegir={setSabor} detalle={conExtra} />
          <Grupo titulo="Cobertura" nombre="cobertura" opciones={coberturas} elegida={cobertura} onElegir={setCobertura} detalle={conExtra} />

          <label className="block">
            <span className="mb-2 block font-semibold">Dedicatoria (opcional)</span>
            <input
              type="text"
              name="dedicatoria"
              autoComplete="off"
              maxLength={MAXIMO_DEDICATORIA}
              value={dedicatoria}
              onChange={(e) => setDedicatoria(e.target.value)}
              placeholder="Ejemplo: ¡Feliz cumple, Sami!"
              className={estiloCampo}
            />
            <span className="mt-1 block text-sm text-tinta-suave">Hasta {MAXIMO_DEDICATORIA} letras.</span>
          </label>

          <label className="block">
            <span className="mb-2 block font-semibold">¿Para qué día?</span>
            <input
              type="date"
              name="fecha"
              min={minima}
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              // El foco entra en las partes internas del campo: se marca el campo completo.
              className={`${estiloCampo} focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-tinta`}
            />
            <span className="mt-1 block text-sm text-tinta-suave">Con {DIAS_ANTICIPACION} días de anticipación.</span>
          </label>

          <p aria-live="polite" className="flex items-baseline justify-between gap-4 border-t-2 border-dashed border-borde pt-4">
            <span className="font-semibold">Precio estimado</span>
            <span className="font-display text-3xl tabular-nums">{formatoPrecio(total)}</span>
          </p>

          <BotonWhatsApp
            falta={fechaValida ? '' : `Elige un día a partir del ${fechaLarga(minima)}.`}
            mensaje={mensaje}
          >
            Pedir este pastel por WhatsApp
          </BotonWhatsApp>
        </div>
      </div>
    </section>
  );
}
