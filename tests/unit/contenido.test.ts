import { existsSync, globSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import * as contenido from '@/contenido';
import { textos } from '@/contenido/textos';
import { erroresDeLanzamiento } from '@/dominio/lanzamiento';

const { destinos, experiencias, fotos, marca, temporadas } = contenido;

function hojas(valor: unknown, ruta = ''): [string, unknown][] {
  if (typeof valor !== 'object' || valor === null) return [[ruta, valor]];
  return Object.entries(valor).flatMap(([clave, hijo]) => hojas(hijo, `${ruta}.${clave}`));
}

describe('textos', () => {
  it.each(['es', 'en'] as const)('ningún texto de "%s" está vacío', (idioma) => {
    const vacios = hojas(textos[idioma]).filter(([, texto]) => typeof texto !== 'string' || !texto.trim());
    expect(vacios).toEqual([]);
  });

  it('las dos versiones tienen exactamente las mismas claves', () => {
    const claves = (valor: unknown) =>
      hojas(valor)
        .map(([ruta]) => ruta)
        .sort();
    expect(claves(textos.en)).toEqual(claves(textos.es));
  });

  it.each(['es', 'en'] as const)('"%s" cubre cada temporada, destino, experiencia y foto', (idioma) => {
    const t = textos[idioma];
    expect(Object.keys(t.campanas).sort()).toEqual(temporadas.map((x) => x.id).sort());
    expect(Object.keys(t.destinos.lista).sort()).toEqual(destinos.map((x) => x.id).sort());
    expect(Object.keys(t.experiencias.lista).sort()).toEqual(experiencias.map((x) => x.id).sort());
    expect(Object.keys(t.fotos).sort()).toEqual(Object.keys(fotos).sort());
  });
});

it('cada temporada tiene fechas válidas, en orden y un destino que existe', () => {
  for (const t of temporadas) {
    for (const fecha of [t.inicio, t.fin]) expect(new Date(fecha).toISOString().slice(0, 10)).toBe(fecha);
    expect(t.inicio <= t.fin).toBe(true);
    expect(destinos.map((d) => d.id)).toContain(t.destino);
  }
});

it('cada experiencia tiene su foto', () => {
  for (const { id } of experiencias) expect(Object.keys(fotos)).toContain(id);
});

it('cada foto existe en public', () => {
  const faltantes = Object.values(fotos).filter((f) => !existsSync(`public${f.src}`));
  expect(faltantes).toEqual([]);
});

it('la marca solo se escribe en marca.ts', () => {
  // Sin espacios ni guiones: «624 119 4020» también cuenta.
  const compacto = (texto: string) => texto.replace(/[\s-]/g, '');
  const prohibidos = [marca.negocio.valor, marca.telefono.valor.replace('+52', ''), 'pacificdivetrips'].map(
    compacto,
  );
  const culpables = globSync('src/**/*.{ts,tsx}')
    .map((ruta) => ruta.replaceAll('\\', '/'))
    .filter((ruta) => ruta !== 'src/contenido/marca.ts')
    .filter((ruta) => prohibidos.some((texto) => compacto(readFileSync(ruta, 'utf8')).includes(texto)));
  expect(culpables).toEqual([]);
});

it('el candado revisa el contenido real', () => {
  const sinNombre = { ...contenido, marca: { ...marca, negocio: { ...marca.negocio, estado: 'pendiente' } } };
  expect(erroresDeLanzamiento(sinNombre)).toContain('marca.negocio (pendiente)');
});
