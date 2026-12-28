import { NextResponse, type NextRequest } from 'next/server';
import { elegirIdioma } from '@/dominio/idioma';

export function proxy(peticion: NextRequest) {
  const idioma = elegirIdioma(peticion.headers.get('accept-language'));
  // Se clona la URL pedida para no perder parámetros como el `utm_source` de los enlaces de redes.
  const destino = peticion.nextUrl.clone();
  destino.pathname = `/${idioma}`;
  return NextResponse.redirect(destino);
}

export const config = { matcher: '/' };
