import { NextResponse, type NextRequest } from 'next/server';
import { elegirIdioma, esIdioma } from '@/dominio/idioma';
import { PAGINAS } from '@/dominio/sitio';

export function proxy(peticion: NextRequest) {
  // Se clona la URL pedida para no perder parámetros como el `utm_source` de los enlaces de redes.
  const destino = peticion.nextUrl.clone();
  const [, primero = '', ...resto] = destino.pathname.split('/');
  // Con idioma en la dirección, manda ese; si no, el que pide el navegador.
  const conIdioma = esIdioma(primero);
  const idioma = conIdioma ? primero : elegirIdioma(peticion.headers.get('accept-language'));

  if (destino.pathname === '/') {
    destino.pathname = `/${idioma}`;
    return NextResponse.redirect(destino);
  }
  if (conIdioma && PAGINAS.includes(resto.map((parte) => `/${parte}`).join(''))) return NextResponse.next();
  // No hay tal página: se enseña la 404 sin cambiar la dirección.
  destino.pathname = `/${idioma}/no-encontrada`;
  return NextResponse.rewrite(destino, { status: 404 });
}

// Todo menos lo interno de Next y los archivos de `public/` y `app/`. Uno nuevo se añade aquí (hay prueba).
export const config = {
  matcher: ['/((?!_next/|fotos/|videos/|og\\.jpg|icon\\.svg|robots\\.txt|sitemap\\.xml).*)'],
};
