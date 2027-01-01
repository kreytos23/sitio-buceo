import { avisos } from './avisos';
import type { Textos } from './es';

export const en: Textos = {
  meta: {
    titulo: 'Dive Zihuatanejo and Baja California Sur | David Hernández',
    descripcion:
      'PADI diving courses and whale trips in Zihuatanejo, and ocean safaris in Baja California Sur, with instructor David Hernández.',
  },
  comun: {
    saltar: 'Skip to content',
    otroIdioma: 'Español',
    porConfirmar: 'To be confirmed',
    whatsapp: 'Book on WhatsApp',
    video: 'Watch the video',
    preguntar: 'Ask on WhatsApp',
    mas: 'More information',
    fuente: 'Source',
    profundimetro: 'Depth and sections',
    cerrarAviso: 'Close notice',
  },
  /** Nombres cortos del profundímetro. */
  menu: {
    superficie: 'Surface',
    experiencias: 'Activities',
    galeria: 'Videos',
    destinos: 'Destinations',
    david: 'David',
    cursos: 'PADI courses',
    seguridad: 'Safety',
    club: "Divers' club",
    resenas: 'Reviews',
    noticias: 'News',
    preguntas: 'Questions',
    contacto: 'Contact',
  },
  portada: {
    activa: 'In season now',
    proxima: 'Next season',
    videos: 'Videos on TikTok',
    resenas: 'Google reviews',
    foto: 'Humpback whale in Baja California Sur',
    pausa: 'Pause motion',
  },
  general: {
    titulo: 'Dive the Mexican Pacific',
    texto:
      'PADI courses in Zihuatanejo and ocean safaris in Baja California Sur with instructor David Hernández.',
    mensaje: 'Hi David, I found your website and would like to book a trip. Which dates are available?',
  },
  campanas: {
    'ballenas-zihuatanejo': {
      ficha: 'Whales: {rango}',
      aviso: 'Whale season until {fin}',
      titulo: 'Come see whales in Zihuatanejo',
      texto:
        'Every winter, humpback whales arrive off the coast of Guerrero. Go out to look for them with PADI instructor David Hernández.',
      mensaje:
        'Hi David, I found your website and would like to book the whale tour in Zihuatanejo. Which dates are available?',
    },
  },
  experiencias: {
    titulo: 'Choose your ocean experience',
    lugarPorConfirmar: 'Location to be confirmed',
    lugares: {
      zihuatanejo: 'Zihuatanejo, Guerrero',
      'bahia-magdalena': 'Magdalena Bay, Baja California Sur',
    },
    lista: {
      'sin-certificacion': {
        nombre: 'Discover Scuba Diving',
        texto:
          'Take your first breaths underwater with an instructor by your side. No certification or experience needed. This eagle ray appeared during a course.',
        mensaje:
          "Hi David, I saw your website and I'm interested in diving without a certification in Zihuatanejo. What dates and prices do you have?",
      },
      cursos: {
        nombre: 'Certification courses',
        texto:
          'Get your first PADI certification or move on to the next one. This fish was filmed on a night dive.',
        mensaje:
          "Hi David, I saw your website and I'm interested in a certification course in Zihuatanejo. What dates and prices do you have?",
      },
      ballenas: {
        nombre: 'Whale watching',
        texto:
          'Every winter, humpback whales arrive off the coast of Guerrero. Head out by boat to look for them. This one was filmed in Baja California Sur.',
        mensaje:
          "Hi David, I saw your website and I'm interested in whale watching in Zihuatanejo. What dates and prices do you have?",
      },
      safari: {
        nombre: 'Ocean safari',
        texto:
          'Head out to open water in search of dolphins, sea lions and whales. These dolphins were hunting during a trip.',
        mensaje:
          "Hi David, I saw your website and I'm interested in an ocean safari in Magdalena Bay. What dates and prices do you have?",
      },
      apnea: {
        nombre: 'Freediving',
        texto: 'Dive without a tank, on a single breath. These sea lions were filmed in Magdalena Bay.',
        mensaje:
          "Hi David, I saw your website and I'm interested in freediving in Zihuatanejo. What dates and prices do you have?",
      },
    },
  },
  /** La página propia de cada actividad. */
  actividad: {
    volver: 'All activities',
    detalles: 'Before you book',
    otras: 'Other activities',
    temporada: 'Season: {rango}',
    salida: 'Next trip: {cuando}',
    encuentro: 'Meeting point: Zihuatanejo main pier',
    grupo: 'At most 4 people per group',
    incluye: 'Includes gear, boat, nature park fees, photos and videos, lunch and drinks on board.',
    noIncluye: 'Flights, dinners and tips are not included.',
    pendientes: { encuentro: 'meeting point', duracion: 'duration' },
    menu: { detalles: 'Before you book', otras: 'Other activities' },
    lista: {
      'sin-certificacion': {
        titulo: 'Discover Scuba Diving in Zihuatanejo',
        entrada:
          'Take your first breaths underwater with an instructor by your side. No certification or experience needed.',
        detalle:
          'First you answer a health questionnaire. Then you learn to use the equipment and practice in calm water before going down in the ocean with the instructor. It is not a certification: if you enjoy it, the next step is the Open Water Diver course.',
      },
      cursos: {
        titulo: 'PADI scuba courses in Zihuatanejo',
        entrada: 'Get your first PADI certification or move on to the next one.',
        detalle:
          'The Open Water Diver course combines theory, exercises in calm water and ocean dives. Once you finish, you can dive with a certified buddy. If you already have that certification, you can continue with Advanced Open Water.',
      },
      ballenas: {
        titulo: 'Whale watching in Zihuatanejo',
        entrada:
          'Every winter, humpback whales arrive off the coast of Guerrero. Head out by boat to look for them.',
        detalle:
          'Humpbacks travel to the Mexican Pacific to breed and have their calves. The search is done from the boat, so you do not need to know how to dive.',
      },
      safari: {
        titulo: 'Ocean safari in Magdalena Bay',
        entrada: 'Head out to open water in search of dolphins, sea lions and whales.',
        detalle:
          'The safari follows the sardine run: the schools attract the animals that feed on them. They are wild animals, so every trip is different.',
      },
      apnea: {
        titulo: 'Freediving in Zihuatanejo',
        entrada:
          'Dive without a tank, on a single breath: go down at your own pace and come up to breathe whenever you need to.',
        detalle:
          'Freediving means diving while holding your breath. It is never done alone: a buddy watches over you from the surface.',
      },
    },
  },
  destinos: {
    titulo: 'Where do you want to go?',
    leyenda: 'Choose a destination',
    nota: 'Illustrated map. Not for navigation.',
    fechas: 'Dates to be confirmed',
    porConfirmar: 'Destination to be confirmed',
    ubicacion: 'See on Google Maps',
    mensaje: "Hi David, I saw your website and I'm interested in going {hacia}. What dates are available?",
    mensajePendiente: 'Hi David, I saw your website. Do you run trips {hacia}?',
    lista: {
      zihuatanejo: {
        nombre: 'Zihuatanejo',
        hacia: 'to Zihuatanejo',
        texto: 'Take your PADI course here and, in season, go out to see whales.',
      },
      'cabo-pulmo': {
        nombre: 'Cabo Pulmo',
        hacia: 'to Cabo Pulmo',
        texto: 'Dive inside a national park in Baja California Sur.',
      },
      'bahia-magdalena': {
        nombre: 'Magdalena Bay',
        hacia: 'to Magdalena Bay',
        texto: 'Join an ocean safari during the sardine run.',
      },
      michoacan: {
        nombre: 'Michoacán',
        hacia: 'to Michoacán',
        texto: 'Dive the shipwreck at Caleta de Campos.',
      },
      caribe: {
        nombre: 'Mexican Caribbean',
        hacia: 'to the Mexican Caribbean',
        texto: 'Dive the cenotes with David as your guide.',
      },
    },
  },
  salidas: {
    titulo: 'Upcoming trips',
    lista: {
      'ballenas-baja': {
        nombre: 'Blue and gray whales',
        lugar: 'Loreto and Magdalena Bay',
        mensaje:
          "Hi David, I saw your website and I'm interested in the whale expedition in Baja California Sur. What dates and prices do you have?",
      },
      'dia-de-la-buza': {
        nombre: "PADI Women's Dive Day",
        lugar: 'Zihuatanejo',
        mensaje:
          "Hi David, I saw your website and I'm interested in PADI Women's Dive Day. How can I take part?",
      },
      cenotes: {
        nombre: 'Cenote diving',
        lugar: 'Mexican Caribbean',
        mensaje:
          "Hi David, I saw your website and I'm interested in the cenote trip. What dates and prices do you have?",
      },
      'sardine-run': {
        nombre: 'Sardine run',
        lugar: 'Magdalena Bay',
        mensaje:
          "Hi David, I saw your website and I'm interested in the sardine run expedition in Magdalena Bay. What dates and prices do you have?",
      },
    },
  },
  expedicion: {
    volver: 'All destinations',
    fecha: 'Date: {cuando}',
    itinerario: 'Itinerary',
    relleno:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
    ejemplo: 'Sample text: David will share the itinerary.',
    pendientes: 'exact days, duration, lodging and meeting point',
    lista: {
      'ballenas-baja': {
        titulo: 'Whale expedition in Baja California Sur',
        entrada: 'Head out by boat to look for blue whales in Loreto and gray whales in Magdalena Bay.',
        detalle:
          'The expedition visits two coasts: Loreto, on the Gulf of California, and Magdalena Bay, on the Pacific. The search is done from the boat, so you do not need to know how to dive.',
      },
      'sardine-run': {
        titulo: 'Sardine run expedition',
        entrada: 'Head out to open water in Magdalena Bay, where the schools attract dolphins and sea lions.',
        detalle:
          'The expedition looks for the schools of sardines and the animals that feed on them. They are wild animals, so every trip is different.',
      },
    },
  },
  cursos: {
    titulo: 'Learn to dive in Zihuatanejo',
    texto:
      'Start with no experience and move up at your own pace, all the way to the first PADI professional level.',
    hasta: { antes: 'Up to', despues: 'm' },
    edad: { antes: 'Ages', despues: 'and up.' },
    menores: 'Through age {edad}, {metros}\u00a0m max.',
    notaProfundidad: 'PADI maximum depth for ages 15 and up.',
    grupos: { avanzar: 'To keep advancing', 'sin-tanque': 'Without a tank' },
    incluyeTitulo: 'Every certification course includes',
    incluye: {
      certificacion: 'International PADI certification that never expires',
      playera: 'Personalized T-shirt',
      fotos: 'Photos and videos',
      comida: 'Lunch and drinks on board',
      equipo: 'Gear, boat and park fees',
    },
    lista: {
      bautizo: {
        nombre: 'Discover Scuba Diving',
        texto: 'Take your first breaths underwater next to an instructor. It is not a certification.',
        duracion: 'One day',
        mensaje:
          "Hi David, I saw your website and I'd like details about the Discover Scuba Diving experience in Zihuatanejo. What dates and prices do you have?",
      },
      'open-water': {
        nombre: 'Open Water Diver',
        texto: 'Your first certification. When you finish, you can dive with a certified buddy.',
        duracion: '3 days',
        mensaje:
          "Hi David, I saw your website and I'd like details about the Open Water Diver course in Zihuatanejo. What dates and prices do you have?",
      },
      advanced: {
        nombre: 'Advanced Open Water',
        texto: 'For Open Water divers who want to go deeper, with practice in deep diving and navigation.',
        duracion: '2 days',
        mensaje:
          "Hi David, I saw your website and I'd like details about the Advanced Open Water course in Zihuatanejo. What dates and prices do you have?",
      },
      rescue: {
        nombre: 'Rescue Diver',
        texto:
          'Learn to prevent problems underwater and to help another diver. For divers who already have Advanced Open Water.',
        duracion: '3 to 4 days, at your pace',
        mensaje:
          "Hi David, I saw your website and I'd like details about the Rescue Diver course in Zihuatanejo. What dates and prices do you have?",
      },
      divemaster: {
        nombre: 'Divemaster',
        texto:
          'The first professional level. To start, you need to be a Rescue Diver and have 40 logged dives.',
        duracion: 'At your pace, from a couple of weeks to several months',
        mensaje:
          "Hi David, I saw your website and I'd like details about the Divemaster course in Zihuatanejo. What dates and prices do you have?",
      },
      'skin-diver': {
        nombre: 'Skin Diver',
        texto: 'Dive with a mask, snorkel and fins, going down on a single breath.',
        duracion: 'Half a day or one day',
        mensaje:
          "Hi David, I saw your website and I'd like details about the Skin Diver course in Zihuatanejo. What dates and prices do you have?",
      },
      'guia-snorkel': {
        nombre: 'Snorkel Guide',
        texto: 'Learn to lead snorkeling groups. You need first aid training from the last 24 months.',
        duracion: '1 to 2 days',
        mensaje:
          "Hi David, I saw your website and I'd like details about the Snorkel Guide course in Zihuatanejo. What dates and prices do you have?",
      },
    },
  },
  seguridad: {
    titulo: 'Dive with a PADI instructor',
    texto:
      'David Hernández teaches in Zihuatanejo and runs ocean safaris in Magdalena Bay. In a PADI course, care starts before you touch the water.',
    pasos: {
      salud: {
        titulo: 'Your health comes first',
        texto:
          "You fill in a medical questionnaire. Depending on your answers, you may need a doctor's approval.",
      },
      practica: {
        titulo: 'Then, calm water',
        texto: 'You practice every skill in a pool or in sheltered water before heading out to sea.',
      },
      limite: { titulo: 'Always, a limit', texto: 'Your certification sets how deep you can go.' },
    },
    garantias: {
      seguro: { titulo: 'Instructor insurance', texto: 'David is insured as a diving instructor.' },
      auxilios: {
        titulo: 'First-aid kit and oxygen on board',
        texto: 'The boats carry a first-aid kit and oxygen, and have permits and passenger insurance.',
      },
      grupos: {
        titulo: 'Small groups',
        texto:
          'Discover Scuba Diving takes at most 4 people, and at most 6 certified divers go per instructor.',
      },
      responsiva: {
        titulo: 'Liability waiver',
        texto: 'Everyone signs a liability waiver before heading out, certified divers included.',
      },
    },
    pendientes: { instructor: 'instructor number' },
  },
  david: {
    titulo: 'Meet David Hernández',
    foto: 'David Hernández in his dive gear on a boat',
    // Relleno: David escribirá su presentación y su historia.
    presentacion:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    relleno: 'Sample text: David will write his own story.',
    credenciales: {
      instructor: {
        titulo: 'PADI instructor',
        texto: 'He teaches the certification courses in Zihuatanejo.',
      },
      apnea: { titulo: 'Freediver', texto: 'He dives on a single breath, without a tank.' },
      turismo: {
        titulo: 'NOM-09 tourism guide',
        texto: 'Currently accredited under the official Mexican standard.',
      },
      ballenas: {
        titulo: 'Whale watching guide',
        texto: 'Currently certified in safe whale watching by Whales of Guerrero.',
      },
      snorkel: { titulo: 'Snorkel guide', texto: 'Currently certified.' },
      lugares: { titulo: 'Zihuatanejo', texto: 'He lives and teaches here.' },
    },
    pendientes: {
      instructor: 'Number to be confirmed',
      apnea: 'Certification to be confirmed',
    },
    historia: {
      inicios: {
        titulo: 'His first dives',
        texto:
          'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      },
      instructor: {
        titulo: 'The road to instructor',
        texto:
          'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
      },
      hoy: {
        titulo: 'His work today',
        texto:
          'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
      },
    },
  },
  club: {
    titulo: "A divers' club in Zihuatanejo",
    texto:
      "If you got certified with David, stay in touch with him and other divers, and find out what's coming up.",
    unirse: 'Join the club',
    mensaje: "Hi David, I got certified with you and would like to join the divers' club. How do I sign up?",
    sinCertificar: 'Not certified yet?',
    verCursos: 'See the courses',
    puntos: {
      expediciones: {
        titulo: 'Upcoming expeditions',
        texto: 'Get the dates and destinations of every group trip.',
      },
      cursos: { titulo: 'New courses', texto: 'Find out when the next course after yours opens.' },
      convivencia: {
        titulo: 'Out of the water',
        texto: 'Meet other divers at activities that have nothing to do with diving.',
      },
    },
    pendientes: 'club name, how to sign up and activity calendar',
  },
  galeria: {
    titulo: 'This is what it looks like underwater',
    texto:
      'At 12 meters (40 feet) almost everything looks blue. Bring a light closer and the color comes back.',
    leyenda: 'Choose a place',
    lugares: { todos: 'All', baja: 'Baja California Sur', zihuatanejo: 'Zihuatanejo' },
    carril: 'Videos from the trips',
    anteriores: 'Previous videos',
    siguientes: 'Next videos',
    reproducir: 'Play video',
    cargando: 'Loading the video…',
    lento: 'The video is taking a while. You can watch it on Instagram.',
    abrir: 'Open on Instagram',
    aviso: 'When you play a video, Instagram receives data about your visit.',
    destacado: { pie: 'Video of David Hernández', pendiente: "David's main video goes here" },
    pies: {
      portada: 'Humpback whale, Baja California Sur',
      safari: 'Dolphins hunting, Magdalena Bay',
      buceo: 'Eagle ray, Zihuatanejo',
      apnea: 'Sea lion, Magdalena Bay',
      nocturno: 'Night dive, Zihuatanejo',
    },
  },
  resenas: {
    titulo: 'What people say after a trip with David',
    texto: 'Full Google reviews, in the language they were written in. Each name links to the original.',
    enlace: 'Read all the reviews on Google',
    estrellas: '{n} out of 5 stars on Google',
    temas: {
      principiantes: 'Beginner class',
      ballenas: 'Whale watching',
      'open-water': 'Open Water certification',
      sardina: 'Sardine run',
      avanzados: 'Advanced and Rescue courses',
    },
  },
  noticias: {
    titulo: 'News from the ocean',
    descripcion:
      'Seasons, sightings and trips in Zihuatanejo and Baja California Sur, with the source of each story.',
    todas: 'See all the news',
    lista: {
      'temporada-ballenas': {
        titulo: 'Whale season opens in Guerrero',
        resumen: 'It runs from December 15, 2026 to March 20, 2027 and includes Ixtapa and Zihuatanejo.',
        texto:
          "Semarnat, Mexico's environment ministry, set the dates for whale watching in Guerrero: December 15, 2026 to March 20, 2027. The notice includes Ixtapa-Zihuatanejo, Barra de Potosí, Playa La Majahua and La Barrita. Trips must have a permit and follow the federal rules that protect whales.",
        fuente: 'Diario Oficial de la Federación (in Spanish)',
      },
      'delfines-sardina': {
        titulo: 'Dolphins on the hunt in Magdalena Bay',
        resumen: 'David posted a video of a group of dolphins chasing a school of fish.',
        texto:
          'On December 7, David posted a video of a group of dolphins chasing a school of fish in Magdalena Bay. The sardine run draws dolphins, sea lions and other animals that feed on the schools.',
        fuente: "David's Instagram",
      },
      'primeras-jorobadas': {
        titulo: 'The first humpbacks arrive in Zihuatanejo',
        resumen: 'Boaters and tour operators reported them from November.',
        texto:
          'The first humpback whales of the season arrived in Zihuatanejo in November, according to boaters and tour operators. The association Ballenas de Guerrero said they had come from California.',
        fuente: 'Periódico Correo (in Spanish)',
      },
    },
  },
  contacto: {
    titulo: "Tell David what you'd like to do",
    texto: 'WhatsApp is the most direct way. If you prefer email, use the form.',
    nombre: 'Name',
    correo: 'Email',
    telefono: 'Phone (optional)',
    interes: 'What are you interested in?',
    nose: "I'm not sure yet",
    mensaje: 'Message',
    ayuda: 'How many people, your dates and whether you already dive. Please leave out medical information.',
    enviar: 'Send message',
    enviando: 'Sending…',
    errores: {
      nombre: 'Enter your name.',
      correo: 'Enter a full email address, like name@example.com.',
      telefono: 'Use only numbers, spaces, parentheses, hyphens and the + sign.',
      interes: 'Choose an option from the list.',
      mensaje: 'Enter your message.',
      largo: 'This is too long: the maximum is {n} characters.',
    },
    enviado: 'Message sent. The reply will come to your email.',
    fallo: 'It could not be sent. Your message is still here: try again or send it on WhatsApp.',
    continuar: 'Send it on WhatsApp',
  },
  privacidad: {
    enlace: 'Privacy notice',
    titulo: 'Privacy notice',
    descripcion: 'What happens to the data you send through the form on this site.',
    fecha: 'Last updated: December 31, 2026.',
    domicilio: 'located in {valor}',
    domicilioPendiente: 'address to be confirmed',
    corto:
      'David Hernández, {domicilio}, uses your name, email, phone and message only to reply to you. They are not used for advertising or sold. To limit their use, message him on WhatsApp.',
    completo: 'Read the full privacy notice.',
    volver: avisos.en.volver,
    whatsapp: avisos.en.whatsapp,
    mensaje: 'Hi David, I would like to make a request about my personal data.',
    apartados: {
      responsable: {
        titulo: 'Who is responsible for your data',
        parrafos: [
          'David Hernández, {domicilio}, is responsible for the personal data you send through the form on this site.',
        ],
      },
      datos: {
        titulo: 'What data is collected',
        parrafos: [
          'Your name, your email address, your phone number if you choose to give it, the experience you are interested in and whatever you write in the message.',
          'No sensitive data is requested: please leave out medical information.',
        ],
      },
      finalidad: {
        titulo: 'What it is used for',
        parrafos: [
          'Only to reply to your request. There is no additional purpose: it is not used for advertising or sold.',
        ],
      },
      destinatarios: {
        titulo: 'Who receives it',
        parrafos: [
          'David and, while the site is being tested, the person who manages it.',
          'Resend delivers the email and Vercel hosts the site. They act as processors and their servers are outside Mexico. Vercel may log technical data about your visit, such as your IP address.',
        ],
      },
      plazo: {
        titulo: 'How long it is kept',
        parrafos: [
          'The site does not keep a copy. Resend stores the message for 30 days. It stays in the inbox of whoever receives it while your request is handled.',
        ],
      },
      derechos: {
        titulo: 'How to exercise your rights',
        parrafos: [
          'You can limit the use of your data, withdraw your consent or exercise your rights of access, rectification, cancellation and objection.',
          'Ask by WhatsApp or by email, using the contact form on this site.',
          'Your request must give your name and how to reach you, which data it concerns and which right you want to exercise, with a document that proves your identity. You can send the document by WhatsApp or by replying to the email you receive.',
          'You will get an answer within 20 days and, if it applies, it is carried out within the following 15 days. It is free.',
        ],
      },
      autoridad: {
        titulo: 'Which authority to contact',
        parrafos: [
          'If you believe your right to personal data protection was not respected, you can go to Mexico’s Secretaría Anticorrupción y Buen Gobierno.',
        ],
      },
      terceros: {
        titulo: 'Videos, cookies and analytics',
        parrafos: [
          'Instagram receives data about your visit only if you play one of its videos.',
          'This site uses no cookies of its own and no analytics.',
          'If you close the season notice, your browser remembers it so that it does not appear again. That record is not sent to anyone.',
        ],
      },
      cambios: {
        titulo: 'Changes to this notice',
        parrafos: ['Changes are published on this page with their update date.'],
      },
    },
  },
  preguntas: {
    titulo: 'Before you get in the water',
    lista: {
      empezar: {
        pregunta: 'I have never dived. Can I start?',
        respuesta:
          'Yes. A Discover Scuba Diving experience requires no training or certification: you go down with an instructor and no deeper than 12 meters (40 feet). The minimum age is 10.',
      },
      nadar: {
        pregunta: 'Do I need to know how to swim?',
        respuesta:
          'To become an Open Water Diver, yes. PADI asks you to swim 200 meters without stopping and float for 10 minutes.',
      },
      salud: {
        pregunta: 'What if I have a medical condition?',
        respuesta:
          "Before the course you answer a health questionnaire. Depending on your answers, you may need a doctor's approval. You should not dive while pregnant.",
      },
      avion: {
        pregunta: 'When can I fly after diving?',
        respuesta:
          'DAN, an organization dedicated to diver safety, recommends waiting at least 12 hours after a single dive and at least 18 if you did several.',
      },
      ballenas: {
        pregunta: 'Am I sure to see whales?',
        respuesta:
          'No one can promise that: they are wild animals. The search is done from the boat, during their season.',
      },
      incluye: {
        pregunta: 'What does the price include?',
        respuesta:
          'Gear, boat, nature park fees, a photo and video package, and lunch and drinks on board. Flights and dinners are not included; in Magdalena Bay, neither are tips.',
      },
      pago: {
        pregunta: 'How much does it cost and how do I pay?',
        respuesta:
          'It depends on the date, how many people are going and whether the trip is private or in a group: ask for a quote on WhatsApp. You can pay by card and, with a credit card, in interest-free monthly installments.',
      },
      seguro: {
        pregunta: 'Do I need insurance?',
        respuesta:
          'For Discover Scuba Diving in Zihuatanejo, no. For expeditions such as Magdalena Bay, David recommends buying one-day insurance.',
      },
    },
    pendientes: { llevar: 'what to bring', clima: 'changes due to weather' },
  },
  fotos: {
    portada: 'Humpback whale swimming below the surface',
    safari: 'A pod of dolphins chasing a school of fish',
    buceo: 'Spotted eagle ray gliding over pale sand',
    apnea: 'Sea lion rolling upside down in front of the camera',
    nocturno: 'Blue-spotted fish lit by a dive light at night',
  },
};
