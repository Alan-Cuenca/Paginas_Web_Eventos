// Mapa de Google incrustado. Sirve de ejemplo: no necesita clave.
export default function Mapa({ busqueda }) {
  const consulta = encodeURIComponent(busqueda);

  return (
    <div>
      <iframe
        title={`Mapa de ejemplo: ${busqueda}`}
        src={`https://www.google.com/maps?q=${consulta}&z=14&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-72 w-full rounded-tarjeta border border-borde md:h-96"
      />
      <p className="mt-2 text-sm text-tinta-suave">
        Ubicación de ejemplo.{' '}
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${consulta}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block py-3 font-semibold text-tinta underline hover:text-tinta-suave active:text-tinta-suave"
        >
          Abrir en Google Maps
        </a>
      </p>
    </div>
  );
}
