import { Component, Suspense } from 'react';

// Si la demo no se puede descargar (por ejemplo, sin conexión), se explica qué hacer.
class SiFalla extends Component {
  state = { fallo: false };

  static getDerivedStateFromError() {
    return { fallo: true };
  }

  render() {
    if (!this.state.fallo) return this.props.children;
    return (
      <main className="caja py-24 text-center">
        <h1 className="titulo-seccion">No se pudo abrir esta demo</h1>
        <p className="mt-3">Revisa tu conexión y vuelve a cargar la página.</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-6 min-h-12 cursor-pointer rounded-control bg-accion px-6 font-bold text-sobre-accion"
        >
          Volver a cargar
        </button>
      </main>
    );
  }
}

export default function CargaDemo({ children }) {
  return (
    <SiFalla>
      <Suspense
        fallback={
          <p role="status" className="caja py-24 text-center">
            Cargando la demo…
          </p>
        }
      >
        {children}
      </Suspense>
    </SiFalla>
  );
}
