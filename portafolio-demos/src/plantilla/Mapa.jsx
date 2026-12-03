import { enlaceMapa } from './utils/whatsapp';

// Mapa de Google incrustado, sin clave. "ejemplo" lo rotula como ubicación inventada.
export default function Mapa({ busqueda, ejemplo }) {
  return (
    <div>
      <iframe
        title={`${ejemplo ? 'Mapa de ejemplo' : 'Mapa'}: ${busqueda}`}
        src={`https://www.google.com/maps?q=${encodeURIComponent(busqueda)}&z=14&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-72 w-full rounded-tarjeta border border-borde bg-superficie md:h-96"
      />
      <p className="mt-2 text-sm">
        {ejemplo && 'Ubicación de ejemplo. '}
        <a href={enlaceMapa(busqueda)} target="_blank" rel="noopener noreferrer" className="inline-block py-3 font-semibold underline">
          Abrir en Google Maps
        </a>
      </p>
    </div>
  );
}
