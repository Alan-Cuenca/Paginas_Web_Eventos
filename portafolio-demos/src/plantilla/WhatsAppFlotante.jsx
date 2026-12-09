import Icono from './Icono';
import { enlaceWhatsApp, numeroWhatsApp } from './utils/whatsapp';

export default function WhatsAppFlotante({ mensaje, soloEscritorio = false }) {
  if (!numeroWhatsApp) return null;

  return (
    <a
      href={enlaceWhatsApp(mensaje)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className={`fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-10 size-14 items-center justify-center rounded-full border-2 border-white bg-whatsapp text-white shadow-lg hover:bg-whatsapp-oscuro active:bg-whatsapp-oscuro ${soloEscritorio ? 'hidden md:flex' : 'flex'}`}
    >
      <Icono nombre="chat" className="size-7" />
    </a>
  );
}
