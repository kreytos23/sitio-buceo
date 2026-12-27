import { avisos } from '@/contenido/textos/avisos';
import type { Idioma } from '@/dominio/idioma';
import { Aviso } from './Aviso';

export function Fallo({ idioma, reintentar }: { idioma: Idioma; reintentar: () => void }) {
  const { titulo, texto, reintentar: nombre } = avisos[idioma].fallo;
  return (
    <Aviso idioma={idioma} titulo={titulo} texto={texto} salidas={['whatsapp', 'portada']}>
      <button type="button" className="boton" onClick={reintentar}>
        {nombre}
      </button>
    </Aviso>
  );
}
