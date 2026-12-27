import { marca } from '@/contenido';

/** Pone el domicilio donde el texto dice `{domicilio}`. Sin confirmar, no se publica. */
export function ConDomicilio({ texto, pendiente }: { texto: string; pendiente: string }) {
  const [antes, despues] = texto.split('{domicilio}');
  if (despues === undefined) return antes;
  const { valor, estado } = marca.domicilio;
  return (
    <>
      {antes}
      {estado === 'confirmado' ? valor : <span className="etiqueta">{pendiente}</span>}
      {despues}
    </>
  );
}
