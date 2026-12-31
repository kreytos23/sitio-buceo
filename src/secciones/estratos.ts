/**
 * Luz a cada profundidad: sobre la línea de agua, aire claro; debajo, los azules de las fotos, cada
 * vez más oscuros. `ancho` es el eje wdth de los títulos: la presión los comprime.
 */
export const ESTRATOS = {
  0: {
    inicio: '#C9F2F1',
    fin: '#9BE0E4',
    texto: '#06303F',
    accion: '#C8321A',
    accionTexto: '#F2FBFA',
    ancho: 125,
  },
  5: {
    inicio: '#0870A6',
    fin: '#0A6593',
    texto: '#F2FBFA',
    accion: '#FFB09C',
    accionTexto: '#2B0D05',
    ancho: 112,
  },
  12: {
    inicio: '#07507A',
    fin: '#06466C',
    texto: '#F2FBFA',
    accion: '#FFB09C',
    accionTexto: '#2B0D05',
    ancho: 100,
  },
  18: {
    inicio: '#063C5E',
    fin: '#053352',
    texto: '#F2FBFA',
    accion: '#FF8F73',
    accionTexto: '#2B0D05',
    ancho: 90,
  },
  21: {
    inicio: '#05304E',
    fin: '#042D4A',
    texto: '#F2FBFA',
    accion: '#FF8F73',
    accionTexto: '#2B0D05',
    ancho: 86,
  },
  25: {
    inicio: '#042B47',
    fin: '#04243D',
    texto: '#F2FBFA',
    accion: '#FF7F5F',
    accionTexto: '#2B0D05',
    ancho: 80,
  },
  30: {
    inicio: '#041F36',
    fin: '#03192D',
    texto: '#F2FBFA',
    accion: '#FF7F5F',
    accionTexto: '#2B0D05',
    ancho: 72,
  },
  35: {
    inicio: '#031729',
    fin: '#021526',
    texto: '#F2FBFA',
    accion: '#FF7F5F',
    accionTexto: '#2B0D05',
    ancho: 72,
  },
  40: {
    inicio: '#021222',
    fin: '#010C18',
    texto: '#F2FBFA',
    accion: '#FF7F5F',
    accionTexto: '#2B0D05',
    ancho: 62,
  },
} as const;

/** Profundidad de cada sección: de aquí salen sus colores, los tramos y lo que marca el profundímetro. */
export const SECCIONES = {
  superficie: 0,
  experiencias: 5,
  galeria: 12,
  destinos: 18,
  david: 21,
  cursos: 25,
  seguridad: 30,
  club: 35,
  resenas: 40,
  // El ascenso final: la única vez que la luz regresa, por etapas hasta la superficie.
  noticias: 12,
  preguntas: 5,
  contacto: 0,
} as const satisfies Record<string, keyof typeof ESTRATOS>;

export type Seccion = keyof typeof SECCIONES;
