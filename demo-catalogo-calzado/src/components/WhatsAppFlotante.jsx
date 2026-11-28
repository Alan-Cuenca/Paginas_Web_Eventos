import { negocio } from '../data/negocio';
import { enlaceWhatsApp, numeroWhatsApp } from '../utils/whatsapp';
import Icono from './Icono';

export default function WhatsAppFlotante() {
  if (!numeroWhatsApp) return null;

  return (
    <a
      href={enlaceWhatsApp(`Hola ${negocio.nombre}, tengo una consulta.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed right-4 bottom-4 z-10 flex size-14 items-center justify-center rounded-full border-2 border-white bg-whatsapp text-white shadow-lg hover:bg-whatsapp-oscuro active:bg-whatsapp-oscuro"
    >
      <Icono nombre="chat" className="size-7" />
    </a>
  );
}
