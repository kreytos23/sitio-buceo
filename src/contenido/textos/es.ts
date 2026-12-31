import { avisos } from './avisos';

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
    preguntar: 'Pregunta por WhatsApp',
    mas: 'Más información',
    fuente: 'Fuente',
    profundimetro: 'Profundidad y secciones',
    cerrarAviso: 'Cerrar aviso',
  },
  /** Nombres cortos del profundímetro. */
  menu: {
    superficie: 'Superficie',
    experiencias: 'Actividades',
    galeria: 'Videos',
    destinos: 'Destinos',
    david: 'David',
    cursos: 'Cursos PADI',
    seguridad: 'Seguridad',
    club: 'Club de buzos',
    resenas: 'Reseñas',
    noticias: 'Noticias',
    preguntas: 'Preguntas',
    contacto: 'Contacto',
  },
  portada: {
    activa: 'Temporada abierta',
    proxima: 'Próxima temporada',
    videos: 'Videos en TikTok',
    resenas: 'Reseñas en Google',
    foto: 'Ballena jorobada en Baja California Sur',
    pausa: 'Pausar movimiento',
  },
  general: {
    titulo: 'Bucea en el Pacífico mexicano',
    texto:
      'Cursos PADI en Zihuatanejo y safaris marinos en Baja California Sur, con el instructor David Hernández.',
    mensaje: 'Hola David, vi tu página y quiero reservar una salida. ¿Qué fechas hay?',
  },
  campanas: {
    'ballenas-zihuatanejo': {
      ficha: 'Ballenas: {rango}',
      aviso: 'Temporada de ballenas hasta el {fin}',
      titulo: 'Ven a ver ballenas en Zihuatanejo',
      texto:
        'Cada invierno, las jorobadas llegan a la costa de Guerrero. Sal a buscarlas con el instructor PADI David Hernández.',
      mensaje:
        'Hola David, vi tu página y quiero reservar el tour de ballenas en Zihuatanejo. ¿Qué fechas hay?',
    },
  },
  experiencias: {
    titulo: 'Elige tu experiencia en el mar',
    lugarPorConfirmar: 'Lugar por confirmar',
    lugares: {
      zihuatanejo: 'Zihuatanejo, Guerrero',
      'bahia-magdalena': 'Bahía Magdalena, Baja California Sur',
    },
    lista: {
      'sin-certificacion': {
        nombre: 'Buceo sin certificación',
        texto:
          'Respira bajo el agua por primera vez, con un instructor a tu lado. No necesitas experiencia. Esta raya águila apareció durante un curso.',
        mensaje:
          'Hola David, vi tu página y me interesa el buceo sin certificación en Zihuatanejo. ¿Qué fechas y precios hay?',
      },
      cursos: {
        nombre: 'Cursos de certificación',
        texto:
          'Obtén tu primera certificación PADI o avanza a la siguiente. Este pez se grabó en un buceo nocturno.',
        mensaje:
          'Hola David, vi tu página y me interesa un curso de certificación en Zihuatanejo. ¿Qué fechas y precios hay?',
      },
      ballenas: {
        nombre: 'Avistamiento de ballenas',
        texto:
          'Cada invierno, las jorobadas llegan a la costa de Guerrero. Sal en lancha a buscarlas. Esta se grabó en Baja California Sur.',
        mensaje:
          'Hola David, vi tu página y me interesa el avistamiento de ballenas en Zihuatanejo. ¿Qué fechas y precios hay?',
      },
      safari: {
        nombre: 'Safari marino',
        texto:
          'Sal a mar abierto en busca de delfines, lobos marinos y ballenas. Estos delfines cazaban durante una salida.',
        mensaje:
          'Hola David, vi tu página y me interesa un safari marino en Bahía Magdalena. ¿Qué fechas y precios hay?',
      },
      apnea: {
        nombre: 'Apnea (freediving)',
        texto:
          'Baja sin tanque, con una sola respiración. Estos lobos marinos se grabaron en Bahía Magdalena.',
        mensaje: 'Hola David, vi tu página y me interesa la apnea en Zihuatanejo. ¿Qué fechas y precios hay?',
      },
    },
  },
  /** La página propia de cada actividad. */
  actividad: {
    volver: 'Todas las actividades',
    detalles: 'Antes de reservar',
    otras: 'Otras actividades',
    temporada: 'Temporada: {rango}',
    salida: 'Próxima salida: {cuando}',
    encuentro: 'Punto de encuentro: muelle principal de Zihuatanejo',
    grupo: 'Máximo 4 personas por grupo',
    incluye: 'Incluye equipo, lancha, entradas a parques naturales, fotos y videos, lunch y bebidas a bordo.',
    noIncluye: 'No incluye vuelos, cenas ni propinas.',
    pendientes: { encuentro: 'punto de encuentro', duracion: 'duración' },
    menu: { detalles: 'Antes de reservar', otras: 'Otras actividades' },
    lista: {
      'sin-certificacion': {
        titulo: 'Buceo sin certificación en Zihuatanejo',
        entrada:
          'Respira bajo el agua por primera vez, con un instructor a tu lado. No necesitas experiencia.',
        detalle:
          'Primero respondes un cuestionario de salud. Después aprendes a usar el equipo y practicas en aguas tranquilas, antes de bajar al mar con el instructor. No es una certificación: si te gusta, el siguiente paso es el curso Open Water Diver.',
      },
      cursos: {
        titulo: 'Cursos de buceo PADI en Zihuatanejo',
        entrada: 'Obtén tu primera certificación PADI o avanza a la siguiente.',
        detalle:
          'El curso Open Water Diver combina teoría, ejercicios en aguas tranquilas e inmersiones en el mar. Al terminar puedes bucear con un compañero certificado. Si ya tienes esa certificación, puedes seguir con Advanced Open Water.',
      },
      ballenas: {
        titulo: 'Avistamiento de ballenas en Zihuatanejo',
        entrada: 'Cada invierno, las jorobadas llegan a la costa de Guerrero. Sal en lancha a buscarlas.',
        detalle:
          'Las jorobadas viajan al Pacífico mexicano para reproducirse y tener a sus crías. Se buscan desde la lancha, así que no necesitas saber bucear.',
      },
      safari: {
        titulo: 'Safari marino en Bahía Magdalena',
        entrada: 'Sal a mar abierto en busca de delfines, lobos marinos y ballenas.',
        detalle:
          'El safari sigue la corrida de la sardina: los cardúmenes atraen a los animales que se alimentan de ellos. Son animales libres, así que cada salida es distinta.',
      },
      apnea: {
        titulo: 'Apnea (freediving) en Zihuatanejo',
        entrada:
          'Bucea sin tanque, con una sola respiración: baja a tu ritmo y sube a respirar cuando lo necesites.',
        detalle:
          'La apnea, o freediving, es bucear conteniendo la respiración. Nunca se practica a solas: un compañero te cuida desde la superficie.',
      },
    },
  },
  destinos: {
    titulo: '¿A dónde quieres ir?',
    leyenda: 'Elige un destino',
    nota: 'Mapa ilustrativo. No sirve para navegar.',
    fechas: 'Fechas por confirmar',
    porConfirmar: 'Destino por confirmar',
    ubicacion: 'Ver en Google Maps',
    mensaje: 'Hola David, vi tu página y me interesa ir {hacia}. ¿Qué fechas hay?',
    mensajePendiente: 'Hola David, vi tu página. ¿Tienes salidas {hacia}?',
    lista: {
      zihuatanejo: {
        nombre: 'Zihuatanejo',
        hacia: 'a Zihuatanejo',
        texto: 'Toma aquí tu curso PADI y, en temporada, sal a ver ballenas.',
      },
      'cabo-pulmo': {
        nombre: 'Cabo Pulmo',
        hacia: 'a Cabo Pulmo',
        texto: 'Bucea dentro de un parque nacional, en Baja California Sur.',
      },
      'bahia-magdalena': {
        nombre: 'Bahía Magdalena',
        hacia: 'a Bahía Magdalena',
        texto: 'Sal de safari marino durante la corrida de la sardina.',
      },
      michoacan: {
        nombre: 'Michoacán',
        hacia: 'a Michoacán',
        texto: 'Bucea en el barco hundido de Caleta de Campos.',
      },
      caribe: {
        nombre: 'Caribe mexicano',
        hacia: 'al Caribe mexicano',
        texto: 'Bucea en los cenotes con David como guía.',
      },
    },
  },
  /** Las fechas de 2027. */
  salidas: {
    titulo: 'Próximas salidas',
    lista: {
      'ballenas-baja': {
        nombre: 'Ballena azul y ballena gris',
        lugar: 'Loreto y Bahía Magdalena',
        mensaje:
          'Hola David, vi tu página y me interesa la expedición de ballenas en Baja California Sur. ¿Qué fechas y precios hay?',
      },
      'dia-de-la-buza': {
        nombre: 'Día de la Buza PADI',
        lugar: 'Zihuatanejo',
        mensaje: 'Hola David, vi tu página y me interesa el Día de la Buza PADI. ¿Cómo participo?',
      },
      cenotes: {
        nombre: 'Buceo en cenotes',
        lugar: 'Caribe mexicano',
        mensaje: 'Hola David, vi tu página y me interesa la salida a los cenotes. ¿Qué fechas y precios hay?',
      },
      'sardine-run': {
        nombre: 'Corrida de la sardina',
        lugar: 'Bahía Magdalena',
        mensaje:
          'Hola David, vi tu página y me interesa la expedición a la corrida de la sardina en Bahía Magdalena. ¿Qué fechas y precios hay?',
      },
    },
  },
  /** La página propia de cada expedición. */
  expedicion: {
    volver: 'Todos los destinos',
    fecha: 'Fecha: {cuando}',
    itinerario: 'Itinerario',
    // Relleno hasta que llegue el PDF de David.
    relleno:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
    ejemplo: 'Texto de ejemplo: David compartirá el itinerario.',
    pendientes: 'días exactos, duración, hospedaje y punto de encuentro',
    lista: {
      'ballenas-baja': {
        titulo: 'Expedición de ballenas en Baja California Sur',
        entrada: 'Sal en lancha a buscar a la ballena azul en Loreto y a la ballena gris en Bahía Magdalena.',
        detalle:
          'La expedición visita dos costas: Loreto, en el golfo de California, y Bahía Magdalena, en el Pacífico. Las ballenas se buscan desde la lancha, así que no necesitas saber bucear.',
      },
      'sardine-run': {
        titulo: 'Expedición a la corrida de la sardina',
        entrada:
          'Sal a mar abierto en Bahía Magdalena, donde los cardúmenes atraen a delfines y lobos marinos.',
        detalle:
          'La corrida de la sardina también se conoce como Sardine Run. En la expedición se buscan los cardúmenes y los animales que se alimentan de ellos. Son animales libres, así que cada salida es distinta.',
      },
    },
  },
  cursos: {
    titulo: 'Aprende a bucear en Zihuatanejo',
    texto: 'Empieza sin experiencia y avanza a tu ritmo, hasta el primer nivel profesional de PADI.',
    hasta: { antes: 'Hasta', despues: 'm' },
    edad: { antes: 'Desde los', despues: 'años.' },
    menores: 'Hasta los {edad}, máximo {metros}\u00a0m.',
    notaProfundidad: 'Profundidad máxima de PADI para mayores de 15 años.',
    grupos: { avanzar: 'Para seguir avanzando', 'sin-tanque': 'Sin tanque' },
    incluyeTitulo: 'Cada curso de certificación incluye',
    incluye: {
      certificacion: 'Certificación PADI internacional, sin caducidad',
      playera: 'Playera personalizada',
      fotos: 'Fotos y videos',
      comida: 'Lunch y bebidas a bordo',
      equipo: 'Equipo, lancha y entradas a parques',
    },
    lista: {
      bautizo: {
        nombre: 'Buceo sin certificación',
        texto:
          'Respira bajo el agua por primera vez, junto a un instructor. PADI lo llama Discover Scuba Diving.',
        duracion: 'Un día',
        mensaje:
          'Hola David, vi tu página y quiero información del buceo sin certificación en Zihuatanejo. ¿Qué fechas y precios hay?',
      },
      'open-water': {
        nombre: 'Open Water Diver',
        texto: 'Tu primera certificación. Al terminar puedes bucear con un compañero certificado.',
        duracion: '3 días',
        mensaje:
          'Hola David, vi tu página y quiero información del curso Open Water Diver en Zihuatanejo. ¿Qué fechas y precios hay?',
      },
      advanced: {
        nombre: 'Advanced Open Water',
        texto: 'Para quien ya es Open Water y quiere bajar más, con práctica de buceo profundo y navegación.',
        duracion: '2 días',
        mensaje:
          'Hola David, vi tu página y quiero información del curso Advanced Open Water en Zihuatanejo. ¿Qué fechas y precios hay?',
      },
      rescue: {
        nombre: 'Rescue Diver',
        texto:
          'Aprende a prevenir problemas bajo el agua y a ayudar a otro buzo. Es para quien ya tiene Advanced Open Water.',
        duracion: '3 a 4 días, según tu ritmo',
        mensaje:
          'Hola David, vi tu página y quiero información del curso Rescue Diver en Zihuatanejo. ¿Qué fechas y precios hay?',
      },
      divemaster: {
        nombre: 'Divemaster',
        texto:
          'El primer nivel profesional. Para empezar necesitas ser Rescue Diver y tener 40 inmersiones registradas.',
        duracion: 'Según tu ritmo, de un par de semanas a varios meses',
        mensaje:
          'Hola David, vi tu página y quiero información del curso Divemaster en Zihuatanejo. ¿Qué fechas y precios hay?',
      },
      'skin-diver': {
        nombre: 'Skin Diver',
        texto: 'Bucea con visor, snorkel y aletas, y baja aguantando la respiración.',
        duracion: 'Medio día o un día',
        mensaje:
          'Hola David, vi tu página y quiero información del curso Skin Diver en Zihuatanejo. ¿Qué fechas y precios hay?',
      },
      'guia-snorkel': {
        nombre: 'Guía de Snorkel',
        texto:
          'Aprende a guiar grupos de snorkel. Necesitas un curso de primeros auxilios de los últimos 24 meses.',
        duracion: '1 a 2 días',
        mensaje:
          'Hola David, vi tu página y quiero información del curso para Guía de Snorkel en Zihuatanejo. ¿Qué fechas y precios hay?',
      },
    },
  },
  seguridad: {
    titulo: 'Baja con un instructor PADI',
    texto:
      'David Hernández da cursos en Zihuatanejo y organiza safaris marinos en Bahía Magdalena. En un curso PADI, el cuidado empieza antes de tocar el agua.',
    pasos: {
      salud: {
        titulo: 'Primero, tu salud',
        texto:
          'Respondes un cuestionario médico. Según tus respuestas, puede hacer falta la autorización de un médico.',
      },
      practica: {
        titulo: 'Después, aguas tranquilas',
        texto: 'Practicas cada ejercicio en una alberca o en aguas protegidas antes de salir al mar.',
      },
      limite: { titulo: 'Siempre, un límite', texto: 'Tu certificación marca hasta dónde puedes bajar.' },
    },
    garantias: {
      seguro: { titulo: 'Seguro de instructor', texto: 'David cuenta con seguro como instructor de buceo.' },
      auxilios: {
        titulo: 'Botiquín y oxígeno a bordo',
        texto: 'Las lanchas llevan botiquín y oxígeno, y tienen permisos y seguro para clientes.',
      },
      grupos: {
        titulo: 'Grupos pequeños',
        texto:
          'Máximo 4 personas en el buceo sin certificación y máximo 6 buzos certificados por instructor.',
      },
      responsiva: {
        titulo: 'Carta responsiva',
        texto: 'Todos firman una carta responsiva antes de salir, también los buzos certificados.',
      },
    },
    pendientes: { instructor: 'número de instructor' },
  },
  david: {
    titulo: 'Conoce a David Hernández',
    foto: 'David Hernández con su equipo de buceo en una lancha',
    // Relleno: David escribirá su presentación y su historia.
    presentacion:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    relleno: 'Texto de ejemplo: David escribirá su historia.',
    credenciales: {
      instructor: { titulo: 'Instructor PADI', texto: 'Imparte los cursos de certificación en Zihuatanejo.' },
      apnea: { titulo: 'Freediver', texto: 'Practica el buceo en apnea, sin tanque.' },
      turismo: {
        titulo: 'Guía de turismo NOM-09',
        texto: 'Acreditación vigente conforme a la norma oficial mexicana.',
      },
      ballenas: {
        titulo: 'Guía de ballenas',
        texto: 'Certificación vigente en avistamiento seguro, de Whales of Guerrero.',
      },
      snorkel: { titulo: 'Guía de Snorkel', texto: 'Certificación vigente.' },
      lugares: { titulo: 'Zihuatanejo', texto: 'Aquí vive y da sus cursos.' },
    },
    pendientes: {
      instructor: 'Número por confirmar',
      apnea: 'Certificación por confirmar',
    },
    historia: {
      inicios: {
        titulo: 'Sus primeras inmersiones',
        texto:
          'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      },
      instructor: {
        titulo: 'El camino a instructor',
        texto:
          'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
      },
      hoy: {
        titulo: 'Su trabajo hoy',
        texto:
          'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
      },
    },
  },
  club: {
    titulo: 'Club de buzos en Zihuatanejo',
    texto:
      'Si te certificaste con David, sigue en contacto con él y con otros buzos, y entérate de lo que viene.',
    unirse: 'Únete al club',
    mensaje: 'Hola David, me certifiqué contigo y quiero unirme al club de buzos. ¿Cómo entro?',
    sinCertificar: '¿Todavía no te certificas?',
    verCursos: 'Conoce los cursos',
    puntos: {
      expediciones: {
        titulo: 'Próximas expediciones',
        texto: 'Recibe las fechas y los destinos de cada salida en grupo.',
      },
      cursos: { titulo: 'Nuevos cursos', texto: 'Entérate de cuándo abre el curso que sigue al tuyo.' },
      convivencia: {
        titulo: 'Fuera del agua',
        texto: 'Convive con otros buzos en actividades que no son de buceo.',
      },
    },
    pendientes: 'nombre del club, cómo inscribirse y calendario de actividades',
  },
  galeria: {
    titulo: 'Así se ve bajo el agua',
    texto: 'A 12 metros casi todo se ve azul. Acerca una luz y el color regresa.',
    leyenda: 'Elige un lugar',
    lugares: { todos: 'Todos', baja: 'Baja California Sur', zihuatanejo: 'Zihuatanejo' },
    carril: 'Videos de las salidas',
    anteriores: 'Videos anteriores',
    siguientes: 'Videos siguientes',
    reproducir: 'Reproducir video',
    cargando: 'Cargando el video…',
    lento: 'El video está tardando. Puedes verlo en Instagram.',
    abrir: 'Abrir en Instagram',
    aviso: 'Al reproducir un video, Instagram recibe datos de tu visita.',
    destacado: { pie: 'Video de David Hernández', pendiente: 'Aquí va el video principal de David' },
    pies: {
      portada: 'Ballena jorobada, Baja California Sur',
      safari: 'Delfines de cacería, Bahía Magdalena',
      buceo: 'Raya águila, Zihuatanejo',
      apnea: 'Lobo marino, Bahía Magdalena',
      nocturno: 'Buceo nocturno, Zihuatanejo',
    },
  },
  resenas: {
    titulo: 'Lo que cuentan quienes ya salieron con David',
    texto:
      'Reseñas completas de Google, en el idioma en que se escribieron. Cada nombre lleva a la original.',
    enlace: 'Leer todas las reseñas en Google',
    estrellas: '{n} de 5 estrellas en Google',
    temas: {
      principiantes: 'Clase para principiantes',
      ballenas: 'Avistamiento de ballenas',
      'open-water': 'Certificación Open Water',
      sardina: 'Corrida de la sardina',
      avanzados: 'Cursos Advanced y Rescue',
    },
  },
  noticias: {
    titulo: 'Noticias del mar',
    descripcion:
      'Temporadas, avistamientos y salidas en Zihuatanejo y Baja California Sur, con la fuente de cada nota.',
    todas: 'Ver todas las noticias',
    lista: {
      'temporada-ballenas': {
        titulo: 'Abre la temporada de ballenas en Guerrero',
        resumen: 'Va del 15 de diciembre de 2026 al 20 de marzo de 2027 e incluye Ixtapa y Zihuatanejo.',
        texto:
          'Semarnat fijó las fechas para observar ballenas en Guerrero: del 15 de diciembre de 2026 al 20 de marzo de 2027. El aviso incluye Ixtapa-Zihuatanejo, Barra de Potosí, Playa La Majahua y La Barrita. Las salidas deben contar con permiso y seguir la norma federal que protege a las ballenas.',
        fuente: 'Diario Oficial de la Federación',
      },
      'delfines-sardina': {
        titulo: 'Delfines de cacería en Bahía Magdalena',
        resumen: 'David publicó el video de un grupo de delfines que persigue un cardumen.',
        texto:
          'El 7 de diciembre, David publicó el video de un grupo de delfines que persigue un cardumen en Bahía Magdalena. La corrida de la sardina atrae a delfines, lobos marinos y otros animales que se alimentan de los cardúmenes.',
        fuente: 'Instagram de David',
      },
      'primeras-jorobadas': {
        titulo: 'Llegan las primeras jorobadas a Zihuatanejo',
        resumen: 'Navegantes y prestadores de servicios turísticos las reportaron desde noviembre.',
        texto:
          'Las primeras ballenas jorobadas de la temporada llegaron a Zihuatanejo en noviembre, según navegantes y prestadores de servicios turísticos. La asociación Ballenas de Guerrero informó que venían de California.',
        fuente: 'Periódico Correo',
      },
    },
  },
  contacto: {
    titulo: 'Cuéntale a David qué quieres hacer',
    texto: 'WhatsApp es el camino más directo. Si prefieres el correo, usa el formulario.',
    nombre: 'Nombre',
    correo: 'Correo electrónico',
    telefono: 'Teléfono (opcional)',
    interes: '¿Qué te interesa?',
    nose: 'Todavía no lo sé',
    mensaje: 'Mensaje',
    ayuda: 'Cuántas personas son, qué fechas tienen y si ya bucean. No incluyas información médica.',
    enviar: 'Enviar mensaje',
    enviando: 'Enviando…',
    errores: {
      nombre: 'Escribe tu nombre.',
      correo: 'Escribe un correo completo, como nombre@ejemplo.com.',
      telefono: 'Usa solo números, espacios, paréntesis, guiones y el signo +.',
      interes: 'Elige una opción de la lista.',
      mensaje: 'Escribe tu mensaje.',
      largo: 'Es demasiado largo: el máximo es de {n} caracteres.',
    },
    enviado: 'Mensaje enviado. La respuesta llegará a tu correo.',
    fallo: 'No se pudo enviar. Tu mensaje sigue aquí: inténtalo de nuevo o mándalo por WhatsApp.',
    continuar: 'Mandarlo por WhatsApp',
  },
  privacidad: {
    enlace: 'Aviso de privacidad',
    titulo: 'Aviso de privacidad',
    descripcion: 'Qué pasa con los datos que envías por el formulario de este sitio.',
    fecha: 'Última actualización: 31 de diciembre de 2026.',
    domicilio: 'con domicilio en {valor}',
    domicilioPendiente: 'con domicilio por confirmar',
    corto:
      'David Hernández, {domicilio}, usa tu nombre, correo, teléfono y mensaje solo para responderte. No los usa para publicidad ni los vende. Para limitar su uso, escríbele por WhatsApp.',
    completo: 'Consulta el aviso de privacidad completo.',
    volver: avisos.es.volver,
    whatsapp: avisos.es.whatsapp,
    mensaje: 'Hola David, quiero hacer una solicitud sobre mis datos personales.',
    apartados: {
      responsable: {
        titulo: 'Quién responde por tus datos',
        parrafos: [
          'David Hernández, {domicilio}, es responsable de los datos personales que envías con el formulario de este sitio.',
        ],
      },
      datos: {
        titulo: 'Qué datos se recaban',
        parrafos: [
          'Tu nombre, tu correo electrónico, tu teléfono si decides darlo, la experiencia que te interesa y lo que escribas en el mensaje.',
          'No se piden datos sensibles: no incluyas información médica.',
        ],
      },
      finalidad: {
        titulo: 'Para qué se usan',
        parrafos: [
          'Solo para responder tu solicitud. No hay ninguna finalidad adicional: no se usan para publicidad ni se venden.',
        ],
      },
      destinatarios: {
        titulo: 'Quién los recibe',
        parrafos: [
          'David y, mientras el sitio está en pruebas, la persona que lo administra.',
          'Resend entrega el correo y Vercel aloja el sitio. Actúan como encargados y sus servidores están fuera de México. Vercel puede registrar datos técnicos de tu visita, como la dirección IP.',
        ],
      },
      plazo: {
        titulo: 'Cuánto tiempo se guardan',
        parrafos: [
          'El sitio no guarda copia. Resend conserva el mensaje 30 días. En el correo de quien lo recibe queda mientras se atiende tu solicitud.',
        ],
      },
      derechos: {
        titulo: 'Cómo ejercer tus derechos',
        parrafos: [
          'Puedes limitar el uso de tus datos, revocar tu consentimiento o ejercer tus derechos de acceso, rectificación, cancelación y oposición.',
          'Pídelo por WhatsApp o por correo, con el formulario de contacto de este sitio.',
          'Tu solicitud debe decir tu nombre y cómo contactarte, qué datos son y qué derecho quieres ejercer, con un documento que acredite tu identidad. Puedes mandar el documento por WhatsApp o al responder el correo que recibas.',
          'Recibirás respuesta en un máximo de 20 días y, si procede, se cumple en los 15 días siguientes. No tiene costo.',
        ],
      },
      autoridad: {
        titulo: 'A qué autoridad acudir',
        parrafos: [
          'Si consideras que no se respetó tu derecho a la protección de datos personales, puedes acudir a la Secretaría Anticorrupción y Buen Gobierno.',
        ],
      },
      terceros: {
        titulo: 'Videos, cookies y analítica',
        parrafos: [
          'Instagram recibe datos de tu visita solo si reproduces uno de sus videos.',
          'Este sitio no usa cookies propias ni analítica.',
          'Si cierras el aviso de temporada, tu navegador lo recuerda para no mostrártelo otra vez. Ese dato no se envía a nadie.',
        ],
      },
      cambios: {
        titulo: 'Cambios a este aviso',
        parrafos: ['Los cambios se publican en esta página con su fecha de actualización.'],
      },
    },
  },
  preguntas: {
    titulo: 'Antes de entrar al agua',
    lista: {
      empezar: {
        pregunta: 'Nunca he buceado. ¿Puedo empezar?',
        respuesta:
          'Sí. El buceo sin certificación no pide experiencia: bajas con un instructor y sin pasar de 12 metros. La edad mínima es de 10 años.',
      },
      nadar: {
        pregunta: '¿Tengo que saber nadar?',
        respuesta:
          'Para certificarte como Open Water, sí. PADI pide nadar 200 metros sin parar y flotar durante 10 minutos.',
      },
      salud: {
        pregunta: '¿Y si tengo una condición médica?',
        respuesta:
          'Antes del curso respondes un cuestionario de salud. Según tus respuestas, puede que necesites la autorización de un médico. Durante el embarazo no se debe bucear.',
      },
      avion: {
        pregunta: '¿Cuándo puedo volar después de bucear?',
        respuesta:
          'DAN, organización dedicada a la seguridad de los buzos, recomienda esperar al menos 12 horas después de una sola inmersión y al menos 18 si hiciste varias.',
      },
      ballenas: {
        pregunta: '¿Es seguro que voy a ver ballenas?',
        respuesta:
          'Nadie puede prometerlo: son animales libres. Se buscan desde la lancha, durante su temporada.',
      },
      incluye: {
        pregunta: '¿Qué incluye el precio?',
        respuesta:
          'El equipo, la lancha, las entradas a parques naturales, un paquete de fotos y videos, y lunch y bebidas a bordo. No incluye vuelos ni cenas; en Bahía Magdalena, tampoco propinas.',
      },
      pago: {
        pregunta: '¿Cuánto cuesta y cómo se paga?',
        respuesta:
          'Depende de la fecha, de cuántas personas van y de si la salida es privada o en grupo: pide tu cotización por WhatsApp. Puedes pagar con tarjeta y, si es de crédito, a meses sin intereses.',
      },
      seguro: {
        pregunta: '¿Necesito un seguro?',
        respuesta:
          'Para el buceo sin certificación en Zihuatanejo, no. Para expediciones como la de Bahía Magdalena, David recomienda contratar un seguro de un día.',
      },
    },
    pendientes: { llevar: 'qué llevar', clima: 'cambios por mal clima' },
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
