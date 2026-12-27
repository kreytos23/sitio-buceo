/** Le habla de tú al visitante, sobre lo que puede vivir. Hechos concretos, sin cifras ni frases de folleto. */
export const es = {
  meta: {
    titulo: 'Buceo en Zihuatanejo y Baja California Sur | David Hernández',
    descripcion:
      'Cursos de buceo PADI y salidas para ver ballenas en Zihuatanejo, y safaris marinos en Baja California Sur, con el instructor David Hernández.',
  },
  comun: {
    saltar: 'Ir al contenido',
    otroIdioma: 'English',
    porConfirmar: 'Por confirmar',
    whatsapp: 'Reserva por WhatsApp',
    video: 'Ver el video',
    profundimetro: 'Profundidad y secciones',
  },
  portada: {
    seccion: 'Superficie',
    activa: 'Temporada abierta',
    proxima: 'Próxima temporada',
    videos: 'Videos en TikTok',
    resenas: 'Reseñas en Google',
    foto: 'Ballena jorobada en Baja California Sur',
  },
  general: {
    titulo: 'Bucea en el Pacífico mexicano',
    texto:
      'Cursos PADI en Zihuatanejo y safaris marinos en Baja California Sur, con el instructor David Hernández.',
    mensaje: 'Hola David, vi tu página y quiero reservar una salida. ¿Qué fechas hay?',
  },
  campanas: {
    'ballenas-zihuatanejo': {
      titulo: 'Ven a ver ballenas en Zihuatanejo',
      texto:
        'Cada invierno, las jorobadas llegan a la costa de Guerrero. Sal a buscarlas con el instructor PADI David Hernández.',
      mensaje:
        'Hola David, vi tu página y quiero reservar el tour de ballenas en Zihuatanejo. ¿Qué fechas hay?',
    },
  },
  experiencias: {
    titulo: 'Elige tu experiencia en el mar',
    lista: {
      safari: {
        nombre: 'Safari marino',
        texto:
          'Sal a mar abierto en busca de delfines, lobos marinos y ballenas. Estos delfines cazaban en Bahía Magdalena.',
      },
      buceo: {
        nombre: 'Buceo',
        texto:
          'Obtén tu certificación PADI o, si ya buceas, explora Zihuatanejo con un instructor. Esta raya águila apareció en pleno curso.',
      },
      apnea: {
        nombre: 'Apnea',
        texto:
          'Baja sin tanque, con una sola respiración. En Bahía Magdalena, los lobos marinos suelen posar para la cámara.',
      },
      nocturno: {
        nombre: 'Buceo nocturno',
        texto:
          'Toma una linterna y conoce el arrecife de noche, cuando salen otros animales. Este pez se grabó en Zihuatanejo.',
      },
    },
  },
  destinos: {
    titulo: '¿A dónde quieres ir?',
    lista: {
      zihuatanejo: {
        nombre: 'Zihuatanejo',
        texto: 'Toma aquí tu curso PADI y, en temporada, sal a ver ballenas.',
      },
      'cabo-pulmo': {
        nombre: 'Cabo Pulmo',
        texto: 'Bucea dentro de un parque nacional, en Baja California Sur.',
      },
      'bahia-magdalena': {
        nombre: 'Bahía Magdalena',
        texto: 'Sal de safari marino durante la corrida de la sardina.',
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
