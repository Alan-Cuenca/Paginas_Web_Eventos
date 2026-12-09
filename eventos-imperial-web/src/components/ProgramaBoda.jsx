import React from 'react';
import { GlassWater, Flower2, Wine, UtensilsCrossed, Music, MoonStar, MapPin } from 'lucide-react';
import { programaBoda } from '../data/programaBoda';

const iconos = {
  recepcion: GlassWater,
  ceremonia: Flower2,
  brindis: Wine,
  cena: UtensilsCrossed,
  baile: Music,
  cierre: MoonStar,
};

export default function ProgramaBoda() {
  const { titulo, aviso, descripcion, nota, momentos } = programaBoda;
  const inicio = momentos[0].hora;

  return (
    <section
      id="programa"
      aria-labelledby="programa-titulo"
      className="py-24 md:py-32 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Presentación: queda fija en escritorio mientras corre el programa */}
        <header className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
          <p className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-malva text-sm font-medium text-ciruela mb-6">
            {aviso}
          </p>
          <h2
            id="programa-titulo"
            className="font-serif text-4xl md:text-5xl font-normal text-indigo-dark tracking-tight leading-[1.1] mb-6"
          >
            {titulo}
          </h2>
          <p className="text-base text-ciruela-dark leading-relaxed max-w-prose mb-6">
            {descripcion}
          </p>
          <p className="font-serif text-2xl text-indigo-dark mb-8">
            <time dateTime={inicio}>{inicio}</time>
            <span className="text-ciruela"> a </span>
            <time dateTime="00:00">00:00</time>
            <span className="block font-sans text-sm text-ciruela-dark mt-1">
              <time dateTime="PT8H">8 horas</time> de gala, como en el Paquete Boda Oro
            </span>
          </p>
          <p className="text-sm text-ciruela-dark leading-relaxed max-w-prose mb-8">{nota}</p>
          <a
            href="#contacto"
            className="inline-flex items-center justify-center min-h-11 px-6 py-3 rounded-2xl bg-ciruela hover:bg-ciruela-dark active:translate-y-px text-white text-sm font-medium shadow-imperial transition-[background-color,translate] duration-500 ease-spring focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ciruela"
          >
            Cotizar tu fecha
          </a>
        </header>

        {/* Programa: lista ordenada con la hora de cada momento */}
        <div className="lg:col-span-7 rounded-3xl bg-white border border-malva shadow-imperial p-6 sm:p-10">
          <ol className="programa-lista">
            {momentos.map((m) => {
              const Icono = iconos[m.icono];
              return (
                <li key={m.id} className="programa-momento">
                  <time dateTime={m.hora} className="programa-hora font-serif">
                    {m.hora}
                  </time>
                  <span className="programa-marca" aria-hidden="true">
                    <Icono className="w-5 h-5" strokeWidth={1.75} />
                  </span>
                  <div className="programa-texto">
                    <h3 className="font-serif text-2xl font-medium text-indigo-dark leading-tight">
                      {m.momento}
                    </h3>
                    <p className="flex items-center gap-1.5 text-sm font-medium text-ciruela mt-1">
                      <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span className="sr-only">Lugar: </span>
                      {m.lugar}
                    </p>
                    <p className="text-sm text-malva-muted leading-relaxed mt-2 max-w-prose">
                      {m.descripcion}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
