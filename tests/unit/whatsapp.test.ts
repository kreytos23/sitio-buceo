import { expect, it } from 'vitest';
import { enlaceWhatsApp } from '@/dominio/whatsapp';

it('deja solo dígitos en el número y codifica el mensaje', () => {
  expect(enlaceWhatsApp('+52 624 119 4020', '¿Hay lugar? Somos 2 & un niño')).toBe(
    'https://wa.me/526241194020?text=%C2%BFHay%20lugar%3F%20Somos%202%20%26%20un%20ni%C3%B1o',
  );
});
