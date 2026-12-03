// Los números salen de variables de entorno (ver .env.example).
// Solo se conservan los dígitos, así que "+593 90..." también funciona.
const digitos = (valor) => (valor ?? '').replace(/\D/g, '');

export const numeroWhatsApp = digitos(import.meta.env.VITE_WHATSAPP_NUMBER);
export const numeroLlamada = digitos(import.meta.env.VITE_PHONE_NUMBER) || numeroWhatsApp;

export const enlaceWhatsApp = (mensaje) => `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;

export const enlaceLlamada = numeroLlamada ? `tel:+${numeroLlamada}` : null;

export const enlaceMapa = (busqueda) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(busqueda)}`;
