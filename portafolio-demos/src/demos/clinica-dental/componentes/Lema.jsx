// Las tres frases de la clínica, que llegan una tras otra al abrir la página (ver tema.css).
export default function Lema({ frases }) {
  return (
    <p className="lema-tiempos mt-6 flex flex-wrap gap-x-4 gap-y-1 font-display text-lg font-titulo text-accion">
      {frases.map((f, i) => (
        <span key={f} className="lema-tiempo" style={{ '--i': i }}>
          {f}
        </span>
      ))}
    </p>
  );
}
