import { existsSync, globSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import * as contenido from '@/contenido';
import { textos } from '@/contenido/textos';
import { erroresDeLanzamiento } from '@/dominio/lanzamiento';
import { SECCIONES } from '@/secciones/estratos';

const { cursos, destinos, experiencias, fotos, marca, masCursos, preguntas, resenas, seguridad, temporadas } =
  contenido;
const ids = (lista: readonly { id: string }[]) => lista.map((x) => x.id).sort();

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

  it.each(['es', 'en'] as const)('"%s" nombra en el menú cada sección, y solo esas', (idioma) => {
    expect(Object.keys(textos[idioma].menu ?? {})).toEqual(Object.keys(SECCIONES));
  });

  it.each(['es', 'en'] as const)('"%s" cubre cada curso, pregunta y pendiente', (idioma) => {
    const t = textos[idioma];
    expect(Object.keys(t.cursos.lista).sort()).toEqual(
      ids([...cursos, ...masCursos.flatMap((g) => g.cursos)]),
    );
    expect(Object.keys(t.cursos.grupos).sort()).toEqual(ids(masCursos));
    expect(Object.keys(t.seguridad.garantias).sort()).toEqual(
      ids(seguridad.filter((s) => s.estado === 'confirmado')),
    );
    expect(Object.keys(t.seguridad.pendientes).sort()).toEqual(
      ids(seguridad.filter((s) => s.estado === 'pendiente')),
    );
    expect([...Object.keys(t.preguntas.lista), ...Object.keys(t.preguntas.pendientes)].sort()).toEqual(
      ids(preguntas),
    );
    expect(Object.keys(t.preguntas.pendientes).sort()).toEqual(
      ids(preguntas.filter((p) => p.estado === 'pendiente')),
    );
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

it('cada foto existe en public', () => {
  const faltantes = Object.values(fotos).filter((f) => !existsSync(`public${f.src}`));
  expect(faltantes).toEqual([]);
});

it('la marca solo se escribe en marca.ts', () => {
  // Sin espacios ni guiones: «555 000 0000» también cuenta.
  const compacto = (texto: string) => texto.replace(/[\s-]/g, '');
  const prohibidos = [marca.negocio.valor, marca.telefono.valor.replace('+52', ''), 'pacificdivetrips'].map(
    compacto,
  );
  // Una reseña se cita literal: si nombra al negocio, se queda así aunque el nombre cambie.
  const citas = resenas.lista.map((r) => r.texto.replaceAll('\n', '\\n'));
  const sinCitas = (codigo: string) => citas.reduce((resto, cita) => resto.replace(cita, ''), codigo);
  const culpables = globSync('src/**/*.{ts,tsx}')
    .map((ruta) => ruta.replaceAll('\\', '/'))
    .filter((ruta) => ruta !== 'src/contenido/marca.ts')
    .filter((ruta) => {
      const codigo = compacto(sinCitas(readFileSync(ruta, 'utf8')));
      return prohibidos.some((texto) => codigo.includes(texto));
    });
  expect(culpables).toEqual([]);
});

it('el candado revisa el contenido real', () => {
  const sinNombre = { ...contenido, marca: { ...marca, negocio: { ...marca.negocio, estado: 'pendiente' } } };
  expect(erroresDeLanzamiento(sinNombre, {})).toContain('marca.negocio (pendiente)');
});

it('el candado detecta puntos de encuentro, cursos, reseñas, seguridad, preguntas y privacidad sin confirmar', () => {
  // Todo marcado como pendiente: la prueba sigue valiendo cuando David confirme cada dato.
  const nadaConfirmado: unknown = JSON.parse(JSON.stringify({ ...contenido }), (clave, valor: unknown) =>
    clave === 'estado' ? 'pendiente' : valor,
  );
  expect(erroresDeLanzamiento(nadaConfirmado, {})).toEqual(
    expect.arrayContaining([
      'experiencias.safari.encuentro (pendiente)',
      'cursos.bautizo (pendiente)',
      'resenas (pendiente)',
      'seguridad.seguro (pendiente)',
      'preguntas.llevar (pendiente)',
      'marca.domicilio (pendiente)',
      'marca.privacidadRevisada (pendiente)',
      'marca.correoVerificado (pendiente)',
    ]),
  );
});

it('cada curso va más hondo que el anterior', () => {
  const metros = cursos.map((c) => c.metros);
  expect(metros).toEqual(metros.toSorted((a, b) => a - b));
});

it('cada respuesta con dato de terceros enlaza a su fuente', () => {
  const conFuente = preguntas.filter((p) => 'fuente' in p);
  expect(ids(conFuente)).toEqual(['avion', 'empezar', 'nadar', 'salud']);
});

it('cada reseña enlaza a la original de su autor en la ficha de Google', () => {
  const enlaces = resenas.lista.map((r) => r.enlace);
  expect(enlaces).not.toHaveLength(0);
  expect(new Set(enlaces).size).toBe(enlaces.length);
  // El identificador del final es el de la ficha de David: sin él se abre el perfil de la persona.
  for (const enlace of enlaces) {
    expect(enlace).toMatch(
      /^https:\/\/www\.google\.com\/maps\/contrib\/\d+\/place\/ChIJJT3Hy_53NIQRcYsuWBXxclY$/,
    );
  }
});

it('una cifra y su «m» no se separan en dos líneas', () => {
  // Con espacio normal, la «m» puede quedar sola en el renglón siguiente.
  expect(JSON.stringify(textos).match(/[^"]*[\d}] m\b[^"]*/g)).toBeNull();
});
