import Enlace from '../plantilla/Enlace';

export default function NoEncontrada() {
  return (
    <main className="caja py-24 text-center">
      <h1 className="titulo-seccion">Esta página no existe</h1>
      <p className="mt-3">Revisa la dirección o vuelve al catálogo de demos.</p>
      <Enlace a="/" className="mt-6 inline-flex min-h-12 items-center rounded-control bg-accion px-6 font-bold text-sobre-accion">
        Ver las demos
      </Enlace>
    </main>
  );
}
