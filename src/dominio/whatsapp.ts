export const enlaceWhatsApp = (telefono: string, mensaje: string): string =>
  `https://wa.me/${telefono.replace(/\D/g, '')}?text=${encodeURIComponent(mensaje)}`;
