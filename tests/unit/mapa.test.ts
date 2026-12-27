import { expect, it } from 'vitest';
import { destinos } from '@/contenido';
import { textos } from '@/contenido/textos';
import { ESTRATOS, SECCIONES } from '@/secciones/estratos';
import { CARTA, FRANJAS, MAR, VISTA } from '@/secciones/carta';
import { contraste } from './contraste';

const ids = destinos.map((d) => d.id);

it('cada destino tiene posición dentro de la carta', () => {
  expect(Object.keys(CARTA).sort()).toEqual([...ids].sort());
  for (const { x, y } of Object.values(CARTA)) {
    expect(x).toBeGreaterThan(VISTA.x);
    expect(x).toBeLessThan(VISTA.x + VISTA.ancho);
    expect(y).toBeGreaterThan(VISTA.y);
    expect(y).toBeLessThan(VISTA.y + VISTA.alto);
  }
});

it('cada destino, menos la base, tiene una ruta que sale de Zihuatanejo y llega a él', () => {
  const base = CARTA.zihuatanejo;
  expect(base).not.toHaveProperty('ruta');
  for (const id of ids.filter((i) => i !== 'zihuatanejo')) {
    const destino = CARTA[id];
    const numeros = destino.ruta!.match(/[\d.]+/g)!.map(Number);
    expect(numeros.slice(0, 2), id).toEqual([base.x, base.y]);
    const [x, y] = numeros.slice(-2);
    expect(Math.hypot(x! - destino.x, y! - destino.y), id).toBeLessThan(1);
  }
});

it.each(['es', 'en'] as const)('"%s" tiene nombre, texto y la forma de ir a cada destino', (idioma) => {
  for (const id of ids) {
    const { nombre, texto, hacia } = textos[idioma].destinos.lista[id];
    expect(texto).toBeTruthy();
    expect(hacia.endsWith(nombre), id).toBe(true);
  }
});

it('los nombres de la carta contrastan sobre cualquier profundidad del mar', () => {
  const { texto } = ESTRATOS[SECCIONES.destinos];
  for (const tono of [MAR, ...FRANJAS.map((f) => f.color)])
    expect(contraste(texto, tono), tono).toBeGreaterThanOrEqual(4.5);
});
