import type { Textos } from '@/contenido/textos';
import type { Idioma } from '@/dominio/idioma';
import { ConDomicilio } from './ConDomicilio';

/** El aviso simplificado que pide la ley en el mismo sitio donde se recaban los datos. */
export function AvisoCorto({ t, idioma }: { t: Textos; idioma: Idioma }) {
  const { corto, completo, domicilioPendiente } = t.privacidad;
  return (
    <div className="aviso-corto">
      <p>
        <ConDomicilio texto={corto} pendiente={domicilioPendiente} />
      </p>
      <a className="enlace" href={`/${idioma}/privacidad`}>
        {completo}
      </a>
    </div>
  );
}
