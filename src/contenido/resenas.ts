import type { Idioma } from '@/dominio/idioma';
import type { Estado } from '@/dominio/temporadas';

type Resena = { autor: string; texto: string; idioma: Idioma; enlace: string };

/**
 * Los textos los pegan Cesar o David desde la ficha de Google: completos, literales y en su idioma
 * original. El enlace abre solo esa reseña: `maps/contrib/<autor>/place/<ficha de David>`. Si quien
 * escribió una pide retirarla, se borra.
 */
export const resenas: { estado: Estado; lista: Resena[] } = {
  estado: 'confirmado',
  lista: [
    {
      autor: 'Cesar Sadrak Martín Moreno',
      texto:
        'David es un instructor muy confiable, su clase es muy clara y segura, perfecta para principiantes incluso si no eres buen nadador.\nUna experiencia de vida que 100% debes experimentar.',
      idioma: 'es',
      enlace: 'https://www.google.com/maps/contrib/112116696291266817790/place/ChIJJT3Hy_53NIQRcYsuWBXxclY',
    },
  ],
};
