import { expect, it } from 'vitest';
import { erroresDeLanzamiento, sinConfirmar } from '@/dominio/lanzamiento';

const contenido = {
  marca: { negocio: { valor: 'X', estado: 'pendiente' }, telefono: { valor: '1', estado: 'confirmado' } },
  cursos: [
    { id: 'a', estado: 'confirmado', precio: { valor: 10, estado: 'ejemplo' } },
    { id: 'b', estado: 'pendiente' },
  ],
  vacio: null,
  portada: { id: 'z', estado: 'ejemplo' },
};

it('encuentra lo que falta a cualquier nivel y dice dónde', () => {
  expect(sinConfirmar(contenido)).toEqual([
    'marca.negocio (pendiente)',
    'cursos.a.precio (ejemplo)',
    'cursos.b (pendiente)',
    'portada (ejemplo)',
  ]);
});

it('no reporta nada si todo está confirmado', () => {
  expect(erroresDeLanzamiento({ telefono: { estado: 'confirmado' } })).toEqual([]);
});

it('impide lanzar con una fecha de prueba', () => {
  expect(erroresDeLanzamiento({}, '2027-01-15')).toEqual(['SITIO_FECHA_PRUEBA está definida (2027-01-15)']);
});
