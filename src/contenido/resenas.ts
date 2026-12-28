import type { Idioma } from '@/dominio/idioma';
import type { Estado } from '@/dominio/temporadas';
import type { Textos } from './textos';

type Resena = {
  autor: string;
  texto: string;
  idioma: Idioma;
  enlace: string;
  /** De qué salida o curso habla, según lo que cuenta. */
  tema: keyof Textos['resenas']['temas'];
  /** Las que dio en Google, vistas en su reseña el 28 de diciembre de 2026. */
  estrellas: 1 | 2 | 3 | 4 | 5;
  /** Dónde fue. Solo si lo dice la reseña o lo confirma quien la escribió o David. */
  lugar?: keyof Textos['destinos']['lista'];
};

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
      tema: 'principiantes',
      estrellas: 5,
      lugar: 'zihuatanejo',
    },
    {
      autor: 'Ferdinand Hinterholzer',
      texto:
        'Excelente experiencia. El trato fue muy cálido y profesional, y la información que brindan durante el recorrido hizo el avistamiento aún más especial. Se nota que conocen y respetan el mar. Muy recomendable para ver ballenas en Zihuatanejo de forma responsable.',
      idioma: 'es',
      enlace: 'https://www.google.com/maps/contrib/112931647687545453590/place/ChIJJT3Hy_53NIQRcYsuWBXxclY',
      tema: 'ballenas',
      estrellas: 5,
      lugar: 'zihuatanejo',
    },
    {
      autor: 'Carlos Rivera Alvarez Morphy',
      texto:
        'Extraordinaria experiencia para certificarme como Open Water. David y equipo tuvieron una atención de primera, buen equipo y siempre la mejor disposición.\nLo recomiendo ampliamente para certificación o buceo recreativo.',
      idioma: 'es',
      enlace: 'https://www.google.com/maps/contrib/110253991118175532094/place/ChIJJT3Hy_53NIQRcYsuWBXxclY',
      tema: 'open-water',
      estrellas: 5,
      lugar: 'zihuatanejo',
    },
    {
      autor: 'debbie and ken Bail',
      texto:
        'Unforgettable ocean safari to the Mag Bay Sardine run with Pacific Dive Trips!\nOur guide David was super knowledgeable, our captain was top-notch, and the entire trip felt safe and well-run from start to finish. The boat was perfect, the food was great, and the accommodations hit the mark. Watching bait balls in action and swimming alongside sea lions , dolphins, and marlin made this the best experience ever! I am looking forward to to another Pacific Dive Trips',
      idioma: 'en',
      enlace: 'https://www.google.com/maps/contrib/104976160169865021136/place/ChIJJT3Hy_53NIQRcYsuWBXxclY',
      tema: 'sardina',
      estrellas: 5,
      lugar: 'bahia-magdalena',
    },
    {
      autor: 'Kelly Fish',
      texto:
        "I completed my Advanced Diver and Rescue Diver courses under Davy's instruction. He is a thorough and excellent diving pro. I've been on dozens of dives with him , day and night, and he makes it safe and fun. I highly recommend him for divers of any level !",
      idioma: 'en',
      enlace: 'https://www.google.com/maps/contrib/115870802670068634465/place/ChIJJT3Hy_53NIQRcYsuWBXxclY',
      tema: 'avanzados',
      estrellas: 5,
      lugar: 'zihuatanejo',
    },
  ],
};
