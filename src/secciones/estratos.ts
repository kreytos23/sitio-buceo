/** Luz a cada profundidad. `ancho` es el eje wdth de los títulos: la presión los comprime. */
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
    inicio: '#63C6D3',
    fin: '#54BACB',
    texto: '#04222E',
    accion: '#7A1606',
    accionTexto: '#F2FBFA',
    ancho: 112,
  },
  12: {
    inicio: '#0B6787',
    fin: '#095A79',
    texto: '#F2FBFA',
    accion: '#FFB09C',
    accionTexto: '#2B0D05',
    ancho: 100,
  },
  18: {
    inicio: '#084C6C',
    fin: '#073F5E',
    texto: '#F2FBFA',
    accion: '#FF8F73',
    accionTexto: '#2B0D05',
    ancho: 90,
  },
  25: {
    inicio: '#06314D',
    fin: '#052842',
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
  40: {
    inicio: '#021222',
    fin: '#010C18',
    texto: '#F2FBFA',
    accion: '#FF7F5F',
    accionTexto: '#2B0D05',
    ancho: 62,
  },
} as const;

export type Metros = keyof typeof ESTRATOS;
