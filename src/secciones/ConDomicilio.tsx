import { marca } from '@/contenido';
import type { Textos } from '@/contenido/textos';

/** Pone el domicilio donde el texto dice `{domicilio}`. Sin confirmar, no se publica. */
export function ConDomicilio({ texto, t }: { texto: string; t: Textos['privacidad'] }) {
  const [antes, despues] = texto.split('{domicilio}');
  if (despues === undefined) return antes;
  const { valor, estado } = marca.domicilio;
  return (
    <>
      {antes}
      {estado === 'confirmado' ? (
        t.domicilio.replace('{valor}', valor)
      ) : (
        <span className="etiqueta">{t.domicilioPendiente}</span>
      )}
      {despues}
    </>
  );
}
