import BotonWhatsApp from '../../../plantilla/BotonWhatsApp';
import { negocio, probador } from '../datos';

export default function Probador() {
  return (
    <section id="probador" aria-labelledby="titulo-probador" className="bg-accion text-sobre-accion">
      <div className="mx-auto max-w-6xl px-4 py-12 text-center sm:px-6 md:py-20">
        <h2 id="titulo-probador" className="titulo-seccion">
          {probador.titulo}
        </h2>
        <ul className="mt-8 grid gap-8 md:grid-cols-3">
          {probador.puntos.map((p) => (
            <li key={p.dato} className="mx-auto max-w-64">
              <p className="font-display text-4xl font-titulo">{p.dato}</p>
              <p className="mt-2 text-balance">{p.texto}</p>
            </li>
          ))}
        </ul>
        <BotonWhatsApp
          mensaje={`Hola ${negocio.nombre}, quiero reservar el probador. ¿Qué horarios tienen libres?`}
          className="mx-auto mt-8 max-w-sm border border-white"
        >
          Reservar el probador por WhatsApp
        </BotonWhatsApp>
        <p className="mt-4 text-sm">{probador.texto}</p>
      </div>
    </section>
  );
}
