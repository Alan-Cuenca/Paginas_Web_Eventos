import BotonWhatsApp from './BotonWhatsApp';
import { claseAccion } from './utils/clases';
import { enlaceLlamada } from './utils/whatsapp';

// Una acción descrita con datos: { texto, href }, { texto, mensaje } (WhatsApp) o { texto, llamar: true }.
export default function Accion({ accion, className = '' }) {
  const { texto, href, mensaje, llamar, estilo, onClick } = accion;

  if (mensaje) {
    return (
      <BotonWhatsApp mensaje={mensaje} className={className}>
        {texto}
      </BotonWhatsApp>
    );
  }
  if (llamar) {
    if (!enlaceLlamada) return null;
    return (
      <a href={enlaceLlamada} className={`${claseAccion(estilo)} ${className}`}>
        {texto}
      </a>
    );
  }
  return (
    <a href={href} onClick={onClick} className={`${claseAccion(estilo)} ${className}`}>
      {texto}
    </a>
  );
}
