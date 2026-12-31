import { expect, it } from 'vitest';
import { noticias } from '@/contenido';
import { textos } from '@/contenido/textos';

it('van de la más reciente a la más antigua', () => {
  const fechas = noticias.map((n) => n.fecha);
  expect(fechas).toEqual(fechas.toSorted().reverse());
});

it('cada nota tiene fecha válida, fuente segura y todo su texto se publica', () => {
  for (const { fecha, fuente } of noticias) {
    expect(new Date(fecha).toISOString().slice(0, 10)).toBe(fecha);
    expect(new URL(fuente).protocol).toBe('https:');
  }
  for (const idioma of ['es', 'en'] as const)
    expect(Object.keys(textos[idioma].noticias.lista).toSorted()).toEqual(
      noticias.map((n) => n.id).toSorted(),
    );
});
