import { rutaFoto } from '../../../plantilla/utils/fotos';
import { altEjemplo } from '../../../plantilla/utils/texto';

// Dibujos propios en SVG que sirven de imagen mientras no haya fotos.
const siluetas = {
  vestido: {
    cuerpo: 'M118 92 L104 100 Q122 132 118 172 L70 352 Q150 376 230 352 L182 172 Q178 132 196 100 L182 92 Q150 134 118 92 Z',
    detalle: 'M118 172 Q150 182 182 172 M136 192 L116 350 M164 192 L184 350',
  },
  blusa: {
    cuerpo: 'M114 90 L68 110 L48 190 L84 202 L98 160 L94 264 Q150 276 206 264 L202 160 L216 202 L252 190 L232 110 L186 90 Q150 124 114 90 Z',
    detalle: 'M150 112 V268 M142 140 h0 M142 172 h0 M142 204 h0 M142 236 h0 M52 176 L89 188 M248 176 L211 188',
  },
  blazer: {
    cuerpo: 'M114 90 L70 108 L46 268 L80 276 L96 172 L88 300 H212 L204 172 L220 276 L254 268 L230 108 L186 90 Z',
    detalle: 'M114 90 L134 160 L124 166 L150 208 L176 166 L166 160 L186 90 M150 208 V300 M140 232 h0 M140 260 h0 M100 252 H128 M172 252 H200',
  },
  sueter: {
    cuerpo: 'M116 88 L70 110 L44 256 L78 264 L98 170 V276 H202 V170 L222 264 L256 256 L230 110 L184 88 Q150 112 116 88 Z',
    detalle: 'M122 92 Q150 122 178 92 M98 256 H202 M112 258 V274 M130 258 V274 M150 258 V274 M170 258 V274 M188 258 V274 M50 232 L83 240 M250 232 L217 240',
  },
  falda: {
    cuerpo: 'M106 100 H194 L240 316 Q150 346 60 316 Z',
    detalle: 'M108 118 H192 M128 120 L102 326 M150 120 V330 M172 120 L198 326',
  },
  pantalon: {
    cuerpo: 'M108 98 H192 L208 362 H162 L150 184 L138 362 H92 Z',
    detalle: 'M110 116 H190 M150 116 V184 M118 116 Q120 140 104 148 M182 116 Q180 140 196 148',
  },
  bolso: {
    correa: 'M102 206 C102 20 198 20 198 206',
    cuerpo: 'M76 196 H224 L246 318 Q150 342 54 318 Z',
    detalle: 'M76 196 Q150 292 224 196 M150 244 h0',
  },
};

// Foto de la prenda: puesta en una modelo o colgada en su percha (vista="percha").
// Las fotos muestran el primer color. Si no hay foto, se ve el dibujo en el color elegido.
// "inmediata" carga sin esperar; "principal" marca la imagen más importante de la página.
export default function Prenda({ prenda, color = prenda.colores[0], vista = 'puesta', decorativa = false, inmediata = false, principal = false, className = '' }) {
  const percha = vista === 'percha';
  const foto = rutaFoto('ropa', percha ? `${prenda.id}-percha` : prenda.id);
  const descripcion = (tono) => `${prenda.nombre} en color ${tono.nombre.toLowerCase()}, ${percha ? 'en la percha' : 'en una modelo'}`;

  if (foto) {
    return (
      <img
        src={foto}
        // Donde el nombre ya está escrito al lado, la foto es decorativa.
        alt={decorativa ? '' : altEjemplo(`Foto: ${descripcion(prenda.colores[0])}`)}
        width={percha ? 440 : 750}
        height={percha ? 700 : 1000}
        loading={inmediata ? undefined : 'lazy'}
        fetchPriority={principal ? 'high' : undefined}
        className={`w-full ${percha ? 'aspect-22/35 object-contain' : 'aspect-3/4 object-cover'} ${className}`}
      />
    );
  }

  const forma = siluetas[prenda.dibujo] ?? siluetas.vestido;

  return (
    <svg
      viewBox="0 0 300 400"
      role={decorativa ? undefined : 'img'}
      aria-label={decorativa ? undefined : `Ilustración: ${prenda.nombre} en color ${color.nombre.toLowerCase()}`}
      aria-hidden={decorativa || undefined}
      className={`aspect-3/4 w-full ${className}`}
    >
      <ellipse cx="150" cy="376" rx="96" ry="7" fill="var(--color-tinta)" opacity="0.1" />
      {forma.correa && <path d={forma.correa} fill="none" stroke={color.hex} strokeWidth="12" />}
      <path d={forma.cuerpo} fill={color.hex} stroke="var(--color-tinta)" strokeWidth="2.5" strokeLinejoin="round" />
      <path d={forma.detalle} fill="none" stroke="var(--color-hilo)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
