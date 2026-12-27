import { NextResponse, type NextRequest } from 'next/server';
import { elegirIdioma } from '@/dominio/idioma';

export function proxy(peticion: NextRequest) {
  const idioma = elegirIdioma(peticion.headers.get('accept-language'));
  return NextResponse.redirect(new URL(`/${idioma}`, peticion.url));
}

export const config = { matcher: '/' };
