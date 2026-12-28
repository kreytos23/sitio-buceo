export const enlaceWhatsApp = (telefono: string, mensaje: string): string => {
  // Medio emoji suelto, como el que deja un borrado a la mitad, hace fallar la codificación.
  const texto = mensaje.replace(/\p{Surrogate}/gu, '\ufffd');
  return `https://wa.me/${telefono.replace(/\D/g, '')}?text=${encodeURIComponent(texto)}`;
};
