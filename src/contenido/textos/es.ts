/** Habla David, en primera persona y como en sus videos: hechos concretos, sin cifras ni frases de folleto. */
export const es = {
  meta: {
    titulo: 'Bucea con David Hernández | Zihuatanejo y Baja California Sur',
    descripcion:
      'Cursos de buceo PADI y salidas a ver ballenas en Zihuatanejo, y safaris marinos en Baja California Sur, con el instructor David Hernández.',
  },
  comun: {
    saltar: 'Ir al contenido',
    otroIdioma: 'English',
    porConfirmar: 'Por confirmar',
    whatsapp: 'Escríbeme por WhatsApp',
    video: 'Ver el video',
    profundimetro: 'Profundidad y secciones',
  },
  portada: {
    seccion: 'Superficie',
    activa: 'Temporada abierta',
    proxima: 'Próxima temporada',
    videos: 'Mis videos',
    resenas: 'Reseñas en Google',
  },
  general: {
    titulo: 'Bucea conmigo en México',
    texto:
      'Soy David, instructor de buceo PADI. Doy cursos en Zihuatanejo y hago safaris marinos en Baja California Sur.',
    mensaje: 'Hola David, vi tu página y quiero información sobre tus salidas.',
  },
  campanas: {
    'ballenas-zihuatanejo': {
      titulo: 'Vamos a ver ballenas en Zihuatanejo',
      texto:
        'Soy David, instructor de buceo PADI. Escríbeme y te digo qué días salgo a buscar jorobadas y si hay lugar.',
      mensaje: 'Hola David, vi tu página y quiero información del tour de ballenas en Zihuatanejo.',
    },
  },
  experiencias: {
    titulo: 'Lo que hacemos en el agua',
    lista: {
      safari: {
        nombre: 'Safari marino',
        texto:
          'Salimos en lancha a buscar delfines, lobos marinos y ballenas. Lo de la foto fue en Bahía Magdalena y yo nunca había visto algo así.',
      },
      buceo: {
        nombre: 'Buceo',
        texto:
          'Puedes venir ya certificado o sacar aquí tu certificación PADI. Esta raya águila se nos cruzó en pleno curso, en Zihuatanejo.',
      },
      apnea: {
        nombre: 'Apnea',
        texto:
          'Bajamos sin tanque. Los lobos marinos de Bahía Magdalena se acercan solos, como si quisieran salir en la foto.',
      },
      nocturno: {
        nombre: 'Buceo nocturno',
        texto:
          'En el mismo arrecife, de noche salen otros animales. A este lo grabé en Zihuatanejo con la linterna.',
      },
    },
  },
  destinos: {
    titulo: 'A dónde vamos',
    lista: {
      zihuatanejo: {
        nombre: 'Zihuatanejo',
        texto: 'Aquí doy los cursos. De diciembre a marzo también salimos a ver ballenas.',
      },
      'cabo-pulmo': {
        nombre: 'Cabo Pulmo',
        texto: 'Es parque nacional y se nota: hay muchísimo pez.',
      },
      'bahia-magdalena': {
        nombre: 'Bahía Magdalena',
        texto: 'Llevo cuatro años haciendo safaris aquí, en la corrida de la sardina.',
      },
      revillagigedo: { nombre: 'Revillagigedo', texto: 'Islas en mar abierto, lejos de la costa.' },
      michoacan: { nombre: 'Michoacán', texto: 'Costa abierta al Pacífico.' },
      caribe: { nombre: 'Caribe mexicano', texto: 'Agua clara y cálida.' },
    },
  },
  fotos: {
    portada: 'Ballena jorobada nadando bajo la superficie',
    safari: 'Grupo de delfines persiguiendo un cardumen',
    buceo: 'Raya águila moteada sobre un fondo de arena clara',
    apnea: 'Lobo marino girando boca abajo frente a la cámara',
    nocturno: 'Pez de manchas azules iluminado por una linterna en la noche',
  },
};

export type Textos = typeof es;
