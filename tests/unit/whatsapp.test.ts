import { expect, it } from 'vitest';
import { enlaceWhatsApp } from '@/dominio/whatsapp';

it('deja solo dígitos en el número y codifica el mensaje', () => {
  expect(enlaceWhatsApp('+52 555 000 0000', '¿Hay lugar? Somos 2 & un niño')).toBe(
    'https://wa.me/525550000000?text=%C2%BFHay%20lugar%3F%20Somos%202%20%26%20un%20ni%C3%B1o',
  );
});

it('no se rompe con medio emoji, como el que deja un borrado a la mitad', () => {
  expect(enlaceWhatsApp('+52 555 000 0000', 'Hola \ud83d')).toBe(
    'https://wa.me/525550000000?text=Hola%20%EF%BF%BD',
  );
  expect(enlaceWhatsApp('+52 555 000 0000', '🐋')).toBe('https://wa.me/525550000000?text=%F0%9F%90%8B');
});
